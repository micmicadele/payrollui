import { api } from "src/boot/axios";
import { defineStore } from "pinia";

const storeName = "not-in-payroll";

export const useNotInPayrollStore = defineStore(storeName, () => {
  const saveDetails = async (formData) => {
    const response = await api.post(`/employees/not-in-payroll/save`, formData);

    return response;
  };

  const fetchDetails = async (month, year) => {
    const response = await api.get(
      `/employees/not-in-payroll/${month}/${year}`
    );

    const { data } = response;

    return data;
  };
  return { fetchDetails, saveDetails };
});
