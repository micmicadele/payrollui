import { useRouter } from "vue-router";

export const redirect = () => {
  const router = useRouter();

  const dashboard_page = () => {
    return router.push({
      name: "payroll-route-index-advances-ledger-dashboard",
    });
  };

  const payment_page = (id) => {
    return router.push({
      name: "payroll-route-index-advances-ledger-payments",
      params: { id: id },
    });
  };
  return { dashboard_page, payment_page };
};
