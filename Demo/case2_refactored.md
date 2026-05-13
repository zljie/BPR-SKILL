# OD-Agent Studio 需求规格说明书 (数据模型驱动版)

## 一、顶层结构：工作台 (Dashboard)
提供全局统计和概览信息。
*(非实体持久化表，基于其他实体数据进行聚合)*

## 二、本体管理（Ontology）

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | 本体唯一标识（如：`dtp_procurement`） |
| `name` | string | ✅ | 本体名称（如：`DTP采购本体`） |
| `version` | string | ✅ | 版本号（如：`0.1.2`） |
| `desc` | string | ❌ | 描述，说明本体覆盖的业务域与边界 |
| `yaml` | text(多行) | ✅ | 本体定义的核心 YAML 内容 |
| `status` | enum | ✅ | 状态：`active` 激活 / `inactive` 停用 |

> 🔻 功能说明：
> - 支持 YAML 文件的上传、在线新建、编辑与下载导出。
> - 支持自动解析本体 YAML，展示 Domain、Action 数量、Entity 数量。
> - 支持语义校验（Action ID 是否重复、是否缺失 `io_schema` 等）。

---

## 三、提示词管理（Prompt）

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | 提示词版本唯一标识 |
| `name` | string | ✅ | 版本名称（如：`v1-采购标准版`） |
| `ontologyId` | string | ✅ | 关联的本体模型 ID |
| `version` | string | ✅ | 版本号 |
| `desc` | string | ❌ | 描述，说明该版本的核心改进点 |
| `markdown` | text(多行) | ✅ | Markdown 格式的大模型 System Prompt 正文（采用 Frontmatter 语法） |

> 🔻 联动配置说明：
> - 界面配置时，需先选择或固定关联的“本体模型（Ontology）”。
> - 只有选择本体后，才能根据本体内的对象和动作准确地编写和校验提示词。

---

## 四、意图识别管理（Intent）

> 用于配置自然语言到具体本体意图的映射规则，提升 Agent 意图识别准确率。

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | 意图唯一标识 |
| `name` | string | ✅ | 意图名称 |
| `ontologyId` | string | ✅ | 关联的本体模型 ID |
| `desc` | string | ❌ | 意图的业务场景描述 |
| `utterances` | text(多行) | ✅ | 触发该意图的用户话术示例（多行，每行一条） |

> 🔻 联动配置说明：
> - 界面配置时，必须先选择关联的“本体模型（Ontology）”。
> - 意图的定义需严格受限于所选本体所涵盖的业务域。

---

## 五、Skill 管理（Skill）

> Skill 是大模型执行具体动作的单元，从本体 Action 同步生成。

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | Skill 唯一标识 |
| `name` | string | ✅ | 内部标识符 |
| `displayName` | string | ✅ | 展示名称 |
| `ontologyId` | string | ✅ | 关联的本体模型 ID |
| `action` | string | ✅ | 关联的本体 Action ID |
| `priority` | integer | ✅ | 优先级（默认 `50`） |
| `needsHitl` | boolean | ✅ | 是否强制需要人工确认（HITL，写操作默认开启） |
| `enabled` | boolean | ✅ | 是否启用 |
| `markdown` | text(多行) | ✅ | 包含 AI、Service、Governance 三部分配置的 Markdown 文本 |

> 🔻 功能说明与联动配置：
> - 支持从当前激活的本体 Actions 提取并一键生成对应的 Skill。
> - 实时校验 Skill 绑定的 `action` 是否存在于当前本体中。
> - 界面配置时，需先选择关联的“本体模型（Ontology）”，随后 `action` 下拉列表将自动过滤并仅显示该本体下的动作集合。

---

## 六、连接器管理（Connector）

> 将抽象的 action 映射到真实的物理服务调用之前，需先定义可复用的连接器。

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | 连接器唯一标识 |
| `name` | string | ✅ | 连接器名称 |
| `env` | enum | ✅ | 环境：`dev` / `staging` / `prod` |
| `type` | enum | ✅ | 类型：`http` / `gateway` / `mcp` / `local` |
| `baseUrl` | string | ✅ | 根地址（Base URL） |
| `timeout` | integer | ❌ | 超时时间（毫秒，默认 `5000`） |
| `testPath` | string | ❌ | 测试路径 |
| `headers` | text(多行) | ❌ | 鉴权头部，支持占位符（如 `Authorization: Bearer ${TOKEN}`） |

---

## 七、服务绑定（ServiceBinding）

> 将本体动作（Action）绑定到具体的物理连接器和接口上。

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `id` | string | ✅ | 绑定关系唯一标识 |
| `actionId` | string | ✅ | 本体动作 ID |
| `tool` | string | ✅ | 工具名称 |
| `impl` | enum | ✅ | 实现方式：`http` / `local_tool` / `mcp` |
| `connectorId` | string | ✅ | 关联的连接器 ID |
| `method` | enum | ✅ | HTTP 方法：`GET` / `POST` / `PUT` / `DELETE` / `PATCH` |
| `endpoint` | string | ✅ | 接口具体路径（Endpoint） |

---

## 八、Agent 构建配置（AgentConfig）

> 最终的装配中心，将前置的所有资源打包为一个可运行的 Agent 实体。

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `name` | string | ✅ | Agent 配置名称 |
| `model` | string | ✅ | 使用的大模型（如：`deepseek-v4-pro`） |
| `maxIters` | integer | ✅ | 最大迭代轮次（默认 `10`） |
| `promptId` | string | ✅ | 绑定的 Prompt ID |
| `useIntents` | boolean | ✅ | 是否启用本地意图识别配置 |
| `enabledSkills` | string | ❌ | 挂载的 Skill ID 列表（逗号分隔） |
| `workflowId` | string | ❌ | 挂载的业务场景工作流 ID |

---

## 九、运行中心 (Run Center)
提供交互式的测试沙箱。
*(非实体持久化表，而是运行时界面)*

> 🔻 功能说明：
> - 不依赖常驻的 Agent 实例，直接将配置与用户 Query 提交到后端进行无状态运行。
> - 通过 SSE 流式展示运行事件。
> - 触发 `needsHitl=true` 的操作时，弹出拦截框等待人工确认。

---

## 十、左侧菜单结构（最终版）

```text
工作台 (dashboard)
本体管理 (ontology)
提示词管理 (prompt)
意图识别管理 (intent)
Skill 管理 (skill)
连接器配置 (connector)
服务绑定 (service-binding)
Agent 构建配置 (agent-config)
```
