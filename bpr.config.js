window.BPR_CONFIG = {
  schemaVersion: "0.1",
  app: {
    name: "图书馆管理（原型）",
    user: { name: "管理员" },
  },
  ui: {
    theme: {
      name: "JGDT-Layout",
      density: "comfortable",
      tokens: {
        "--bpr-radius": "12px",
      },
      classes: {},
      css: "",
    },
  },
  themes: {
    base: {
      tokens: {
        "--bpr-radius": "12px",
      },
      classes: {},
      css: "",
    },
    "JGDT-Layout": {
      tokens: {
        "--bpr-radius": "4px",
        "--bpr-primary": "212 100% 45%",
        "--bpr-success": "144 57% 58%",
        "--bpr-warning": "42 84% 61%",
        "--bpr-danger": "348 100% 61%",
        "--bpr-bg": "0 0% 100%",
        "--bpr-surface": "0 0% 100%",
        "--bpr-surface-2": "210 40% 98%",
        "--bpr-border": "214 32% 91%",
        "--bpr-fg": "222 47% 11%",
        "--bpr-muted": "215 16% 47%",
        "--bpr-muted-2": "215 16% 65%",
      },
      classes: {
        topbar: "",
        contentCard: "",
        sidebar: "",
        modalCard: "",
      },
      css: `
:root[data-bpr-theme='JGDT-Layout']{
  color-scheme: light;
}

#app[data-bpr-theme='JGDT-Layout']{
  background: hsl(var(--bpr-bg));
  color: hsl(var(--bpr-fg));
}

#app[data-bpr-theme='JGDT-Layout'] .bpr-topbar{
  background: #ffffff !important;
  border-bottom: 1px solid hsl(var(--bpr-border)) !important;
  box-shadow: 0 1px 2px 0 rgba(0,0,0,0.03);
}

#app[data-bpr-theme='JGDT-Layout'] .bpr-sidebar{
  background: #ffffff !important;
  border-right: 1px solid hsl(var(--bpr-border)) !important;
  border-radius: 0 !important;
  height: calc(100vh - 56px) !important;
  top: 0 !important;
}

#app[data-bpr-theme='JGDT-Layout'] .bpr-contentCard{
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

#app[data-bpr-theme='JGDT-Layout'] .bpr-tabs{
    border-bottom: 1px solid hsl(var(--bpr-border)) !important;
    box-shadow: 0 1px 2px 0 rgba(0,0,0,0.02);
  }

  #app[data-bpr-theme='JGDT-Layout'] .bpr-modalCard{
    background: #ffffff !important;
    color: hsl(var(--bpr-fg)) !important;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
    border-radius: var(--bpr-radius) !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .bpr-modalMask{
    background: rgba(0,0,0,0.45) !important;
    backdrop-filter: blur(2px);
  }

  #app[data-bpr-theme='JGDT-Layout'] .border-slate-200,
  #app[data-bpr-theme='JGDT-Layout'] .border-slate-300{
    border-color: hsl(var(--bpr-border)) !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .bg-slate-50{
    background-color: hsl(var(--bpr-surface-2)) !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .bg-slate-100\\/50{
    background-color: #f0f2f5 !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .text-slate-500{
    color: hsl(var(--bpr-muted-2)) !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .text-slate-600{
    color: hsl(var(--bpr-muted)) !important;
  }

  #app[data-bpr-theme='JGDT-Layout'] .text-slate-700,
  #app[data-bpr-theme='JGDT-Layout'] .text-slate-800{
    color: hsl(var(--bpr-fg)) !important;
  }

/* 覆盖主色调按钮 */
#app[data-bpr-theme='JGDT-Layout'] button.bg-blue-600{
  background-color: hsl(var(--bpr-primary)) !important;
  border-radius: var(--bpr-radius);
}

#app[data-bpr-theme='JGDT-Layout'] button.bg-blue-600:hover{
  background-color: hsl(var(--bpr-primary) / 0.9) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .text-blue-600{
  color: hsl(var(--bpr-primary)) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .bg-blue-50{
  background-color: hsl(var(--bpr-primary) / 0.1) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .bg-blue-100{
  background-color: hsl(var(--bpr-primary) / 0.15) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .hover\\:text-blue-600:hover{
  color: hsl(var(--bpr-primary)) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .hover\\:border-blue-300:hover{
  border-color: hsl(var(--bpr-primary) / 0.4) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .focus\\:border-blue-500:focus{
  border-color: hsl(var(--bpr-primary)) !important;
}

#app[data-bpr-theme='JGDT-Layout'] .focus\\:ring-blue-500:focus{
  --tw-ring-color: hsl(var(--bpr-primary) / 0.3) !important;
}

/* 输入框统一圆角 */
#app[data-bpr-theme='JGDT-Layout'] input,
#app[data-bpr-theme='JGDT-Layout'] select{
  border-radius: var(--bpr-radius) !important;
}

/* 所有的圆角元素应用主题圆角 */
#app[data-bpr-theme='JGDT-Layout'] .rounded-md{
  border-radius: var(--bpr-radius) !important;
}

/* 表格样式增强 */
#app[data-bpr-theme='JGDT-Layout'] th{
  background-color: #f5f7fa !important;
  color: #606266 !important;
  font-weight: 600 !important;
}

#app[data-bpr-theme='JGDT-Layout'] td{
  color: #606266 !important;
}
`,
    },
  },
  menus: [
    { key: "dashboard", label: "仪表盘", icon: "D", page: "dashboard" },
    { key: "books", label: "图书", icon: "B", page: "books" },
    { key: "members", label: "读者", icon: "M", page: "members" },
    { key: "loans", label: "借阅", icon: "L", page: "loans" },
    { key: "data", label: "数据", icon: "D", page: "data" },
  ],
  pages: {
    dashboard: {
      title: "仪表盘",
      type: "dashboard",
      subtitle: "概览与快捷入口（示例）",
    },
    books: {
      title: "图书管理",
      type: "list",
      entity: "books",
      primaryKey: "id",
      toolbar: [
        { id: "create", type: "button", label: "新建", icon: "+", tone: "primary", action: "crud.create" },
        { id: "delete", type: "button", label: "删除", icon: "–", tone: "danger", action: "crud.bulkDelete" },
      ],
      search: [
        { field: "keyword", label: "关键词", component: "input", placeholder: "书名 / 作者 / ISBN", op: "contains" },
        { field: "category", label: "分类", component: "select", options: ["文学", "技术", "管理", "历史"], op: "eq" },
        { field: "status", label: "状态", component: "select", options: ["在馆", "借出"], op: "eq" },
      ],
      table: {
        columns: [
          { field: "title", label: "书名" },
          { field: "author", label: "作者" },
          { field: "isbn", label: "ISBN" },
          { field: "category", label: "分类" },
          { field: "status", label: "状态", component: "status" },
        ],
        rowActions: [
          { id: "detail", label: "查看", tone: "neutral", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" },
        ],
      },
      form: [
        { field: "title", label: "书名", component: "input" },
        { field: "author", label: "作者", component: "input" },
        { field: "isbn", label: "ISBN", component: "input" },
        { field: "category", label: "分类", component: "select", options: ["文学", "技术", "管理", "历史"] },
        { field: "location", label: "馆藏位置", component: "input", placeholder: "如：A-3-12" },
        { field: "status", label: "状态", component: "select", options: ["在馆", "借出"], default: "在馆" },
      ],
    },
    members: {
      title: "读者管理",
      type: "list",
      entity: "members",
      primaryKey: "id",
      toolbar: [
        { id: "create", type: "button", label: "新建", icon: "+", tone: "primary", action: "crud.create" },
        { id: "delete", type: "button", label: "删除", icon: "–", tone: "danger", action: "crud.bulkDelete" },
      ],
      search: [
        { field: "keyword", label: "关键词", component: "input", placeholder: "姓名 / 电话 / 读者编号", op: "contains" },
        { field: "status", label: "状态", component: "select", options: ["启用", "禁用"], op: "eq" },
      ],
      table: {
        columns: [
          { field: "memberNo", label: "读者编号" },
          { field: "name", label: "姓名" },
          { field: "phone", label: "电话" },
          { field: "status", label: "状态", component: "status" },
        ],
        rowActions: [
          { id: "detail", label: "查看", tone: "neutral", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" },
        ],
      },
      form: [
        { field: "memberNo", label: "读者编号", component: "input", placeholder: "如：U0001" },
        { field: "name", label: "姓名", component: "input" },
        { field: "phone", label: "电话", component: "input" },
        { field: "status", label: "状态", component: "select", options: ["启用", "禁用"], default: "启用" },
      ],
    },
    loans: {
      title: "借阅管理",
      type: "list",
      entity: "loans",
      primaryKey: "id",
      toolbar: [
        { id: "create", type: "button", label: "新建", icon: "+", tone: "primary", action: "crud.create" },
        { id: "delete", type: "button", label: "删除", icon: "–", tone: "danger", action: "crud.bulkDelete" },
      ],
      search: [
        { field: "keyword", label: "关键词", component: "input", placeholder: "书名 / 读者", op: "contains" },
        { field: "status", label: "状态", component: "select", options: ["借阅中", "已归还"], op: "eq" },
        { field: "borrowDate", label: "借阅日期", component: "date", op: "eq" },
      ],
      table: {
        columns: [
          { field: "bookTitle", label: "书名" },
          { field: "memberName", label: "读者" },
          { field: "borrowDate", label: "借阅日期" },
          { field: "dueDate", label: "应还日期" },
          { field: "status", label: "状态", component: "status" },
        ],
        rowActions: [
          { id: "detail", label: "查看", tone: "neutral", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" },
        ],
      },
      form: [
        { field: "bookTitle", label: "书名", component: "select", optionsFrom: "books.title" },
        { field: "memberName", label: "读者", component: "select", optionsFrom: "members.name" },
        { field: "borrowDate", label: "借阅日期", component: "date", default: "@today" },
        { field: "dueDate", label: "应还日期", component: "date" },
        { field: "returnDate", label: "归还日期", component: "date" },
        { field: "status", label: "状态", component: "select", options: ["借阅中", "已归还"], default: "借阅中" },
      ],
    },
  },
};
