window.BPR_DATA = {
  "ontology": [
    {
      id: "dtp_procurement",
      name: "DTP采购本体",
      version: "0.1.2",
      desc: "涵盖采购申请、审批、订单到收货的完整业务域",
      yaml: "domain: Procurement\nversion: 0.1.2\nactions:\n  - id: create_pr\n    name: 创建采购申请\n"
    },
    {
      id: "hr_employee",
      name: "HR员工本体",
      version: "1.0.0",
      desc: "涵盖员工入职、离职、调岗、考勤等业务",
      yaml: "domain: HR\nversion: 1.0.0\nactions:\n  - id: onboard_employee\n    name: 员工入职\n"
    }
  ],
  "prompt": [
    {
      id: "prompt_v1_dtp",
      name: "v1-采购标准版",
      ontologyId: "dtp_procurement",
      version: "1.0.0",
      desc: "基础的采购业务大模型系统提示词",
      markdown: "---\ntitle: v1-采购标准版\n---\n```text\nYou are an AI assistant for procurement...\n```"
    },
    {
      id: "prompt_v2_dtp_hitl",
      name: "v2-采购严谨版",
      ontologyId: "dtp_procurement",
      version: "2.0.0",
      desc: "增加严格的 HITL 人工拦截说明",
      markdown: "---\ntitle: v2-采购严谨版\n---\n```text\nYou MUST ask user before ANY write action...\n```"
    }
  ],
  "intent": [
    {
      id: "intent_create_pr",
      name: "发起采购",
      ontologyId: "dtp_procurement",
      desc: "用户希望发起一笔新的采购申请",
      utterances: "帮我买两台MacBook Pro\n我想申请采购办公用品\n提一个采购单"
    },
    {
      id: "intent_query_budget",
      name: "查询预算",
      ontologyId: "dtp_procurement",
      desc: "查询当前部门或项目的可用预算",
      utterances: "我们部门还有多少预算\n查一下Q3的IT预算\n这个项目还能花多少钱"
    }
  ],
  "skill": [
    {
      id: "skill_create_pr",
      name: "create_pr_skill",
      displayName: "创建采购申请技能",
      ontologyId: "dtp_procurement",
      action: "create_pr",
      priority: 50,
      needsHitl: "true",
      enabled: "true",
      markdown: "### AI\ndescription: create PR\n### Service\nroute: /api/pr\n### Governance\nhitl: true"
    },
    {
      id: "skill_query_budget",
      name: "query_budget_skill",
      displayName: "查询预算技能",
      ontologyId: "dtp_procurement",
      action: "query_budget",
      priority: 10,
      needsHitl: "false",
      enabled: "true",
      markdown: "### AI\ndescription: query budget\n### Service\nroute: /api/budget\n### Governance\nhitl: false"
    }
  ],
  "connector": [
    {
      id: "conn_erp_prod",
      name: "ERP生产环境",
      env: "prod",
      type: "http",
      baseUrl: "https://erp.internal.company.com",
      timeout: 5000,
      headers: "Authorization: Bearer ${ERP_TOKEN}"
    },
    {
      id: "conn_erp_dev",
      name: "ERP测试环境",
      env: "dev",
      type: "http",
      baseUrl: "http://10.0.1.22:8080",
      timeout: 3000,
      headers: "Authorization: Basic admin:123"
    }
  ],
  "serviceBinding": [
    {
      id: "bind_create_pr_prod",
      actionId: "create_pr",
      tool: "pr_creator",
      impl: "http",
      connectorId: "conn_erp_prod",
      method: "POST",
      endpoint: "/v1/procurement/pr"
    },
    {
      id: "bind_query_budget_prod",
      actionId: "query_budget",
      tool: "budget_reader",
      impl: "http",
      connectorId: "conn_erp_prod",
      method: "GET",
      endpoint: "/v1/finance/budget"
    }
  ],
  "agentConfig": [
    {
      name: "采购助手-V1",
      model: "deepseek-v4-pro",
      maxIters: 10,
      promptId: "prompt_v1_dtp",
      useIntents: "true",
      enabledSkills: "skill_create_pr,skill_query_budget",
      workflowIds: ""
    },
    {
      name: "严谨版采购助手",
      model: "claude-3.5-sonnet",
      maxIters: 15,
      promptId: "prompt_v2_dtp_hitl",
      useIntents: "true",
      enabledSkills: "skill_create_pr",
      workflowIds: "wf_pr_approval"
    }
  ],
  "workflow": [
    {
      id: "wf_pr_approval",
      name: "采购审批流程",
      desc: "采购申请 → 部门审批 → 采购执行 → 收货确认",
      triggerType: "manual",
      definition: '{"steps":[{"id":"step1","name":"提交申请"},{"id":"step2","name":"部门审批"},{"id":"step3","name":"采购执行"}]}',
      status: "published"
    },
    {
      id: "wf_employee_onboard",
      name: "员工入职流程",
      desc: "HR 创建账号 → IT 分配设备 → 直属主管迎新",
      triggerType: "event",
      definition: '{"steps":[{"id":"step1","name":"创建账号"},{"id":"step2","name":"分配设备"},{"id":"step3","name":"主管迎新"}]}',
      status: "draft"
    },
    {
      id: "wf_budget_query",
      name: "预算查询流程",
      desc: "接收查询请求 → 调用 ERP 接口 → 返回结果",
      triggerType: "api",
      definition: '{"steps":[{"id":"step1","name":"查询预算"}]}',
      status: "published"
    }
  ]
};