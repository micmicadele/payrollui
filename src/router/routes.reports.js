export const reports = {
  reports_routes: [
    //advances
    {
      path: "payroll-advances-ledger",
      name: "payroll-route-index-advances-ledger-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Reports",
        show: true,
        icon: "inventory_2",
        linkLabel: "Advances Ledger",
        title: "Advances Ledger",
        MenuCode: "003001",
      },
      component: () =>
        import("src/pages/Reports/AdvancesLedger/LedgerPage.vue"),
    },
    {
      path: "payroll-advances-ledger/:id",
      name: "payroll-route-index-advances-ledger-payments",
      meta: {
        requiresAuth: false,
        role: "payroll",
        title: "Advances Payment Entry",
      },
      component: () =>
        import("src/pages/Reports/AdvancesLedger/AdvancesPaymentEntry.vue"),
    },
    //Loan
    {
      path: "payroll-loan-ledger",
      name: "payroll-route-index-loan-ledger-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Reports",
        show: true,
        icon: "inventory_2",
        linkLabel: "Loan Ledger",
        title: "Loan Ledger",
        MenuCode: "003002",
      },
      component: () => import("src/pages/Reports/LoanLedger/LedgerPage.vue"),
    },
    {
      path: "payroll-loan-ledger/:id",
      name: "payroll-route-index-loan-ledger-payments",
      meta: {
        requiresAuth: false,
        role: "payroll",
        title: "Loan Payment Entry",
      },
      component: () =>
        import("src/pages/Reports/LoanLedger/LoanPaymentEntry.vue"),
    },

    //Payslip
    {
      path: "payroll-payslip-page",
      name: "payroll-route-index-payslip-page-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Reports",
        show: true,
        icon: "inventory_2",
        linkLabel: "Payslip",
        title: "Payslip",
        MenuCode: "003003",
      },
      component: () => import("src/pages/Reports/Payslip/PayslipPage.vue"),
    },

    //finalized logs
    {
      path: "payroll-finalized-dtr",
      name: "payroll-route-index-finalized-dtr-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Reports",
        show: true,
        icon: "inventory_2",
        linkLabel: "Finalized DTR",
        title: "Finalized Daily Time Record",
        MenuCode: "003004",
      },
      component: () => import("src/pages/Reports/TimeLogs/FinalizedDTR.vue"),
    },

    // wtax
    {
      path: "payroll-wtax-page",
      name: "payroll-route-index-wtax-page-dashboard",
      meta: {
        requiresAuth: false,
        role: "payroll",
        groupName: "Reports",
        show: true,
        icon: "inventory_2",
        linkLabel: "Withholding Tax",
        title: "Withholding Tax",
        MenuCode: "003005",
      },
      component: () => import("src/pages/Reports/WithholdingTax/WtaxPage.vue"),
    },
  ],
};
