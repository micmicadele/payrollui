import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "loan";

export const useLoanLedgerStore = defineStore(storeName, () => {
  const getLoans = async (empid) => {
    const response = await api.get(`/reports/loans/get-loans/${empid}`);

    const { data } = response;

    if (data.length > 0) {
      const result = data.map((dt, index) => ({
        no: index + 1,
        ...dt,
      }));

      return result;
    }

    return [];
  };

  const print = async (formData) => {
    const response = await api.get(
      `/reports/loans/print-loans/${formData.id}/${formData.empid}/${formData.UserID}`
    );
    return response;
  };

  const getLoanDetails = async (loanid) => {
    const response = await api.get(
      `/reports/loans/fetch-loan-details/${loanid}`
    );

    return response;
  };

  const saveLoanPayments = async (formData, loanid) => {
    const response = await api.patch(
      `/reports/loans/pay-loan/${loanid}`,
      formData
    );

    return response;
  };
  return { getLoans, print, getLoanDetails, saveLoanPayments };
});
