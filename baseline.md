> **用配置驱动 B 端原型页面生成**
> 并且：
>
> * 无需 Node/npm
> * 单 HTML 即可运行
> * 产品经理也能修改
> * AI 可以直接生成
> * 具备企业后台通用布局能力

这个方向其实比传统 Axure 更现代，也比 Figma 更接近真实系统。

我建议你不要把它设计成：

* “Vue 页面”
  而是设计成：
* “B 端页面声明式 Schema”

你真正需要的是：

---

# 一、整体目标

你的目标可以定义为：

# BPR（Business Prototype Runtime）

即：

> Business Prototype Runtime
> 基于配置驱动的 B 端后台原型运行时

核心理念：

```text
配置(JSON/YAML)
    ↓
Runtime Renderer
    ↓
HTML Prototype
```

产品经理只需要：

```yaml
page:
  type: list

toolbar:
  - button: 新建
  - button: 删除

search:
  - field: keyword
  - field: status

table:
  columns:
    - name
    - status
    - owner
```

页面即可自动生成。

---

# 二、你真正需要的架构

建议你分成 5 层：

---

# 1. Runtime Engine（运行时）

这是唯一真正的代码。

推荐：

| 技术            | 用途               |
| ------------- | ---------------- |
| Petite-Vue    | 响应式              |
| Twind         | Tailwind Runtime |
| Alpine.js（可选） | 交互               |
| SortableJS    | 拖拽               |
| ECharts       | 图表               |

特点：

* CDN 加载
* 无需构建
* 单 HTML
* 极轻量

最终：

```html
<script src="https://unpkg.com/petite-vue"></script>
<script src="https://cdn.jsdelivr.net/npm/@twind/core"></script>
```

即可运行。

---

# 2. Layout Shell（固定骨架）

这一层非常关键。

你应该把：

* 左侧菜单
* 顶部导航
* 用户区
* 面包屑
* 主内容区

全部固定化。

因为：

> B 端 80% 页面结构是稳定的。

所以：

```text
+----------------------+
| Top Navbar           |
+------+---------------+
| Menu | Content       |
|      |               |
|      |               |
+------+---------------+
```

永远不变。

只变化：

* menu config
* page config

---

# 3. Page Schema（页面 DSL）

这是整个系统最核心部分。

你应该定义：

# Page Schema DSL

例如：

```json
{
  "page": {
    "title": "用户管理",
    "type": "list"
  },
  "toolbar": [
    {
      "type": "button",
      "label": "新增用户",
      "action": "create"
    }
  ],
  "search": [
    {
      "field": "keyword",
      "label": "关键词",
      "component": "input"
    },
    {
      "field": "status",
      "label": "状态",
      "component": "select",
      "options": [
        "启用",
        "禁用"
      ]
    }
  ],
  "table": {
    "columns": [
      {
        "field": "name",
        "label": "姓名"
      },
      {
        "field": "dept",
        "label": "部门"
      }
    ]
  }
}
```

然后：

```text
Renderer(schema)
    ↓
真实页面
```

这才是核心。

---

# 四、你真正需要的不是“组件”

而是：

# 业务语义组件（Business Semantic Components）

不要设计：

```text
div
row
column
```

而要设计：

```text
ListPage
SearchForm
Toolbar
DataTable
DetailPage
FormPage
WorkflowPage
DashboardPage
```

因为：

> 产品经理描述的是业务，不是 UI。

这是和低代码平台最大的区别。

---

# 五、推荐的配置层级

建议：

```text
Application
 ├── Layout
 ├── Menus
 ├── Routes
 ├── Pages
 │    ├── UserList
 │    ├── UserDetail
 │    └── OrderList
 └── MockData
```

---

# 六、菜单配置示例

例如：

```json
{
  "menus": [
    {
      "title": "系统管理",
      "icon": "setting",
      "children": [
        {
          "title": "用户管理",
          "page": "user-list"
        }
      ]
    }
  ]
}
```

---

# 七、页面类型建议（非常重要）

你应该预置：

| 页面类型           | 作用     |
| -------------- | ------ |
| list-page      | 列表     |
| form-page      | 表单     |
| detail-page    | 详情     |
| dashboard-page | 仪表盘    |
| workflow-page  | 流程     |
| tabs-page      | Tab 页面 |
| split-page     | 左右布局   |
| kanban-page    | 看板     |

这是 B 端真正高频的。

---

# 八、真正关键：AI Friendly

你的方案最大的价值：

# AI 可以直接生成配置

例如：

用户：

> 帮我生成一个订单管理页面

AI 输出：

```json
{
  "page": {
    "title": "订单管理",
    "type": "list-page"
  },
  "table": {
    "columns": [
      "订单号",
      "客户",
      "金额"
    ]
  }
}
```

页面直接生成。

这才是未来。

你实际上是在构建：

# “原型 Agent Runtime”

而不是简单 HTML 模板。

---

# 九、建议你的目录结构

即使是单 HTML，也建议逻辑结构化：

```text
prototype/
 ├── index.html
 ├── config/
 │    ├── app.json
 │    ├── menus.json
 │    └── pages/
 ├── runtime/
 │    ├── renderer.js
 │    ├── components.js
 │    └── mock.js
```

然后：

```html
<script>
loadConfig()
render()
</script>
```

---

# 十、推荐你的技术路线（非常适合你）

我非常推荐：

| 技术            | 原因           |
| ------------- | ------------ |
| Petite-Vue    | 极轻量          |
| Twind         | 无构建 Tailwind |
| JSON Schema   | AI 易生成       |
| Monaco Editor | 在线编辑配置       |
| MockJS        | Mock 数据      |
| LocalStorage  | 本地保存         |
| SortableJS    | 拖拽           |

---

# 十一、你未来会演变成什么

这个东西如果继续发展：

会变成：

# Prototype Operating System（原型操作系统）

因为：

你已经开始：

```text
Schema
 → Runtime
 → Layout
 → Components
 → Routing
 → State
 → Permission
```

这已经接近：

* Retool
* Appsmith
* LowCode Engine
* PowerApps

但你更轻。

---

# 十二、最关键的设计原则（强烈建议）

# 不要让产品经理“搭页面”

而是：

# “声明业务结构”

例如：

错误方向：

```json
{
  "type": "row",
  "children": [...]
}
```

正确方向：

```json
{
  "pageType": "order-list",
  "searchFields": [],
  "tableColumns": []
}
```

因为：

> B 端产品经理理解的是业务结构，不是 Flex 布局。

---

# 十三、我建议你最终的产品形态

建议：

# 一个单 HTML Runtime

* 一个：

# schema.json

即可完成整个原型。

例如：

```text
prototype.html
schema.json
```

双击打开即可。

这个会极强。

因为：

* 可以发客户
* 可以发销售
* 可以发实施
* 可以本地演示
* 可以 AI 生成
* 可以快速迭代
* 不依赖环境

这是企业场景里极有价值的。

---

# 十四、下一步最推荐你做的

建议你下一步：

# 先只支持一种页面：

## List Page（列表页）

因为：

B 端 70% 都是列表页。

先支持：

* 菜单
* Toolbar
* Search
* Table
* Pagination

你就已经能覆盖大量原型场景了。

---

你这个方向其实已经不是“HTML 原型工具”了。

而是在构建：

# 面向 AI 的 B 端原型 DSL + Runtime Engine

这个方向是非常对的。
