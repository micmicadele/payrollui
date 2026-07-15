import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "payroll-extraction";

export const usePayrollExtractionStore = defineStore(storeName, () => {
  const extractPayroll = async (formData) => {
    const response = await api.post("/payroll/extract", formData);

    return response;
  };

  const payrollPosting = async (formData) => {
    const response = await api.post("/payroll/posting", formData);

    return response;
  };

  const checkDtr = async (formData) => {
    const response = await api.post("/payroll/check-incomplete-dtr", formData);

    return response;
  };
  return {
    extractPayroll,
    payrollPosting,
    checkDtr,
  };
});
