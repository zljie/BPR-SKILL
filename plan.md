# 项目迭代面板（plan.md）

我们用这个文件做轻量迭代看板：每次开始一个新任务就新增一条卡片；实现完成并通过验收后，将卡片移动到 Done，并勾选验收标准。

## [3] 更新 JGDT-Layout 主题以匹配视觉稿

用户故事：作为产品经理，我希望 JGDT-Layout 主题能准确还原视觉稿中的浅色卡片式设计，以便提供更专业和符合预期的 B 端系统界面

验收标准：
[x] 布局结构调整：全屏布局、左侧边栏、顶部导航和标签页栏
[x] 列表页卡片化：分离条件筛选区和数据列表区为独立卡片
[x] 视觉细节优化：浅蓝色主色调、输入框/按钮样式、表格斑马线、分页器样式
[x] 仪表盘样式优化：更新统计卡片样式和系统通知区域
[x] 弹窗样式优化：更新表单弹窗的样式以匹配整体风格
[x] 主题配置调整：从深色模式改为浅色模式，更新相关 CSS 变量

关联：`index.html`, `bpr.config.js`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

## [4] 新增本体管理原型方案 (case1)

用户故事：作为产品经理，我希望能够基于需求文档 case1.md 生成一个新的本体管理系统的原型方案，以便演示数据模型元信息的管理功能。

验收标准：
[x] 创建独立的 case1.html、case1.config.js 和 case1.data.js
[x] 菜单包含：本体概述、对象类型、属性、共享属性、链接类型、行为类型
[x] 为各个资源实现配置化的 CRUD 表格页面（基于 md 的字段定义）
[x] 提取 YAML 定义中的 employee 和 department 作为初始 Mock 数据
[x] 原型直接运行在新的 HTML 页面中，使用 JGDT-Layout 主题

关联：`case1.html`, `case1.config.js`, `case1.data.js`, `Demo/case1.md`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

## [5] 新增 OD-Agent Studio 原型方案 (case2)

用户故事：作为产品经理，我希望能够基于需求文档 case2.md 生成 OD-Agent Studio 系统的原型方案，以便演示从资产管理到 Agent 组装的完整链路。

验收标准：
[x] 创建独立的 case2.html、case2.config.js 和 case2.data.js
[x] 菜单包含：工作台、本体管理、提示词管理、Skill 管理、连接器配置、服务绑定、Agent 构建配置
[x] 为各模块实现配置化的 CRUD 表格页面及字段（如 Skill 需要包含 Markdown、需要 HITL 等特色字段）
[x] 根据逻辑表设计和字段说明生成合理的 Mock 数据
[x] 提交分析报告：对比 case1 和 case2，说明哪种文档更适合基于 Schema 生成原型

关联：`case2.html`, `case2.config.js`, `case2.data.js`, `Demo/case2.md`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

## [6] 扩展 BPR 框架支持自定义组件 (Markdown 编辑器)

用户故事：作为产品经理，我希望在 BPR 框架中能够通过配置直接声明使用 Markdown 编辑器，以便在配置提示词或 Skill 时提供更好的编辑体验。

验收标准：
[x] 在 HTML 模板中引入第三方 EasyMDE 依赖
[x] 在 Runtime 中新增 `initMarkdownEditor` 挂载方法，并处理实例的生命周期（如在 closeModal 时清理）
[x] 在 HTML 弹窗表单循环中，支持 `v-if="f.component === 'markdown'"` 的渲染分支
[x] 更新 case2.config.js，将 prompt 和 skill 的 markdown 字段由 textarea 改为 markdown
[x] 确保组件渲染正常且数据能正确双向绑定

关联：`index.html`, `case1.html`, `case2.html`, `case2.config.js`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

## [7] 重构需求文档 case2.md

用户故事：作为产品经理，我希望将叙述性的 `case2.md` 重构为类似 `case1.md` 的数据模型驱动的 Markdown 文档，以便更高效地通过 AI 或配置生成前端原型代码。

