# OD-Agent Studio（Case2）产品设计说明（逆向）

| 属性 | 值 |
|------|-----|
| 文档性质 | 由实现倒推的**结构化需求说明**，便于评审、迭代与 AI 生成配置 |
| 来源文件 | `case2.config.js`、`case2.data.js`、`case2.html` |
| 配置版本 | `schemaVersion: "0.1"` |
| 生成说明 | 配置与数据为权威字段定义；HTML/脚本描述**壳层布局**与**运行时行为**。若三者冲突，以实现为准并标注 |

---

## 1. 产品定位

**OD-Agent Studio**：面向「本体驱动的 Agent 构建与运行治理」的控制台原型。用户在本体、提示词、意图、Skill、工作流、连接器、服务绑定与 Agent 装配之间维护配置关系，最终形成可运行的 Agent 配置（Mock 数据，无真实后端）。

---

## 2. 信息架构（导航）

侧边栏菜单由 `config.menus` 驱动，路由键为 `page`（或 `key`），与 `config.pages` 下键一致。

| key | label | page | 说明 |
|-----|-------|------|------|
| dashboard | 工作台 | dashboard | 仪表盘 |
| ontology | 本体管理 | ontology | 列表 CRUD |
| prompt | 提示词管理 | prompt | 列表 CRUD |
| intent | 意图识别管理 | intent | 列表 CRUD |
| skill | Skill 管理 | skill | 列表 CRUD |
| workflow | 工作流管理 | workflow | 列表 CRUD |
| connector | 连接器配置 | connector | 列表 CRUD（配置内标题为「连接器管理」） |
| service-binding | 服务绑定 | service-binding | 列表 CRUD |
| agent-config | Agent 构建配置 | agent-config | 列表 CRUD |

**壳层交互（HTML）**

- 顶栏：应用名、当前用户展示；高度约 56px。
- 侧栏：可折叠（`ui.sidebarCollapsed`）；菜单 Hash 路由 `#<pageKey>`。
- 标签栏：展示当前页标题（装饰性「关闭」未接业务）。
- 内容区：页标题 + `subtitle`；列表/仪表盘在 `bpr-contentCard` 内。

---

## 3. 全局 UI 与主题

| 项 | 配置路径 | 说明 |
|----|-----------|------|
| 主题名 | `ui.theme.name` | 当前为 `JGDT-Layout` |
| 密度 | `ui.theme.density` | `comfortable` |
| 主题包 | `themes["JGDT-Layout"]` | `tokens`（CSS 变量）、`css` 注入覆盖表格/输入框/侧栏等 |
| 可选页面字段 | `searchTitle`、`tableTitle`、`searchHelp`、`emptyText` | 列表筛选区标题、表头区标题、表头旁帮助提示、空表文案（壳层已支持，当前 config 未填则用默认） |

---

## 4. 页面类型与公共能力

### 4.1 类型枚举

| type | 用途 |
|------|------|
| dashboard | 工作台指标卡 |
| list | 标准列表页（筛选 + 表格 + 分页条 + 弹窗表单） |

### 4.2 列表页（`list`）— 壳层结构（HTML）

1. **筛选卡**：`sticky` 顶栏；标题默认「筛选」或 `searchTitle`；**搜索 / 重置 / 收起·展开**；展开区用 `v-show="!ui.searchCollapsed"`。
2. **主表卡**：上为 **工具栏**（`toolbar` + 占位图标：刷新、导出、列设置）；中为 **表格**（多选、序号、列、行操作）；下为 **分页区**（展示当前过滤后条数、页大小选择、翻页 UI 为静态占位）。
3. **筛选字段组件**：`input` | `select` | `date`；选项来自 `options` 或 `optionsFrom: "<entity>.<prop>"`（运行时从 `BPR_DATA` 去重取值）。
4. **筛选算子**：`op` 为 `contains` 时对字段做子串匹配；`eq` 时相等；字段名为 `keyword` 时，对行对象**所有值拼接**做包含匹配（运行时约定）。

### 4.3 工具栏动作（配置）

