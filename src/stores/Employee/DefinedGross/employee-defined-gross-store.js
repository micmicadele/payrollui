import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "employee-defined-gross";

export const useGrossEncodingStore = defineStore(storeName, () => {
  const getDashboard = async () => {
    const response = await api.get(`/employee/defined-gross`);

    const { data } = response;

    if (data.length > 0) {
      const result = data.map((data, index) => ({
        no: ++index,
        ...data,
      }));

      return result;
    }

    return [];
  };

  const getData = async (uniqueid) => {
    const response = await api.get(`/employee/defined-gross/${uniqueid}`);

    const { data } = response;

    return data;
  };

  const saveData = async (formData) => {
    const response = await api.post(`/employee/defined-gross/save`, formData);

    return response;
  };

  const changeStatus = async (formData) => {
    const response = await api.post(
      `/employee/defined-gross/change-status`,
      formData
    );

    return response;
  };

  return { getData, getDashboard, saveData, changeStatus };
});
