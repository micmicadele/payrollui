import { useRouter } from "vue-router";

export const redirect = () => {
  const router = useRouter();

  const dashboard_page = () => {
    return router.push({
      name: "payroll-route-index-custom-additional-dashboard",
    });
  };

  const add_page = () => {
    return router.push({
      name: "payroll-route-index-custom-additional-add",
    });
  };

  const edit_page = (id) => {
    return router.push({
      name: "payroll-route-index-custom-additional-edit",
      params: { id: id },
    });
  };
  return { dashboard_page, edit_page, add_page };
};