| action | 行为 |
|--------|------|
| crud.create | 打开弹窗，模式「新建」 |
| crud.bulkDelete | 删除当前列表勾选行（无勾选则无操作） |
| crud.detail | 打开弹窗，模式「查看」 |
| crud.edit | 打开弹窗，模式「编辑」 |
| crud.remove | 单行删除（无二次确认） |

`tone`：`primary` | `danger` | 默认，影响按钮样式。`id` 与 `action` 共同用于列表渲染 key。

### 4.4 弹窗（表单 / 查看）

- **字段组件**：`input`、`textarea`、`markdown`（EasyMDE）、`select`、`date`、`multiSelect`。
- **`multiSelect`**：`component: "multiSelect"` + `optionsFrom`；渲染为 `<select multiple>`；`onMultiSelectChange` 将选中项以**逗号分隔字符串**写回 `ui.modal.form[f.field]`；存储格式为 `"id1,id2"`；支持 `hint` 字段展示辅助说明。
- **必填**：`required: true` 时标签前显示 `*`。
- **默认值**：支持 `default` 字符串；`@today` 解析为当天 `YYYY-MM-DD`（用于 date）。
- **查看模式**：只读块展示；**不展示底部「取消 / 确定」**（仅标题栏关闭、全屏）。
- **全屏**：`ui.modal.isFullscreen`；打开弹窗时锁 `body` 滚动，关闭恢复。
- **Markdown**：关闭弹窗时销毁 EasyMDE 实例。

### 4.5 主键与新建

- 默认新建时主键由运行时 `nextId` 生成（数值型自增逻辑）；若 `agent-config` 使用字符串主键 `name`，新建时以表单内用户填写为准（见运行时逻辑）。

---

## 5. 分页面需求说明

以下表格字段均来自 `case2.config.js` 中对应 `pages.<key>`；**实体数据集**见第 6 节。

### 5.1 工作台 `dashboard`

| 字段 | 值 |
|------|-----|
| title | OD-Agent Studio 工作台 |
| subtitle | 基于本体驱动的 Agent 构建与运行治理平台 |
| 指标卡 | 本体总数 → `data.ontology.length`；技能总数 → `data.skill.length`；Agent 实例数 → `data.agentConfig.length` |

### 5.2 本体管理 `ontology`

**实体**：`ontology`，**主键**：`id`（string）

| 区块 | 说明 |
|------|------|
| subtitle | 维护系统底层的业务概念与边界 |
| 工具栏 | 新建本体、批量删除 |
| 搜索 | 本体名称 contains；版本号 contains |
| 表格列 | 本体ID（主列样式）；本体名称；版本号；描述 |
| 行操作 | 查看 YAML → detail；编辑；删除 |
| 表单 | id*、name*、version*、desc、yaml（textarea） |

---

### 5.3 提示词管理 `prompt`

**实体**：`prompt`，**主键**：`id`

| 区块 | 说明 |
|------|------|
| subtitle | 管理用于大模型的 System Prompt 版本库 |
| 工具栏 | 新建 Prompt、批量删除 |
| 搜索 | 名称 contains；关联本体 eq（选项来自 `ontology.id`）；版本号 contains |
| 表格列 | Prompt ID；名称；关联本体；版本号；描述 |
| 行操作 | 查看；编辑；删除 |
| 表单 | id*、name*、ontologyId*（select optionsFrom）、version*、desc、markdown（Markdown 编辑器） |

---

### 5.4 意图识别管理 `intent`

**实体**：`intent`，**主键**：`id`

| 区块 | 说明 |
|------|------|
| subtitle | 配置自然语言到具体本体意图的映射规则 |
| 工具栏 | 「同步本体Action」与「新建意图」均映射 `crud.create`（两按钮行为相同，仅标签区分）；批量删除 |
| 搜索 | 意图名称 contains；关联本体 eq |
| 表格列 | 意图 ID；意图名称；关联本体；描述 |
| 行操作 | 编辑；删除（无「查看」） |
| 表单 | id*、name*、ontologyId*、业务描述、话术示例*（textarea，多行一条） |

---

### 5.5 Skill 管理 `skill`

