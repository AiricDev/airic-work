import type { TaskCreationRecord } from '../application/task-creation';
import type { openTaskRuntime } from './task-runtime';

type TaskRuntime = Awaited<ReturnType<typeof openTaskRuntime>>;
type DispatchRuntime = Pick<TaskRuntime, 'settleCancellation' | 'needsRun' | 'close'> & { run(): Promise<unknown> };

const BACKOFF_SCHEDULE_MS = [2_000, 5_000, 15_000, 60_000] as const;

export interface TaskDispatcherOptions {
    now?: () => number;
    backoffMs?: (attempt: number) => number;
    maxIdleRuntimes?: number;
}

export class TaskDispatcher<Runtime extends DispatchRuntime = TaskRuntime> {
    private readonly runtimes = new Map<string, Promise<Runtime>>();
    private readonly failures = new Map<string, { attempts: number; retryAt: number }>();
    private readonly active = new Map<string, Promise<void>>();
    private readonly stopping = new Map<string, Promise<void>>();
    private readonly leases = new Map<string, number>();
    private readonly now: () => number;
    private readonly backoffMs: (attempt: number) => number;
    private readonly maxIdleRuntimes: number;
    private closed = false;

    constructor(
        private readonly list: () => TaskCreationRecord[],
        private readonly open: (record: TaskCreationRecord) => Promise<Runtime>,
        private readonly onError: (taskId: string) => void,
        options: TaskDispatcherOptions = {},
    ) {
        this.now = options.now ?? Date.now;
        this.backoffMs = options.backoffMs ?? ((attempt: number) =>
            BACKOFF_SCHEDULE_MS[Math.min(Math.max(attempt - 1, 0), BACKOFF_SCHEDULE_MS.length - 1)]);
        this.maxIdleRuntimes = Math.max(1, options.maxIdleRuntimes ?? 32);
    }

    runtime(record: TaskCreationRecord) {
        const existing = this.runtimes.get(record.taskId);
        if (existing) {
            this.runtimes.delete(record.taskId);
            this.runtimes.set(record.taskId, existing);
            return existing;
        }
        const runtime = this.open(record).catch(error => {
            if (this.runtimes.get(record.taskId) === runtime) {
                this.runtimes.delete(record.taskId);
            }
            throw error;
        });
        this.runtimes.set(record.taskId, runtime);
        return runtime;
    }

    async withRuntime<T>(record: TaskCreationRecord, work: (runtime: Runtime) => Promise<T>): Promise<T> {
        this.leases.set(record.taskId, (this.leases.get(record.taskId) ?? 0) + 1);
        try {
            return await work(await this.runtime(record));
        } finally {
            const next = (this.leases.get(record.taskId) ?? 1) - 1;
            if (next <= 0) this.leases.delete(record.taskId);
            else this.leases.set(record.taskId, next);
            await this.evictIdle();
        }
    }

    cachedRuntimeCount() {
        return this.runtimes.size;
    }

    blocked(taskId: string) {
        return this.failures.has(taskId);
    }

    wake(taskId: string) {
        this.failures.delete(taskId);
    }

    settleCancellation(record: TaskCreationRecord) {
        const existing = this.stopping.get(record.taskId);
        if (existing) return existing;
        const stop = this.runtime(record).then(runtime => runtime.settleCancellation())
            .finally(() => this.stopping.delete(record.taskId));
        this.stopping.set(record.taskId, stop);
        return stop;
    }

    async pump() {
        if (this.closed) return;
        const scheduled = [];
        for (const record of this.list()) {
            if (this.active.has(record.taskId)) continue;
            const work = this.runPending(record).finally(() => this.active.delete(record.taskId));
            this.active.set(record.taskId, work);
            scheduled.push(work);
        }
        await Promise.all(scheduled);
        await this.evictIdle();
    }

    private async runPending(record: TaskCreationRecord) {
        const failure = this.failures.get(record.taskId);
        if (failure && this.now() < failure.retryAt) return;
        try {
            const runtime = await this.runtime(record);
            await this.settleCancellation(record);
            if (!this.closed && await runtime.needsRun()) await runtime.run();
            this.failures.delete(record.taskId);
        } catch {
            const attempts = (this.failures.get(record.taskId)?.attempts ?? 0) + 1;
            this.failures.set(record.taskId, {
                attempts,
                retryAt: this.now() + this.backoffMs(attempts),
            });
            if (attempts === 1) this.onError(record.taskId);
        }
    }

    async evictIdle() {
        if (this.closed || this.runtimes.size <= this.maxIdleRuntimes) return;
        for (const [taskId, entry] of [...this.runtimes.entries()]) {
            if (this.runtimes.size <= this.maxIdleRuntimes) break;
            if (this.active.has(taskId) || this.stopping.has(taskId) || (this.leases.get(taskId) ?? 0) > 0) continue;
            let resolved: Runtime;
            try {
                resolved = await entry;
            } catch {
                continue;
            }
            if (this.active.has(taskId) || this.stopping.has(taskId) || (this.leases.get(taskId) ?? 0) > 0) continue;
            let pending = false;
            try {
                pending = await resolved.needsRun();
            } catch {
                pending = false;
            }
            if (pending) continue;
            if (this.runtimes.get(taskId) !== entry) continue;
            this.runtimes.delete(taskId);
            try {
                await resolved.close();
            } catch {
                /* report via the task diagnostic */
            }
        }
    }

    async close() {
        this.closed = true;
        try { await Promise.allSettled([...this.active.values(), ...this.stopping.values()]); }
        finally {
            const closing = [...this.runtimes.values()];
            this.runtimes.clear();
            await Promise.all(closing.map(async runtime => {
                try { await (await runtime).close(); } catch { /* report via the task diagnostic */ }
            }));
        }
    }
}
