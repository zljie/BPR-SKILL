# 本体管理系统（Case1）产品设计说明（逆向）

| 属性 | 值 |
|------|-----|
| 文档性质 | 由实现倒推的**结构化需求说明**，与 `case2_product_spec_reverse.md` 同范式 |
| 来源文件 | `case1.config.js`、`case1.data.js`、`case1.html` |
| 配置版本 | `schemaVersion: "0.1"` |
| 生成说明 | **配置与数据**为字段与枚举的权威来源；**HTML/脚本**描述壳层布局与运行时行为。三者冲突时以实现为准并标注 |

---

## 1. 产品定位

**本体管理系统**：面向「语义本体」元数据配置的控制台原型，覆盖**对象类型、属性、共享属性、链接类型、行为类型**等核心资源；Mock 数据源自 employee / department 领域示例（与 `plan.md` 中 case1 约定一致）。无真实后端，刷新即丢失内存修改。

---

## 2. 信息架构（导航）

| key | label | page | 页面类型 |
|-----|-------|------|----------|
| dashboard | 本体概述 | dashboard | dashboard |
| object-types | 对象类型 | object-types | list |
| properties | 属性 | properties | list |
| shared-properties | 共享属性 | shared-properties | list |
| link-types | 链接类型 | link-types | list |
| action-types | 行为类型 | action-types | list |

**壳层（HTML）**：顶栏应用名与用户、可折叠侧栏、Hash 路由 `#<pageKey>`、标签栏展示当前页标题；内容区展示 `title` + `subtitle`。

---

## 3. 全局 UI 与主题

| 项 | 配置路径 | 说明 |
|----|-----------|------|
| 应用名 | `app.name` | 本体管理系统 |
| 主题 | `ui.theme.name` | `JGDT-Layout` |
| 密度 | `ui.theme.density` | `comfortable` |
| 主题包 | `themes["JGDT-Layout"]` | CSS 变量 + 注入样式（表格头、输入框圆角等） |
| 可选页面字段 | `searchTitle`、`tableTitle`、`searchHelp`、`emptyText` | 壳层已支持；未配置时使用默认「筛选」等 |

---

## 4. 页面类型与公共能力

### 4.1 `dashboard`（本体概述）

| 字段 | 值 |
|------|-----|
| title | 本体管理概述 |
| subtitle | 管理语义本体配置，包含数据集、关系、指标与行为定义 |
| 指标卡 | 对象类型总数 → `data['object-types'].length`；链接类型总数 → `data['link-types'].length`；行为类型总数 → `data['action-types'].length` |

与 `case1.data.js` 中实体键名一致，无键名错位问题。

### 4.2 `list` 列表页（壳层与运行时）

与 Case2 对齐的 BPR 列表骨架：

1. **筛选区**：`sticky`；`searchTitle` 或默认「筛选」；搜索 / 重置 / 收起·展开（`ui.searchCollapsed`）；筛选项 `input` | `select` | `date`；`select` 选项来自 `options` 或 `optionsFrom: "<entity>.<prop>"`（`entity` 可含连字符，如 `object-types`）。
2. **主表卡**：工具栏（配置 `toolbar` + 占位：刷新、导出、列设置）；表格含多选、序号、配置列、行操作；底部分页区为展示用（条数随过滤结果变化，翻页控件静态）。
3. **筛选算子**：显式 `op` 为 `contains` / `eq`；未写 `op` 时，脚本对 `input` 默认 `contains`，其余默认 `eq`。字段名 `keyword` 时（本配置未使用）对整行拼接做包含匹配。
4. **工具栏动作**：`crud.create` / `crud.bulkDelete` / `crud.detail` / `crud.edit` / `crud.remove` 语义同 Case2。
5. **弹窗**：字段组件 `input` | `textarea` | `markdown` | `select` | `date`；`required` 显示 `*`；`default` 与 `@today`；**查看模式**不展示底部按钮；全屏与 `body` 滚动锁；Markdown 关闭时销毁实例。
6. **状态列样式**：`statusPillClass` / `statusDotClass` 内置含 `draft`、`deprecated`、`active`（及图书馆遗留中文状态键，不影响本体枚举）。

### 4.3 主键与新建（实现约束）

- `saveModal` 新建：`primaryKey` 有值则沿用表单；**若为空**则调用 `nextId`（对主键做 `Number` 解析后取 max+1）。  
- **本案例主键均为字符串**（如 `object_type_code`、`employee`）。需求上要求用户在新建表单**必须填写主键**；若留空，运行时会生成**数值型**主键，与业务标识语义不一致。

---

## 5. 分页面需求说明

### 5.1 对象类型 `object-types`

| 项 | 内容 |
|----|------|
| 实体键 | `object-types`（与 `BPR_DATA` 键一致） |
| 主键 | `object_type_code` |
| subtitle | 管理本体下的数据实体模型 |
| 工具栏 | 新增（primary）、批量删除（danger） |
| 搜索 | 对象标识 contains；对象名称 contains；状态 eq（选项仅 `draft`、`deprecated`） |
| 表格列 | 对象类型标识（主列）；对象类型名称；数据源；主键字段；状态（胶囊） |
| 行操作 | 查看；编辑；删除 |
| 表单 | 对象类型标识*；对象类型名称*；数据源；主键字段*；描述；状态（draft/deprecated，默认 draft） |

> **配置提示**：搜索「状态」下拉里无 `active`，与 `status` 列样式映射中存在的 `active` 不完全对称；若产品需要「已发布」类状态，应同时扩展 `search.options` 与表单/数据枚举。

---

### 5.2 属性 `properties`