**实体**：`skill`，**主键**：`id`

| 区块 | 说明 |
|------|------|
| subtitle | 大模型执行具体动作的单元，从本体 Action 同步生成 |
| 工具栏 | 新建 Skill、批量删除 |
| 搜索 | Skill 标识 contains；关联本体 eq；启用状态 eq（`true`/`false`） |
| 表格列 | Skill ID；标识；关联本体；关联 Action；HITL 确认（status 胶囊）；状态（status） |
| 行操作 | 配置（edit）；删除 |
| 表单 | id*、标识*、展示名称*、关联本体*、关联 Action ID*、优先级（默认 50）、需要 HITL（true/false，默认 false）、启用状态（默认 true）、配置内容 Markdown* |

---

### 5.6 工作流管理 `workflow`

**实体**：`workflow`，**主键**：`id`

| 区块 | 内容 |
|------|------|
| subtitle | 管理可编排的端到端业务流程，支持被 Agent 挂载调用 |
| 工具栏 | 新建工作流、批量删除 |
| 搜索 | 工作流名称 contains；状态 eq（draft / published / deprecated） |
| 表格列 | 工作流 ID（主列）；名称；描述；触发方式；状态（胶囊） |
| 行操作 | 查看；编辑；删除 |
| 表单 | 工作流 ID*（placeholder 如 `wf_pr_approval`）；工作流名称*；描述；触发方式*（manual/scheduled/event/api，默认 manual）；流程定义 JSON（textarea）；状态（默认 draft） |

---

### 5.7 连接器管理 `connector`

**实体**：`connector`，**主键**：`id`

| 区块 | 说明 |
|------|------|
| subtitle | 维护可复用的物理连接，支持环境隔离 |
| 工具栏 | 新增连接器、批量删除 |
| 搜索 | 连接器名称 contains；环境 eq（dev/staging/prod）；类型 eq（http/gateway/mcp/local） |
| 表格列 | ID；名称；环境；类型；Base URL |
| 行操作 | 编辑；删除 |
| 表单 | 连接器ID*、名称*、环境*、类型*、Base URL*、超时 ms（默认 5000）、Headers 配置（textarea） |

---

### 5.8 服务绑定 `service-binding`

**实体**：`serviceBinding`，**主键**：`id`

| 区块 | 说明 |
|------|------|
| subtitle | 将逻辑 action 映射到物理 connector 和 endpoint |
| 工具栏 | 新增绑定、批量删除 |
| 搜索 | Action ID contains；Connector eq（选项 `connector.id`） |
| 表格列 | 绑定ID；Action ID；工具名称；实现方式；关联连接器；请求方法；接口路径 |
| 行操作 | 编辑；删除 |
| 表单 | 绑定ID*、Action ID*、工具名称*、实现方式*（http/local_tool/mcp）、关联连接器*、HTTP 方法*、接口路径* |

---

### 5.9 Agent 构建配置 `agent-config`

**实体**：`agentConfig`，**主键**：`name`（字符串，非自增 id）

| 区块 | 说明 |
|------|------|
| subtitle | 装配中心：将资源打包为一个可运行的 Agent 实体 |
| 工具栏 | 新建 Agent 配置、批量删除 |
| 搜索 | 配置名称 contains；使用模型 contains；关联 Prompt eq（选项来自 `prompt.id`） |
| 表格列 | 配置名称（主列）；模型；最大迭代轮次；绑定的 Prompt；挂载的 Skill（逗号分隔字符串）；挂载的工作流（逗号分隔字符串）；启用意图（status 胶囊） |
| 行操作 | 配置（edit）；删除 |
| 表单 | 配置名称*、模型*、最大迭代轮次（默认 10）、关联 Prompt*（select optionsFrom `prompt.id`）、启用已保存意图识别（true/false，默认 true）、**挂载的 Skill**（`multiSelect` optionsFrom `skill.id`，hint：支持多选，选中项以逗号分隔存储）、**挂载的工作流**（`multiSelect` optionsFrom `workflow.id`，hint：支持多选，选中项以逗号分隔存储） |

---

