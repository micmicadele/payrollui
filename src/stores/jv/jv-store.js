import { api } from "src/boot/axios";
import { defineStore } from "pinia";

const storeName = "jv";

export const useJVStore = defineStore(storeName, () => {
  const printJV = async (formData) => {
    const response = await api.get(
      `/jv-remittance/extraction/${formData.pay_year}/${formData.pay_month}/${formData.type}/${formData.UserID}`
    );

    return response;
  };

  return { printJV };
});