| 项 | 内容 |
|----|------|
| 实体键 | `properties` |
| 主键 | `properties_code` |
| subtitle | 管理对象类型关联的属性字段 |
| 工具栏 | 新增属性、批量删除 |
| 搜索 | 属性标识 contains；属性名称 contains；所属对象 eq（`optionsFrom: object-types.object_type_code`） |
| 表格列 | 属性标识（主列）；属性名称；所属对象；类型；是否主键；状态（胶囊） |
| 行操作 | 编辑；删除（无「查看」） |
| 表单 | 属性标识*；属性名称*；所属对象类型*（select）；属性类型*（string/number/integer/boolean/date/datetime/time/json/array）；是否主键（true/false）；是否允许为空（true/false）；状态（draft/deprecated，默认 draft） |

---

### 5.3 共享属性 `shared-properties`

| 项 | 内容 |
|----|------|
| 实体键 | `shared-properties` |
| 主键 | `properties_code` |
| subtitle | 管理多个对象间共享的通用属性 |
| 工具栏 | 仅「新增共享属性」（无批量删除按钮） |
| 搜索 | 属性名称（`input`，配置未写 `op`，运行时按默认 contains） |
| 表格列 | 共享属性标识（主列）；共享属性名称 |
| 行操作 | 仅「编辑」（无删除、无查看） |
| 表单 | 共享属性标识*；共享属性名称* |

**数据**：当前 Mock 为空数组 `[]`，列表为空态；勾选列仍存在但无批量删除入口。

---

### 5.4 链接类型 `link-types`

| 项 | 内容 |
|----|------|
| 实体键 | `link-types` |
| 主键 | `link_types_code` |
| subtitle | 管理对象类型之间的关联关系 |
| 工具栏 | 新增关系、批量删除 |
| 搜索 | 链接标识 contains；来源对象 eq；目标对象 eq（均 `optionsFrom: object-types.object_type_code`） |
| 表格列 | 链接类型标识（主列）；关系名称；来源对象类型；目标对象类型；基数；状态（胶囊） |
| 行操作 | 编辑；删除 |
| 表单 | 链接类型标识*；关系名称*；来源对象类型*；目标对象类型*；基数*（1:1 / 1:N / N:1 / M:N）；状态（默认 draft） |

---

### 5.5 行为类型 `action-types`

| 项 | 内容 |
|----|------|
| 实体键 | `action-types` |
| 主键 | `action_type_code` |
| subtitle | 管理数据模型上的业务操作与动作 |
| 工具栏 | 新增动作、批量删除 |
| 搜索 | 动作标识 contains；类型 eq（`command` / `query`） |
| 表格列 | 动作标识（主列）；动作名称；类型；操作；状态（胶囊） |
| 行操作 | 编辑；删除 |
| 表单 | 动作标识*；动作名称*；类型*（command/query）；操作*（create/update/upsert/delete/read/list/search）；状态（默认 draft） |

---

## 6. 数据模型与样例（`case1.data.js`）

实体名与 `config.pages.*.entity` 对应。以下为字段与示例（类型为从样例与表单推断）。

### 6.1 `object-types`

| 字段 | 说明 | 示例 |
|------|------|------|
| object_type_code | 业务主键 | employee, department |
| object_type_name | 显示名 | 员工, 部门 |
| object_type_description | 描述 | 文本 |
| object_type_source | 数据源标识 | hr_db.employee |
| object_type_primary_key | 物理主键字段名 | emp_id, dept_code |
| object_type_status | 生命周期 | draft |

### 6.2 `properties`

| 字段 | 说明 | 示例 |
|------|------|------|
| properties_code | 主键 | emp_id, name, … |
| properties_name | 显示名 | 员工编号, 姓名, … |
| properties_object_type_code | 外键 → object_types | employee, department |
| properties_type | 类型枚举 | string |
| properties_is_primary_key | 字符串布尔 | true / false |
| properties_is_nullable | 字符串布尔 | true / false |
| properties_status | 状态 | draft |

### 6.3 `shared-properties`

当前无样例行；结构由表单推断为 `properties_code`、`properties_name`。

### 6.4 `link-types`

| 字段 | 说明 | 示例 |
|------|------|------|
| link_types_code | 主键 | employee_belongs_to_department |
| link_types_name | 关系名 | 员工所属部门 |
| link_types_from / link_types_to | 对象类型 code | employee ↔ department |
| link_types_cardinality | 基数 | N:1, 1:1 |
| link_types_status | 状态 | draft |

### 6.5 `action-types`

| 字段 | 说明 | 示例 |
|------|------|------|
| action_type_code | 主键 | create_employee |
| action_type_name | 名称 | 创建员工 |
| action_type_kind | command / query | command |
| action_type_operation | 操作动词 | create, list, update |
| action_type_status | 状态 | draft |

---

## 7. 非功能与实现杂项

| 类别 | 说明 |
|------|------|
| 运行方式 | 单 HTML + CDN（Petite-Vue、Twind、EasyMDE）；无构建 |
| 持久化 | 无；内存数据 |
| 权限 | 无 |
| 脚本残留 | `case1.html` 中仍存在 `recentLoans` 等与图书馆原型相关的辅助函数，本体页面未使用；可视为死代码，后续可删以减小体积 |

---

## 8. 维护建议

1. 与 Case2 相同：**需求变更**优先在本文档或 `case1.config.js` 中保持表格化字段一致，再同步另一方。  
2. 扩展「状态」枚举时，同步 **search.options、form.options、Mock 数据、status 样式映射**（若不用内置 draft/deprecated/active）。  
3. 若共享属性需删除与批量能力，在 `shared-properties` 上补 `toolbar` 与 `rowActions`，并明确是否保留多选列。

---

*本文档由仓库内 case1 实现逆向生成，非原始 PRD。*