## 6. 数据模型与样例（`case2.data.js`）

以下为当前 Mock 中的**实体名**与**示例记录**（字段以样例为准；与 form/table 对齐）。

### 6.1 `ontology`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | dtp_procurement |
| name | string | DTP采购本体 |
| version | string | 0.1.2 |
| desc | string | 业务域描述 |
| yaml | string | YAML 文本 |

### 6.2 `prompt`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | prompt_v1_dtp |
| name | string | v1-采购标准版 |
| ontologyId | string（外键 → ontology.id） | dtp_procurement |
| version | string | 1.0.0 |
| desc | string | |
| markdown | string | Markdown 正文 |

### 6.3 `intent`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | intent_create_pr |
| name | string | 发起采购 |
| ontologyId | string | dtp_procurement |
| desc | string | |
| utterances | string（多行文本） | 多条话术 |

### 6.4 `skill`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | skill_create_pr |
| name | string | create_pr_skill |
| displayName | string | 创建采购申请技能 |
| ontologyId | string | dtp_procurement |
| action | string | create_pr |
| priority | number / string | 50 |
| needsHitl | string `"true"`/`"false"` | true |
| enabled | string | true |
| markdown | string | Skill 配置文档 |

### 6.5 `connector`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | conn_erp_prod |
| name | string | ERP生产环境 |
| env | enum | prod / dev |
| type | enum | http |
| baseUrl | string（URL） | https://... |
| timeout | number | 5000 |
| headers | string | 多行或键值文本 |

### 6.6 `workflow`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string（主键） | wf_pr_approval |
| name | string | 采购审批流程 |
| desc | string | 采购申请 → 部门审批 … |
| triggerType | enum | manual / scheduled / event / api |
| definition | string（JSON） | JSON 流程步骤 |
| status | enum | draft / published / deprecated |

### 6.7 `serviceBinding`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| id | string | bind_create_pr_prod |
| actionId | string | create_pr |
| tool | string | pr_creator |
| impl | enum | http |
| connectorId | string（外键） | conn_erp_prod |
| method | enum | GET / POST / … |
| endpoint | string | /v1/... |

### 6.8 `agentConfig`

| 字段 | 类型（推断） | 示例 |
|------|----------------|------|
| name | string（主键） | 采购助手-V1 |
| model | string | deepseek-v4-pro |
| maxIters | number | 10 |
| promptId | string（外键 → prompt.id） | prompt_v1_dtp |
| useIntents | string | true |
| enabledSkills | string | 逗号分隔 skill.id，如 `skill_create_pr,skill_query_budget` |
| workflowIds | string | 逗号分隔 workflow.id，如 `wf_pr_approval`（可为空） |

---

## 7. 非功能与约束（由实现归纳）

| 类别 | 说明 |
|------|------|
| 运行环境 | 单 HTML + CDN（Petite-Vue、Twind、EasyMDE）；无构建步骤 |
| 数据持久化 | 仅内存；刷新页面丢失修改 |
| 权限 / 登录 | 无；顶栏用户为展示字段 |
| 校验 | 无前端 schema 校验（除必填星标）；与后端 API 未对接 |
| 国际化 | 中文 UI |

---

## 8. 后续文档维护建议

1. **以本文件 + `case2.config.js` 为双源**：需求变更先改表格化说明，再同步配置。
2. 变更 `case2.data.js` 中实体键名时，需同步检查 `case2.html` 工作台等指标绑定。
3. 若 `intent` 两按钮需不同行为，应在配置层区分 `action`（例如 `route.go:` 或独立 `onSyncOntology` 占位），并在本文档「工具栏」中写清业务语义。
4. 扩展 `multiSelect` 字段时：配置写 `component: "multiSelect"` + `optionsFrom`；数据层存为逗号分隔字符串；壳层已有 `onMultiSelectChange` 方法无需再改；文档中注明 hint 辅助说明。
5. 新增实体（如 `workflow`）时，同步在本文档「信息架构表」+「分页面」+「数据模型」三处补充。

---

*本文档由仓库内 case2 实现逆向生成，非原始 PRD。*
