import { api } from "src/boot/axios";
import { defineStore } from "pinia";

const storeName = "predv";

export const usePreDVStore = defineStore(storeName, () => {
  const preDVExtraction = async (formData) => {
    const response = await api.post("/pre-dv/extraction", formData);
    const { data } = response;
    return data;
  };

  const printAllPreDV = async (formData) => {
    const response = await api.post("/print-all", formData);
    const { data } = response;
    console.log(data);
    return data;
  };

  const printIndividualDV = async (formData) => {
    const response = await api.get(
      `/pre-dv/print-per-dv/${formData.pay_month}/${formData.pay_year}/${formData.brcode}/${formData.payco}/${formData.division}/${formData.level1}/${formData.level2}/${formData.payfreq}/${formData.UserID}`
    );

    const { responseURL } = response?.request;

    if (responseURL) {
      if (responseURL) {
        window.open(
          responseURL,
          "individual-pre-dv",
          "status=1,toolbar=1,menubar=1"
        );
      }
    }
  };

  return { preDVExtraction, printAllPreDV, printIndividualDV };
});
