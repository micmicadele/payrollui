import { useRouter } from "vue-router";

export const redirect = () => {
  const router = useRouter();

  const dashboard_page = () => {
    return router.push({ name: "payroll-route-attendance-dashboard" });
  };

  const extract_page = () => {
    return router.push({ name: "payroll-route-attendance-extract" });
  };

  return { dashboard_page, extract_page };
};
