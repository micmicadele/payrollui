export const Employees = {
  employees_routes: [
    //attendance
    {
      path: "attendance-dashboard",
      name: "payroll-route-attendance-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Employee",
        show: true,
        linkLabel: "Attendance",
        icon: "groups",
        title: "Summary of Attendance",
        MenuCode: "001001",
      },
      component: () =>
        import("pages/Employee/SummaryOfAttendance/AttendancePage.vue"),
    },
    {
      path: "employee-status",
      name: "payroll-route-employee-status-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Employee",
        show: true,
        linkLabel: "Status",
        icon: "groups",
        title: "Employee Status Monitoring",
        MenuCode: "001002",
      },
      component: () =>
        import("pages/Employee/EmployeeStatus/EmpStatusPage.vue"),
    },
    {
      path: "employee-salary-entry",
      name: "payroll-route-employee-salary-entry-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Employee",
        show: true,
        linkLabel: "Salary Entry",
        icon: "groups",
        title: "Salary Entry",
        MenuCode: "001003",
      },
      component: () =>
        import("src/pages/Employee/SalaryEntry/SalaryEntryPage.vue"),
    },
    {
      path: "employee-salary-entry-edit/:id",
      name: "payroll-route-employee-salary-entry-edit",
      meta: {
        requiresAuth: false,
        role: "payroll",
        title: "Salary Entry",
      },
      component: () =>
        import("src/pages/Employee/SalaryEntry/SalaryEntryEdit.vue"),
    },

    //Not In payroll
    {
      path: "employee-not-in-payroll",
      name: "payroll-route-employee-not-in-payroll-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Employee",
        show: true,
        linkLabel: "Not In Payroll",
        icon: "groups",
        title: "Not In Payroll",
        MenuCode: "001004",
      },
      component: () =>
        import("src/pages/Employee/NotInPayroll/NotInPayrollPage.vue"),
    },
    {
      path: "employee-not-in-payroll-add",
      name: "payroll-route-employee-not-in-payroll-add",
      meta: {
        requiresAuth: false,
        role: "payroll",
        show: false,
        title: "Entry of Not In Payroll",
      },
      component: () =>
        import("pages/Employee/NotInPayroll/NotInPayrollAdd.vue"),
    },
    //gross definition
    {
      path: "employee-defined-gross",
      name: "payroll-route-employee-defined-gross-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Employee",
        show: true,
        linkLabel: "Gross Encoding",
        icon: "groups",
        title: "Gross Encoding",
        MenuCode: "001005",
      },
      component: () =>
        import("src/pages/Employee/DefinedGross/GrossEntryPage.vue"),
    },
    {
      path: "employee-defined-gross-add",
      name: "payroll-route-employee-defined-gross-add",
      meta: {
        requiresAuth: false,
        role: "payroll",
        title: "Gross Encoding",
      },
      component: () =>
        import("src/pages/Employee/DefinedGross/GrossEntryAdd.vue"),
    },
    {
      path: "employee-defined-gross-edit/:id",
      name: "payroll-route-employee-defined-gross-edit",
      meta: {
        requiresAuth: false,
        role: "payroll",
        title: "Gross Encoding",
      },
      component: () =>
        import("src/pages/Employee/DefinedGross/GrossEntryEdit.vue"),
    },
  ],
};
