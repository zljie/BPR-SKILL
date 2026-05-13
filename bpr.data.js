window.BPR_DATA = {
  books: [
    { id: 1, title: "活着", author: "余华", isbn: "9787506365437", category: "文学", status: "在馆", location: "A-1-01" },
    { id: 2, title: "三体", author: "刘慈欣", isbn: "9787536692930", category: "文学", status: "借出", location: "A-1-08" },
    { id: 3, title: "领域驱动设计", author: "Eric Evans", isbn: "9787111214874", category: "技术", status: "在馆", location: "T-2-03" },
    { id: 4, title: "金字塔原理", author: "Barbara Minto", isbn: "9787508619941", category: "管理", status: "在馆", location: "M-1-12" },
    { id: 5, title: "人类简史", author: "Yuval Noah Harari", isbn: "9787508660752", category: "历史", status: "借出", location: "H-3-09" },
  ],
  members: [
    { id: 1, memberNo: "U0001", name: "张三", phone: "13800000001", status: "启用" },
    { id: 2, memberNo: "U0002", name: "李四", phone: "13800000002", status: "启用" },
    { id: 3, memberNo: "U0003", name: "王五", phone: "13800000003", status: "禁用" },
  ],
  loans: [
    { id: 1, bookTitle: "三体", memberName: "张三", borrowDate: "2026-05-01", dueDate: "2026-05-21", returnDate: "", status: "借阅中" },
    { id: 2, bookTitle: "人类简史", memberName: "李四", borrowDate: "2026-04-10", dueDate: "2026-04-30", returnDate: "2026-04-28", status: "已归还" },
  ],
};
