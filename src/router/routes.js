import { Employees } from "./routes.employee";
import { Others } from "./routes.others";
import { payroll } from "./routes.payroll";
import { reports } from "./routes.reports";

const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "route-dashboard",
        component: () => import("pages/IndexPage.vue"),
      },
      {
        path: "/login/:empid",
        name: "route-login-index",

        meta: {
          show: false,
          title: "Welcome",
        },
        component: () => import("pages/EntryPage.vue"),
      },
    ],
  },
  {
    path: "/page",
    name: "payroll-route",
    component: () => import("layouts/MainLayout.vue"),

    meta: {
      requiresAuth: true,
    },
    children: [
      {
        path: "/home",
        name: "payroll-home-index",

        meta: {
          requiresAuth: true,
          groupName: "Dashboard",
          show: true,
          linkLabel: "Home",
          icon: "home",
          title: "Home",
          MenuCode: "100100",
        },
        component: () => import("pages/IndexPage.vue"),
      },
      ...(Employees.employees_routes ?? []),
      ...(payroll.payroll_routes ?? []),
      ...(reports.reports_routes ?? []),
      ...(Others.other_routes ?? []),
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