验收标准：
[x] 提取原文档中的实体对象及其属性，转化为 Markdown 表格。
[x] 明确每个字段的名称、类型（如 string, enum, boolean）及是否必填。
[x] 提取左侧菜单结构，并以树状或列表形式清晰呈现。
[x] 将交互逻辑和功能说明作为块引用（Blockquote）或补充说明附加在表格下方。
[x] 将重构后的内容保存至 `Demo/case2_refactored.md`。

关联：`Demo/case2.md`, `Demo/case2_refactored.md`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

## [8] 融合 be-modal 和 be-data-table 布局结构

用户故事：作为产品经理，我希望将现有的标准组件 `be-modal` 和 `be-data-table` 的结构融入到我们的初始化 HTML 骨架中，以便在未来生成配置驱动界面时，能够使用这些标准的页面结构和交互方式（如弹窗全屏、独立条件区）。

验收标准：
[x] 分析 `be-modal.vue` 和 `be-data-table.vue` 的 DOM 结构和布局模式。
[x] 改造 `case2.html`, `index.html`, `case1.html` 的搜索区与表格区，使其各自成为独立卡片。
[x] 改造上述文件的弹窗（Modal）结构，增加全屏切换功能，优化 Header 和 Footer 布局。
[x] 确保样式和 Petite-Vue 数据绑定的兼容性。

关联：`index.html`, `case1.html`, `case2.html`
记录：创建日期 2026-05-13；完成日期 2026-05-13；

Backlog（待办）

## Done（已完成）

[BPR-001] 图书馆管理系统原型界面（单 HTML、配置驱动）

用户故事：作为产品经理/业务方，我希望有一个可直接打开运行的图书馆管理系统原型界面，以便快速演示与评审业务流程与页面结构

验收标准：

[x] 单个 HTML 文件即可运行（无需 Node/npm）

[x] 具备固定后台骨架（顶部栏、侧边栏、面包屑、内容区）

[x] 至少包含 3 个核心页面：图书、读者、借阅（列表 + 搜索 + 工具栏 + 表格）

[x] 支持基础交互：新建/编辑/查看详情/删除（基于 MockData）

关联（可选）：index.html

记录（可选）：创建日期 2026-05-13；完成日期 2026-05-13

[BPR-003] 主题（Theme）机制：配置切换风格与密度

用户故事：作为产品经理，我希望在不改 HTML 的情况下切换不同主题（例如 base 与 JGDT-Layout），以便快速适配不同品牌/密度/风格的 B 端原型

验收标准：

[x] 配置支持 ui.theme.name 选择主题，并支持 themes 注册主题包

[x] 主题支持 tokens（CSS Variables）、classes（类名覆盖）与 css（自定义样式注入）

[x] 主题支持 density（compact/comfortable/spacious）并将状态写入 DOM dataset，便于 CSS 精确控制

关联（可选）：index.html、bpr.config.js

记录（可选）：创建日期 2026-05-13；完成日期 2026-05-13

[BPR-002] 外置配置文件驱动渲染（菜单/列表/表单/动作）

用户故事：作为产品经理，我希望通过一份配置文件声明菜单、列表字段、搜索栏、工具栏按钮和模型数据，以便无需改 HTML 就能快速完成 B 端原型页面搭建

验收标准：

[x] 配置与数据可外置为独立文件（bpr.config.js / bpr.data.js），index.html 基本不改即可换业务

[x] 菜单、路由与页面标题由配置驱动，支持菜单项 key 与 page 映射

[x] 列表页的搜索条件与过滤逻辑由 schema.search 驱动（含 keyword 全文 contains 与 select/date eq）

[x] 工具栏与行操作由 action 标识驱动（支持 crud.* 与旧 action 的兼容映射）

关联（可选）：index.html、bpr.config.js、bpr.data.js

记录（可选）：创建日期 2026-05-13；完成日期 2026-05-13
