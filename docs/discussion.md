以下是一份可直接用作 airic.dev 与 airic-agent 文档更新基线的定位总结。核心突破在于：把知识工作清晰地切成了两条正交主线，让 Airic Work 和 Airic Agent 不再是“新版本 vs. 旧原型”的替代关系，而是 Airic 体系下共享思想内核、各自成闭环的双支柱。

一、核心分界：知识工作的两大正交范式

此前容易混淆的地方在于试图用同一套抽象覆盖所有知识工作。经过多个场景（CertLab、个性化客服/风控、编程/cstack）的推演，其实应该按“是在规模化复用已有判断，还是在挖掘和形成新的意图”一刀切开：

维度	Airic Work（运营与裁决型工作）	Airic Agent（创造与探索型工作）
核心使命	Put agents to work. 把专业判断显式化、版本化，低成本且可追责地复用到大量同类案例上	Think & build with methods. 围绕人的认知节奏组织协作，把人脑中模糊的意图、隐含政策与品味“逼出来”
运行形态	后台运行（Background execution），独立执行固定版本的方法，只在越界时升级	前台交互式工作区内核（Workspace agent kernel via ACP），深度伴随人类工作流，不背负后台无人值守的包袱
人在哪儿	人在边界与例外处：通过 Decision Request 介入关键裁决，以及在维护期通过 OME 迭代方法	人在流程中心：流程围绕人设计，AI 负责提问、调研、结构化沉淀与反推，防止 AI 静默替人做决定
核心抽象	Decision-centric Operating Model（围绕反复出现的决策组织 Context / Judgment / Criteria / Boundaries / Precedents）	Methodology Runtime（通过可编辑的 .airic/ 文档定义 modes, processes, and tool guidance）
元方法论（Meta Skill）	OME（Operating Model Engineering）：把领域工作方法与专业判断提炼、验证并沉淀成可运行的 OM	方法论应用元方法：把文本描述的方法论转化并应用到编程、思考与讨论的交互过程中（编排 modes / processes / tool guidance）
典型场景	合规评估（CertLab）、个性化客服特批、实时风控与持续监控、理赔/采购谈判等决策空间有限且重复的业务	软件工程（cstack）、产品与技术探索、深度研究与写作、将文本方法论落地到日常思考与协作中

二、Airic Work 的精准定位（供更新 airic.dev）

1. 为什么 Decision-centric Operating Model 是业务落地的关键

⚬ 超越传统流程自动化，覆盖 AI 原生新业务：哪怕表层业务场景无穷无尽（如个性化客服、长尾谈判、理赔申诉），只要背后的核心决策空间是有限的，就可以用五要素 Decision Model 建模，而不是写死脆弱的 SOP/Workflow。
⚬ 破除“历史数据护城河”的误区：传统业务系统只记录了“人的判断结果”，缺失“判断过程与适用边界”，直接拿去喂 AI 只会让模型从巧合里学出错误规律。Airic Work 通过运行中沉淀 Trajectories 与带着理由和适用范围的 Decision Episodes（when its reasons and scope travel with it），从窄切片起步持续铸造高信噪比的决策资产。

2. 清晰的三层边界与“有限的柔性”

⚬ Airic Work（OME 构建 + 独立运行闭环）：OME（Operating Model Engineering）归属于 Airic Work，是将业务工作方法、专业判断与边界沉淀为版本化 Operating Model 的方法论；产出的 OM 由 Worker 按固定版本独立运行，只在触及升级条件时发出 Decision Request。The Attention Cycle 描述的正是 Airic Work 内部通过 OME 构建/演进 OM、以及异步响应升级决策的完整协作节律。
⚬ Domain App（守住不变量）：Domain App 维护的不是死板的步骤流程，而是领域不变量（Invariants）、权限边界和权威记录（即便是人工操作也必须遵守的硬规则）。暴露给 Agent 的接口绝不能允许绕过核心业务规则；Agent 获得的是在业务不变量约束内的有限柔性。
⚬ 与专用系统共生（面向高频/对抗场景的扩展能力）：在面向外部真实用户的场景下，Edge Case 会迅速演变为安全漏洞或薅羊毛口子。专门的风控系统可以作为工具接入 OM，同时消费 Airic Work 产出的 Trajectories，并把单次请求看不到的实时统计与趋势特征作为 Context 喂回决策过程。

3. 模型形态无关的“决策中间层”潜力

⚬ Airic Work 产出和维护的 Operating Model 不仅用于驱动 System 2（通用 LLM Worker）做复杂推理与调查，当高频决策边界收敛后，其规则与判断结构同样可以下沉应用于 System 1 决策模型（如 Jev 类模型），结合实时统计特征在风控、初筛与分流场景中低成本高速运行。

