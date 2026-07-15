import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "wtax";

export const useWTAXStore = defineStore(storeName, () => {
  const print = async (formData) => {
    const response = await api.get(
      `/reports/withholding-tax/print/${formData.pmonth}/${formData.pyear}/${formData.type}/${formData.mode}/${formData.reporttype}`
    );

    return response;
  };

  return { print };
});
