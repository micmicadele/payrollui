import { useRouter } from "vue-router";

export const redirect = () => {
  const router = useRouter();

  const dashboard_page = () => {
    return router.push({ name: "payroll-route-employee-status-dashboard" });
  };

  return { dashboard_page };
};
