import { useRouter } from "vue-router";

export const redirect = () => {
  const router = useRouter();

  const dashboard_page = () => {
    return router.push({
      name: "payroll-route-employee-not-in-payroll-dashboard",
    });
  };

  const add_page = () => {
    return router.push({
      name: "payroll-route-employee-not-in-payroll-add",
    });
  };

  return { dashboard_page, add_page };
};
