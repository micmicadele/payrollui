export const Others = {
  other_routes: [
    {
      path: "/uac/menu-creator",
      name: "payroll-route-menu-creator-dashboard",
      meta: {
        requiresAuth: true,
        groupName: "Others",
        show: true,
        linkLabel: "UAC",
        icon: "admin_panel_settings",
        title: "Menu Creator",
        MenuCode: "000000",
      },
      component: () => import("pages/UAC/MenuCreator/MenuCreatorPage.vue"),
    },
  ],
};
