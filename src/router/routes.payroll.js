export const payroll = {
  payroll_routes: [
    //extraction
    {
      path: "payroll-extraction",
      name: "payroll-route-index-payroll-extraction-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        linkLabel: "Payroll Extraction",
        icon: "calculate",
        title: "Payroll Extraction",
        MenuCode: "002001",
      },
      component: () =>
        import("src/pages/PayrollExtraction/Extraction/ExtractPage.vue"),
    },
    //pre dv
    {
      path: "payroll-pre-dv",
      name: "payroll-route-index-pre-dv-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        linkLabel: "Pre DV Extraction",
        icon: "calculate",
        title: "Pre DV",
        MenuCode: "002002",
      },
      component: () => import("pages/pre-dv/ExtractionPage.vue"),
    },
    //payreg
    {
      path: "payroll-register",
      name: "payroll-route-index-payroll-register-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        icon: "calculate",
        linkLabel: "Payroll Register",
        title: "Payroll Register ",
        MenuCode: "002003",
      },
      component: () =>
        import("src/pages/PayrollExtraction/Register/ExtractionPage.vue"),
    },
    //advances
    {
      path: "payroll-advances-report",
      name: "payroll-route-index-payroll-advances-report-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        icon: "calculate",
        linkLabel: "Payroll Advances",
        title: "Payroll Advances Report",
        MenuCode: "002004",
      },
      component: () =>
        import("src/pages/PayrollExtraction/AdvancesReport/ExtractionPage.vue"),
    },
    //remittance and deductions
    {
      path: "payroll-remittance-report",
      name: "payroll-route-index-payroll-remittance-report-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        icon: "calculate",
        linkLabel: "Payroll Remittance",
        title: "Payroll Remittance Report",
        MenuCode: "002005",
      },
      component: () =>
        import(
          "src/pages/PayrollExtraction/RemittanceReport/ExtractionPage.vue"
        ),
    },
    //pre dv
    {
      path: "payroll-jv",
      name: "payroll-route-index-jv-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        linkLabel: "JV Remittances",
        icon: "calculate",
        title: "JV Remittances Extraction",
        MenuCode: "002006",
      },
      component: () => import("pages/JV/ExtractionPage.vue"),
    },
    //custom deductions
    {
      path: "payroll-deductions",
      name: "payroll-route-index-custom-deductions-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        linkLabel: "Custom Payroll",
        icon: "calculate",
        title: "Custom Payroll",
        MenuCode: "002007",
      },
      component: () =>
        import(
          "pages/PayrollExtraction/CustomDeductions/CustomDeductionsPage.vue"
        ),
    },
    {
      path: "payroll-deductions-add",
      name: "payroll-route-index-custom-deductions-add",
      meta: {
        requiresAuth: false,
        role: "payroll",
        show: false,
        title: "Add Custom Payroll",
      },
      component: () =>
        import(
          "pages/PayrollExtraction/CustomDeductions/CustomDeductionsAdd.vue"
        ),
    },
    {
      path: "payroll-deductions-edit/:id",
      name: "payroll-route-index-custom-deductions-edit",
      meta: {
        requiresAuth: false,
        role: "payroll",
        show: false,
        title: "Edit Custom Payroll",
      },
      component: () =>
        import(
          "pages/PayrollExtraction/CustomDeductions/CustomDeductionsEdit.vue"
        ),
    },
    //remittance of loans
    {
      path: "payroll-loan-remittance-report",
      name: "payroll-route-index-payroll-loan-remittance-report-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        icon: "calculate",
        linkLabel: "Payroll Loan Remittances",
        title: "Payroll Loan Remittance Report",
        MenuCode: "002008",
      },
      component: () =>
        import(
          "src/pages/PayrollExtraction/LoanRemittances/ExtractionPage.vue"
        ),
    },
    //custom addition
    {
      path: "payroll-additional",
      name: "payroll-route-index-custom-additional-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Extraction",
        show: true,
        linkLabel: "Custom Additional Payroll",
        icon: "calculate",
        title: "Custom Additional Payroll",
        MenuCode: "002009",
      },
      component: () =>
        import(
          "pages/PayrollExtraction/CustomAddPayroll/CustomPayrollPage.vue"
        ),
    },
    {
      path: "payroll-additional-add",
      name: "payroll-route-index-custom-additional-add",
      meta: {
        requiresAuth: false,
        role: "payroll",
        show: false,
        title: "Add Custom Additional Payroll",
      },
      component: () =>
        import("pages/PayrollExtraction/CustomAddPayroll/CustomPayrollAdd.vue"),
    },
    {
      path: "payroll-additional-edit/:id",
      name: "payroll-route-index-custom-additional-edit",
      meta: {
        requiresAuth: false,
        role: "payroll",
        show: false,
        title: "Edit Custom Additional Payroll",
      },
      component: () =>
        import(
          "pages/PayrollExtraction/CustomAddPayroll/CustomPayrollEdit.vue"
        ),
    },
  ],
};
