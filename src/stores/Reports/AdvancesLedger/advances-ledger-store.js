import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "advances";

export const useAdvancesLedgerStore = defineStore(storeName, () => {
  const getAdvances = async (empid) => {
    const response = await api.get(`/reports/advances/get-advances/${empid}`);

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
      `/reports/advances/print-advances/${formData.id}/${formData.empid}/${formData.UserID}`
    );
    return response;
  };

  const getAdvancesDetails = async (advid) => {
    const response = await api.get(
      `/reports/advances/fetch-advances-details/${advid}`
    );

    return response;
  };

  const saveAdvancesPayments = async (formData, advid) => {
    const response = await api.patch(
      `/reports/advances/pay-advances/${advid}`,
      formData
    );

    return response;
  };

  return { getAdvances, print, getAdvancesDetails, saveAdvancesPayments };
});
