import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "custom-deductions";

export const useCustomDeductionsStore = defineStore(storeName, () => {
  const saveDeduction = async (formData) => {
    const response = await api.post("/payroll/custom-deductions", formData);

    return response;
  };

  const getDeductionsProfiled = async (pmonth, pyear) => {
    const response = await api.get(
      `/payroll/custom-deductions/get/${pmonth}/${pyear}`
    );

    const { data } = response;

    if (data.length > 0) {
      const result = data.map((dt, index) => ({
        ...dt,
      }));

      return result;
    }

    return [];
  };

  const getDeductionDetails = async (id) => {
    const response = await api.get(`/payroll/custom-deductions/${id}`);

    return response;
  };

  const actionForDeduction = async (id, type) => {
    let response = "";

    if (type == "delete") {
      response = await api.delete(`/payroll/custom-deductions/${id}`);
    } else {
      response = await api.patch(
        `/payroll/custom-deductions/stop-deductions/${id}`
      );
    }

    return response;
  };

  return {
    saveDeduction,
    actionForDeduction,
    getDeductionsProfiled,
    getDeductionDetails,
  };
});
