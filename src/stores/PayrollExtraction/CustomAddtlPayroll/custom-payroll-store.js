import { defineStore } from "pinia";
import { SessionStorage } from "quasar";
import { api } from "src/boot/axios";

const storeName = "AddtlPayroll";

export const useAddtlPayrollStore = defineStore(storeName, () => {
  const baseURL = "payroll/additional-payroll";
  const emp_id = SessionStorage.getItem("auth-store");

  const fetchData = async (formData, type) => {
    let route = "";

    if (type == "") {
      return;
    }

    formData.UserID = emp_id;

    switch (type) {
      case "dashboard":
        route = "dashboard";
        break;
      case "fetch":
        route = "show";
        break;
    }

    const response = await api.post(`${baseURL}/${route}`, formData);

    return response;
  };
  //
  const submitForm = async (formData, type) => {
    let route = "";

    if (type == "") {
      return;
    }

    formData.UserID = emp_id;

    switch (type) {
      case "save":
        route = "save";
        break;
      case "cancel":
        route = "cancel";
        break;
    }

    const response = await api.post(`${baseURL}/${route}`, formData);

    return response;
  };

  return { fetchData, submitForm };
});
