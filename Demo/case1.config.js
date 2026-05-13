window.BPR_CONFIG = {
  schemaVersion: "0.1",
  app: {
    name: "本体管理系统",
    user: { name: "管理员" },
  },
  ui: {
    theme: {
      name: "JGDT-Layout",
      density: "comfortable",
    },
  },
  themes: {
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
      classes: {},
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
    { key: "dashboard", label: "本体概述", icon: "🏠", page: "dashboard" },
    { key: "object-types", label: "对象类型", icon: "📦", page: "object-types" },
    { key: "properties", label: "属性", icon: "🏷️", page: "properties" },
    { key: "shared-properties", label: "共享属性", icon: "🔗", page: "shared-properties" },
    { key: "link-types", label: "链接类型", icon: "🔀", page: "link-types" },
    { key: "action-types", label: "行为类型", icon: "⚡", page: "action-types" }
  ],

  pages: {
    "dashboard": {
      title: "本体管理概述",
      subtitle: "管理语义本体配置，包含数据集、关系、指标与行为定义",
      type: "dashboard",
    },
    "object-types": {
      title: "对象类型",
      subtitle: "管理本体下的数据实体模型",
      type: "list",
      entity: "object-types",
      primaryKey: "object_type_code",

      toolbar: [
        { id: "create", label: "新增", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],

      search: [
        { field: "object_type_code", label: "对象标识", component: "input", placeholder: "请输入标识", op: "contains" },
        { field: "object_type_name", label: "对象名称", component: "input", placeholder: "请输入名称", op: "contains" },
        { field: "object_type_status", label: "状态", component: "select", options: ["draft", "deprecated"], op: "eq" }
      ],

      table: {
        columns: [
          { field: "object_type_code", label: "对象类型标识", primary: true },
          { field: "object_type_name", label: "对象类型名称" },
          { field: "object_type_source", label: "数据源" },
          { field: "object_type_primary_key", label: "主键字段" },
          { field: "object_type_status", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "detail", label: "查看", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },

      form: [
        { field: "object_type_code", label: "对象类型标识", component: "input", required: true },
        { field: "object_type_name", label: "对象类型名称", component: "input", required: true },
        { field: "object_type_source", label: "数据源", component: "input" },
        { field: "object_type_primary_key", label: "主键字段", component: "input", required: true },
        { field: "object_type_description", label: "描述", component: "input" },
        { field: "object_type_status", label: "状态", component: "select", options: ["draft", "deprecated"], default: "draft" }
      ]
    },

    "properties": {
      title: "属性",
      subtitle: "管理对象类型关联的属性字段",
      type: "list",
      entity: "properties",
      primaryKey: "properties_code",

      toolbar: [
        { id: "create", label: "新增属性", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],

      search: [
        { field: "properties_code", label: "属性标识", component: "input", placeholder: "请输入标识", op: "contains" },
        { field: "properties_name", label: "属性名称", component: "input", placeholder: "请输入名称", op: "contains" },
        { field: "properties_object_type_code", label: "所属对象", component: "select", optionsFrom: "object-types.object_type_code", op: "eq" }
      ],

      table: {
        columns: [
          { field: "properties_code", label: "属性标识", primary: true },
          { field: "properties_name", label: "属性名称" },
          { field: "properties_object_type_code", label: "所属对象" },
          { field: "properties_type", label: "类型" },
          { field: "properties_is_primary_key", label: "是否主键" },
          { field: "properties_status", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },

      form: [
        { field: "properties_code", label: "属性标识", component: "input", required: true },
        { field: "properties_name", label: "属性名称", component: "input", required: true },
        { field: "properties_object_type_code", label: "所属对象类型", component: "select", optionsFrom: "object-types.object_type_code", required: true },
        { field: "properties_type", label: "属性类型", component: "select", options: ["string", "number", "integer", "boolean", "date", "datetime", "time", "json", "array"], required: true },
        { field: "properties_is_primary_key", label: "是否主键", component: "select", options: ["true", "false"] },
        { field: "properties_is_nullable", label: "是否允许为空", component: "select", options: ["true", "false"] },
        { field: "properties_status", label: "状态", component: "select", options: ["draft", "deprecated"], default: "draft" }
      ]
    },

    "shared-properties": {
      title: "共享属性",
      subtitle: "管理多个对象间共享的通用属性",
      type: "list",
      entity: "shared-properties",
      primaryKey: "properties_code",
      toolbar: [{ id: "create", label: "新增共享属性", tone: "primary", action: "crud.create" }],
      search: [{ field: "properties_name", label: "属性名称", component: "input" }],
      table: {
        columns: [
          { field: "properties_code", label: "共享属性标识", primary: true },
          { field: "properties_name", label: "共享属性名称" }
        ],
        rowActions: [{ id: "edit", label: "编辑", action: "crud.edit" }]
      },
      form: [
        { field: "properties_code", label: "共享属性标识", component: "input", required: true },
        { field: "properties_name", label: "共享属性名称", component: "input", required: true }
      ]
    },

    "link-types": {
      title: "链接类型",
      subtitle: "管理对象类型之间的关联关系",
      type: "list",
      entity: "link-types",
      primaryKey: "link_types_code",

      toolbar: [
        { id: "create", label: "新增关系", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],

      search: [
        { field: "link_types_code", label: "链接标识", component: "input", placeholder: "请输入标识", op: "contains" },
        { field: "link_types_from", label: "来源对象", component: "select", optionsFrom: "object-types.object_type_code", op: "eq" },
        { field: "link_types_to", label: "目标对象", component: "select", optionsFrom: "object-types.object_type_code", op: "eq" }
      ],

      table: {
        columns: [
          { field: "link_types_code", label: "链接类型标识", primary: true },
          { field: "link_types_name", label: "关系名称" },
          { field: "link_types_from", label: "来源对象类型" },
          { field: "link_types_to", label: "目标对象类型" },
          { field: "link_types_cardinality", label: "基数" },
          { field: "link_types_status", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },

      form: [
        { field: "link_types_code", label: "链接类型标识", component: "input", required: true },
        { field: "link_types_name", label: "关系名称", component: "input", required: true },
        { field: "link_types_from", label: "来源对象类型", component: "select", optionsFrom: "object-types.object_type_code", required: true },
        { field: "link_types_to", label: "目标对象类型", component: "select", optionsFrom: "object-types.object_type_code", required: true },
        { field: "link_types_cardinality", label: "基数", component: "select", options: ["1:1", "1:N", "N:1", "M:N"], required: true },
        { field: "link_types_status", label: "状态", component: "select", options: ["draft", "deprecated"], default: "draft" }
      ]
    },

    "action-types": {
      title: "行为类型",
      subtitle: "管理数据模型上的业务操作与动作",
      type: "list",
      entity: "action-types",
      primaryKey: "action_type_code",

      toolbar: [
        { id: "create", label: "新增动作", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],

      search: [
        { field: "action_type_code", label: "动作标识", component: "input", placeholder: "请输入标识", op: "contains" },
        { field: "action_type_kind", label: "类型", component: "select", options: ["command", "query"], op: "eq" }
      ],

      table: {
        columns: [
          { field: "action_type_code", label: "动作标识", primary: true },
          { field: "action_type_name", label: "动作名称" },
          { field: "action_type_kind", label: "类型" },
          { field: "action_type_operation", label: "操作" },
          { field: "action_type_status", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },

      form: [
        { field: "action_type_code", label: "动作标识", component: "input", required: true },
        { field: "action_type_name", label: "动作名称", component: "input", required: true },
        { field: "action_type_kind", label: "类型", component: "select", options: ["command", "query"], required: true },
        { field: "action_type_operation", label: "操作", component: "select", options: ["create", "update", "upsert", "delete", "read", "list", "search"], required: true },
        { field: "action_type_status", label: "状态", component: "select", options: ["draft", "deprecated"], default: "draft" }
      ]
    }
  }
};