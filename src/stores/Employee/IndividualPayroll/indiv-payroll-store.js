import { api } from "src/boot/axios";
import { defineStore } from "pinia";

const storeName = "individual-payroll";

export const useIndivPayrollStore = defineStore(storeName, () => {
  const saveDetails = async (formData) => {
    const response = await api.post(
      `/employees/individual-payroll/save`,
      formData
    );

    return response;
  };

  const fetchDetails = async (month, year) => {
    const response = await api.get(
      `/employees/individual-payroll/${month}/${year}`
    );

    const { data } = response;

    return data;
  };
  return { fetchDetails, saveDetails };
});
