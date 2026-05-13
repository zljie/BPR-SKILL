window.BPR_CONFIG = {
  schemaVersion: "0.1",
  app: {
    name: "OD-Agent Studio",
    user: { name: "Admin" },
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
    { key: "dashboard", label: "工作台", icon: "🏠", page: "dashboard" },
    { key: "ontology", label: "本体管理", icon: "📚", page: "ontology" },
    { key: "prompt", label: "提示词管理", icon: "💬", page: "prompt" },
    { key: "intent", label: "意图识别管理", icon: "🎯", page: "intent" },
    { key: "skill", label: "Skill 管理", icon: "⚡", page: "skill" },
    { key: "workflow", label: "工作流管理", icon: "🔄", page: "workflow" },
    { key: "connector", label: "连接器配置", icon: "🔌", page: "connector" },
    { key: "service-binding", label: "服务绑定", icon: "🔗", page: "service-binding" },
    { key: "agent-config", label: "Agent 构建配置", icon: "🤖", page: "agent-config" }
  ],

  pages: {
    "dashboard": {
      title: "OD-Agent Studio 工作台",
      subtitle: "基于本体驱动的 Agent 构建与运行治理平台",
      type: "dashboard",
    },
    "ontology": {
      title: "本体管理",
      subtitle: "维护系统底层的业务概念与边界",
      type: "list",
      entity: "ontology",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新建本体", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "本体名称", component: "input", placeholder: "如: DTP采购本体", op: "contains" },
        { field: "version", label: "版本号", component: "input", placeholder: "如: 0.1.2", op: "contains" }
      ],
      table: {
        columns: [
          { field: "id", label: "本体ID", primary: true },
          { field: "name", label: "本体名称" },
          { field: "version", label: "版本号" },
          { field: "desc", label: "描述" }
        ],
        rowActions: [
          { id: "detail", label: "查看 YAML", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "本体ID", component: "input", required: true },
        { field: "name", label: "本体名称", component: "input", required: true },
        { field: "version", label: "版本号", component: "input", required: true },
        { field: "desc", label: "描述", component: "input" },
        { field: "yaml", label: "YAML内容", component: "textarea" }
      ]
    },

    "prompt": {
      title: "提示词管理",
      subtitle: "管理用于大模型的 System Prompt 版本库",
      type: "list",
      entity: "prompt",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新建 Prompt", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "名称", component: "input", op: "contains" },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", op: "eq" },
        { field: "version", label: "版本号", component: "input", op: "contains" }
      ],
      table: {
        columns: [
          { field: "id", label: "Prompt ID", primary: true },
          { field: "name", label: "名称" },
          { field: "ontologyId", label: "关联本体" },
          { field: "version", label: "版本号" },
          { field: "desc", label: "描述" }
        ],
        rowActions: [
          { id: "detail", label: "查看", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "Prompt ID", component: "input", required: true },
        { field: "name", label: "名称", component: "input", required: true },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", required: true },
        { field: "version", label: "版本号", component: "input", required: true },
        { field: "desc", label: "描述", component: "input" },
        { field: "markdown", label: "Markdown内容", component: "markdown" }
      ]
    },

    "intent": {
      title: "意图识别管理",
      subtitle: "配置自然语言到具体本体意图的映射规则",
      type: "list",
      entity: "intent",
      primaryKey: "id",
      toolbar: [
        { id: "createfromonto", label: "同步本体Action", tone: "primary", action: "crud.create" },
        { id: "create", label: "新建意图", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "意图名称", component: "input", op: "contains" },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", op: "eq" }
      ],
      table: {
        columns: [
          { field: "id", label: "意图 ID", primary: true },
          { field: "name", label: "意图名称" },
          { field: "ontologyId", label: "关联本体" },
          { field: "desc", label: "描述" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "意图 ID", component: "input", required: true },
        { field: "name", label: "意图名称", component: "input", required: true },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", required: true },
        { field: "desc", label: "业务描述", component: "input" },
        { field: "utterances", label: "话术示例(每行一条)", component: "textarea", required: true }
      ]
    },

    "skill": {
      title: "Skill 管理",
      subtitle: "大模型执行具体动作的单元，从本体 Action 同步生成",
      type: "list",
      entity: "skill",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新建 Skill", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "Skill 标识", component: "input", op: "contains" },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", op: "eq" },
        { field: "enabled", label: "启用状态", component: "select", options: ["true", "false"], op: "eq" }
      ],
      table: {
        columns: [
          { field: "id", label: "Skill ID", primary: true },
          { field: "name", label: "标识" },
          { field: "ontologyId", label: "关联本体" },
          { field: "action", label: "关联 Action" },
          { field: "needsHitl", label: "HITL 确认", component: "status" },
          { field: "enabled", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "edit", label: "配置", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "Skill ID", component: "input", required: true },
        { field: "name", label: "标识", component: "input", required: true },
        { field: "displayName", label: "展示名称", component: "input", required: true },
        { field: "ontologyId", label: "关联本体", component: "select", optionsFrom: "ontology.id", required: true },
        { field: "action", label: "关联 Action ID", component: "input", required: true },
        { field: "priority", label: "优先级", component: "input", default: "50" },
        { field: "needsHitl", label: "需要 HITL 确认", component: "select", options: ["true", "false"], default: "false" },
        { field: "enabled", label: "启用状态", component: "select", options: ["true", "false"], default: "true" },
        { field: "markdown", label: "配置内容 (Markdown)", component: "markdown" }
      ]
    },

    "workflow": {
      title: "工作流管理",
      subtitle: "管理可编排的端到端业务流程，支持被 Agent 挂载调用",
      type: "list",
      entity: "workflow",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新建工作流", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "工作流名称", component: "input", op: "contains" },
        { field: "status", label: "状态", component: "select", options: ["draft", "published", "deprecated"], op: "eq" }
      ],
      table: {
        columns: [
          { field: "id", label: "工作流 ID", primary: true },
          { field: "name", label: "名称" },
          { field: "desc", label: "描述" },
          { field: "triggerType", label: "触发方式" },
          { field: "status", label: "状态", component: "status" }
        ],
        rowActions: [
          { id: "detail", label: "查看", action: "crud.detail" },
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "工作流 ID", component: "input", required: true, placeholder: "如: wf_pr_approval" },
        { field: "name", label: "工作流名称", component: "input", required: true },
        { field: "desc", label: "描述", component: "input" },
        { field: "triggerType", label: "触发方式", component: "select", options: ["manual", "scheduled", "event", "api"], required: true, default: "manual" },
        { field: "definition", label: "流程定义 (JSON)", component: "textarea" },
        { field: "status", label: "状态", component: "select", options: ["draft", "published", "deprecated"], default: "draft" }
      ]
    },

    "connector": {
      title: "连接器管理",
      subtitle: "维护可复用的物理连接，支持环境隔离",
      type: "list",
      entity: "connector",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新增连接器", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "连接器名称", component: "input", op: "contains" },
        { field: "env", label: "环境", component: "select", options: ["dev", "staging", "prod"], op: "eq" },
        { field: "type", label: "类型", component: "select", options: ["http", "gateway", "mcp", "local"], op: "eq" }
      ],
      table: {
        columns: [
          { field: "id", label: "ID", primary: true },
          { field: "name", label: "名称" },
          { field: "env", label: "环境" },
          { field: "type", label: "类型" },
          { field: "baseUrl", label: "Base URL" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "连接器ID", component: "input", required: true },
        { field: "name", label: "名称", component: "input", required: true },
        { field: "env", label: "环境", component: "select", options: ["dev", "staging", "prod"], required: true },
        { field: "type", label: "类型", component: "select", options: ["http", "gateway", "mcp", "local"], required: true },
        { field: "baseUrl", label: "Base URL", component: "input", required: true },
        { field: "timeout", label: "超时时间(ms)", component: "input", default: "5000" },
        { field: "headers", label: "Headers配置", component: "textarea" }
      ]
    },

    "service-binding": {
      title: "服务绑定",
      subtitle: "将逻辑 action 映射到物理 connector 和 endpoint",
      type: "list",
      entity: "serviceBinding",
      primaryKey: "id",
      toolbar: [
        { id: "create", label: "新增绑定", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "actionId", label: "Action ID", component: "input", op: "contains" },
        { field: "connectorId", label: "Connector", component: "select", optionsFrom: "connector.id", op: "eq" }
      ],
      table: {
        columns: [
          { field: "id", label: "绑定ID", primary: true },
          { field: "actionId", label: "Action ID" },
          { field: "tool", label: "工具名称" },
          { field: "impl", label: "实现方式" },
          { field: "connectorId", label: "关联连接器" },
          { field: "method", label: "请求方法" },
          { field: "endpoint", label: "接口路径" }
        ],
        rowActions: [
          { id: "edit", label: "编辑", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "id", label: "绑定ID", component: "input", required: true },
        { field: "actionId", label: "Action ID", component: "input", required: true },
        { field: "tool", label: "工具名称", component: "input", required: true },
        { field: "impl", label: "实现方式", component: "select", options: ["http", "local_tool", "mcp"], required: true },
        { field: "connectorId", label: "关联连接器", component: "select", optionsFrom: "connector.id", required: true },
        { field: "method", label: "HTTP方法", component: "select", options: ["GET", "POST", "PUT", "DELETE", "PATCH"], required: true },
        { field: "endpoint", label: "接口路径", component: "input", required: true }
      ]
    },

    "agent-config": {
      title: "Agent 构建配置",
      subtitle: "装配中心：将资源打包为一个可运行的 Agent 实体",
      type: "list",
      entity: "agentConfig",
      primaryKey: "name",
      toolbar: [
        { id: "create", label: "新建 Agent 配置", tone: "primary", action: "crud.create" },
        { id: "delete", label: "批量删除", tone: "danger", action: "crud.bulkDelete" }
      ],
      search: [
        { field: "name", label: "配置名称", component: "input", op: "contains" },
        { field: "model", label: "使用模型", component: "input", op: "contains" },
        { field: "promptId", label: "关联 Prompt", component: "select", optionsFrom: "prompt.id", op: "eq" }
      ],
      table: {
        columns: [
          { field: "name", label: "配置名称", primary: true },
          { field: "model", label: "模型" },
          { field: "maxIters", label: "最大迭代轮次" },
          { field: "promptId", label: "绑定的 Prompt" },
          { field: "enabledSkills", label: "挂载的 Skill" },
          { field: "workflowIds", label: "挂载的工作流" },
          { field: "useIntents", label: "启用意图", component: "status" }
        ],
        rowActions: [
          { id: "edit", label: "配置", tone: "primary", action: "crud.edit" },
          { id: "remove", label: "删除", tone: "danger", action: "crud.remove" }
        ]
      },
      form: [
        { field: "name", label: "配置名称", component: "input", required: true },
        { field: "model", label: "模型 (如: deepseek-v4-pro)", component: "input", required: true },
        { field: "maxIters", label: "最大迭代轮次", component: "input", default: "10" },
        { field: "promptId", label: "关联 Prompt", component: "select", optionsFrom: "prompt.id", required: true },
        { field: "useIntents", label: "启用已保存意图识别", component: "select", options: ["true", "false"], default: "true" },
        { field: "enabledSkills", label: "挂载的 Skill", component: "multiSelect", optionsFrom: "skill.id", hint: "支持多选，选中项以逗号分隔存储" },
        { field: "workflowIds", label: "挂载的工作流", component: "multiSelect", optionsFrom: "workflow.id", hint: "支持多选，选中项以逗号分隔存储" }
      ]
    }
  }
};