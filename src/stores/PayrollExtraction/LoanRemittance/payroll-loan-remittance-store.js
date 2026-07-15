import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "payroll-remittance-loans";

export const usePayrollRemittanceStore = defineStore(storeName, () => {
  const printLoanRemittances = async (formData) => {
    const response = await api.get(
      `/reports/loan-remittances/print-loan-remittances/${formData.loanid}/${formData.pmonth}/${formData.pyear}/${formData.UserID}`
    );

    return response;
  };

  const generateLoanRemittanceExcel = async (formData) => {
    const response = await api.post(
      `/reports/loan-remittances/generate-excel-loan-remittances`,
      formData
    );

    return response;
  };

  const generateLoanRemittanceExcelForJV = async (formData) => {
    const response = await api.post(
      `/reports/loan-remittances/generate-excel-loan-remittance-for-jv`,
      formData
    );

    const { data } = response;

    if (data?.length > 0) {
      let result = data.map((dt, index) => ({
        ...dt,
      }));

      return result;
    }

    return [];
  };

  return {
    generateLoanRemittanceExcel,
    printLoanRemittances,
    generateLoanRemittanceExcelForJV,
  };
});