三、Airic Agent 的重新定位（供更新 airic-agent 文档）

⚬ 从“历史原型”正名为“并立支柱”：目前 airic.dev 底部将 Airic Agent 描述为 "The original methodology-runtime concept"。更准确的定位应是 Airic 面向交互式知识工作的前台产品。
⚬ 专注“以人为中心的思维挖掘与方法论执行”：不再试图兼容后台自主 Agent 调度，而是彻底聚焦在——如何通过文档化的 modes, processes, and tool guidance，在开放、探索、每次都在改写问题空间的创造性工作中：
  1. 把人的隐性想法挖出来：在关键分叉点主动对齐，避免 AI 把业务政策（Policy）和实现机制（Mechanism）混在一起静默拍板；
  2. 让一次性注意力产生复利：将探索过程中的摩擦、反思与决策沉淀为可演化的项目知识与个人/团队方法论（类似 cstack 中“热现场反思 /cs-reflect + 合入时局部治理 /cs-merge”的模式）；
  3. 配套专属的方法论应用 Meta Skill：Airic Agent 侧的元方法不是 OME（OME 属于 Airic Work，用于把业务工作沉淀成可委派执行的 OM），而是另一种元方法——专注于如何把文本描述的方法论（如软件工程方法、设计原则、研究框架）落地并应用到编程、思考和讨论的交互现场中，将其组织为可执行的 modes、processes 与 tool guidance，并随实践持续打磨。

四、Airic 双支柱：共享内核，各自成闭环

两者在底层共享同一套思想内核——Reflective Bootstrapping（从实践演化方法）、The Attention Cycle（把注意力聚焦于高价值判断） 和让隐性思维与判断显式化并产生复利——但在产品职责与方法论闭环上彼此独立、各司其职：

  [ Airic Work · 后台决策运营闭环 ]                [ Airic Agent · 前台方法论协作闭环 ]
  • 元方法：OME（把业务工作沉淀为版本化 OM）        • 元方法：Methodology Meta Skill
  • 运行态：加载固定版本 OM 独立运行                  （把文本方法论应用到编程、思考与讨论）
    （Worker / System 1）                          • 运行态：Workspace Agent Kernel（ACP）
  • 绑定 Domain App 不变量与外部工具（如风控）        围绕人执行 modes / processes / tool guidance
  • 场景：CertLab、个性化客服、风控、合规运营       • 场景：软件工程（cstack）、深度研究、产品探索
                    │                                                │
       OME 构建/演进 OM  ▲  Trajectories &               Meta Skill 编排  ▲  现场反思与
                    │    Decision Episodes 回流                      │    知识治理演化
                    ▼                                                ▼
             [ 决策复用复利 ]                                [ 思考与创造复利 ]

（注：OME 虽然通常在交互式 Agent 宿主中与领域专家共同执行，但其产物契约、验证方式与回流闭环完全面向 Operating Model，因此方法论归属仍是 Airic Work，不与 Airic Agent 强绑定。）

五、文档更新建议清单（给 Antigravity 的实操提示）

1. 更新 airic.dev（Airic Work 页面）：
  ⚬ 强化 Domain App 守住“业务不变量”而非“死板流程” 的表述，明确 Agent 的柔性是有界的（bounded flexibility）。
  ⚬ 明确区分 Airic Work 内部的 构建/演化态（OME + Attention Cycle） 与 独立运行态（Worker 按固定版本自主执行，仅越界发 Decision Request），强调 OME 是 Airic Work 体系内将业务工作沉淀为 OM 的核心方法论。
  ⚬ 在架构延展或愿景段落，可简要提及 OM 作为决策层的延展性：支持接入专用外部工具（如风控/实时统计），并可同时服务于 System 2 Agent 与 System 1 高频决策模型。
  ⚬ 重写页面底部 ALSO AT AIRIC / Airic Agent 模块：去掉“original concept（早期概念）”的降级感，改为清晰的双支柱叙事——Airic Work 面向可委派的后台决策运营（OME + OM Worker）；Airic Agent 面向以人为中心的编程、思考、讨论与探索型知识工作。
2. 更新 airic-agent 文档：
  ⚬ 开篇直接划清边界：Airic Agent is for human-in-the-loop, exploratory knowledge work（明确声明它不做后台无人值守业务自动化，那是 Airic Work 的职责）。
  ⚬ 突出其核心价值主张与专属 Meta Skill：重点在于如何把文本描述的方法论真正应用到编程、思考和讨论中，围绕人的认知节律设计并演化 modes / processes / tool guidance，把隐性意图与政策显式化。
  ⚬ 用具体标杆场景锚定读者心智：软件工程（cstack）、产品与技术探索、深度研究与写作，以及将团队/个人文本方法论转化为可执行交互协作流程。
