# Airic Work

Airic Work is a **background operational & judgment automation engine** built around Decision-centric Operating Models (OMs). A client creates a Task with an instruction, an OM reference, and any optional materials or MCP connections. The headless worker pins the OM version and carries out the work in a durable Session.

When the worker needs human input, it creates a Decision Request with the question, evidence, and the work that depends on the answer. Independent work can continue. A person can answer through the API, and the worker resumes the affected work in the same Task. Clients can inspect the original question, answer, delivery, and continuation—accumulating traceable Trajectories and Decision Episodes whose reasons and applicability scope travel with them.

The target HTTP API is described by OpenAPI. Import the YAML into Swagger Editor to browse the operations and examples. To exercise business operations, the developer can add an authorized MCP connection. Domain applications retain authority over their business records, permissions, and hard invariants—giving the worker **bounded flexibility** inside those invariants rather than encoding brittle step-by-step scripts.

- [Product definition](docs/prd.md) · [Target OpenAPI YAML](docs/openapi.yaml) · [MCP integration protocol](docs/technical-design.md#mcp-集成协议)

## Scope and methodology

Airic Work is designed for **repeatable operational and judgment work** (such as compliance assessment, specialized customer approvals, risk & continuous monitoring, and claims or procurement handling)—work where surface situations vary widely, yet the underlying decision space is bounded and professional judgment can be made explicit, versioned, and reused at scale.

- **OME (Operating Model Engineering):** The methodology for distilling domain work, expert judgment, acceptance criteria, boundaries, and precedents into a versioned, verifiable Operating Model—and evolving that OM from real execution trajectories and Decision Episodes. OME can be run in interactive desktop agents, while the resulting OM is executed independently by the headless worker.
- **Out of scope:** Open-ended creative or exploratory work whose problem space keeps shifting and that requires continuous human-in-the-loop co-creation—such as software engineering, product and technical exploration, deep research, and freeform writing.

## Create an OM project

Use the [OM project starter](docs/om-project.md) to create a local project with a Root OM, project instructions, and copies of the desktop OM Work and OME skills.

## Current implementation

The container starts the Task HTTP service and serves Swagger UI at `/docs/`. The Worker uses Pi Durable, a pinned OM, configured model access, and isolated Docker commands for each Task Workspace. See the [acceptance record](deploy/README.md#acceptance-record) for the tested Swagger and recovery paths.

The [Worker prompt](backend/prompts/worker.md) is assembled into Pi Durable alongside the fixed Root OM. New Tasks use the deployed prompt, and Tasks with a saved prompt resume with that text. Custom deployments can set `AIRIC_WORKER_SKILL_PATH` and `AIRIC_WORKER_SKILL_VERSION` to identify their prompt.

- [Container deployment](deploy/README.md)
- [Architecture index](architecture-map.md) · [Technical design](docs/technical-design.md) · [Worker runtime](docs/worker-runtime-design.md)
