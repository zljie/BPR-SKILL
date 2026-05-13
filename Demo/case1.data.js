window.BPR_DATA = {
  "object-types": [
    {
      object_type_code: "employee",
      object_type_name: "员工",
      object_type_description: "公司在职及离职员工档案",
      object_type_source: "hr_db.employee",
      object_type_primary_key: "emp_id",
      object_type_status: "draft"
    },
    {
      object_type_code: "department",
      object_type_name: "部门",
      object_type_description: "公司组织部门",
      object_type_source: "hr_db.department",
      object_type_primary_key: "dept_code",
      object_type_status: "draft"
    }
  ],
  "properties": [
    {
      properties_code: "emp_id",
      properties_name: "员工编号",
      properties_object_type_code: "employee",
      properties_type: "string",
      properties_is_primary_key: "true",
      properties_is_nullable: "false",
      properties_status: "draft"
    },
    {
      properties_code: "name",
      properties_name: "姓名",
      properties_object_type_code: "employee",
      properties_type: "string",
      properties_is_primary_key: "false",
      properties_is_nullable: "false",
      properties_status: "draft"
    },
    {
      properties_code: "id_card_no",
      properties_name: "身份证号",
      properties_object_type_code: "employee",
      properties_type: "string",
      properties_is_primary_key: "false",
      properties_is_nullable: "false",
      properties_status: "draft"
    },
    {
      properties_code: "department_code",
      properties_name: "部门编号",
      properties_object_type_code: "employee",
      properties_type: "string",
      properties_is_primary_key: "false",
      properties_is_nullable: "true",
      properties_status: "draft"
    },
    {
      properties_code: "dept_code",
      properties_name: "部门编号",
      properties_object_type_code: "department",
      properties_type: "string",
      properties_is_primary_key: "true",
      properties_is_nullable: "false",
      properties_status: "draft"
    },
    {
      properties_code: "dept_name",
      properties_name: "部门名称",
      properties_object_type_code: "department",
      properties_type: "string",
      properties_is_primary_key: "false",
      properties_is_nullable: "false",
      properties_status: "draft"
    }
  ],
  "shared-properties": [],
  "link-types": [
    {
      link_types_code: "employee_belongs_to_department",
      link_types_name: "员工所属部门",
      link_types_from: "employee",
      link_types_to: "department",
      link_types_cardinality: "N:1",
      link_types_status: "draft"
    },
    {
      link_types_code: "department_managed_by_employee",
      link_types_name: "部门主管",
      link_types_from: "department",
      link_types_to: "employee",
      link_types_cardinality: "1:1",
      link_types_status: "draft"
    }
  ],
  "action-types": [
    {
      action_type_code: "create_employee",
      action_type_name: "创建员工",
      action_type_kind: "command",
      action_type_operation: "create",
      action_type_status: "draft"
    },
    {
      action_type_code: "list_employees",
      action_type_name: "员工列表",
      action_type_kind: "query",
      action_type_operation: "list",
      action_type_status: "draft"
    },
    {
      action_type_code: "transfer_employee_department",
      action_type_name: "员工调岗",
      action_type_kind: "command",
      action_type_operation: "update",
      action_type_status: "draft"
    }
  ]
};