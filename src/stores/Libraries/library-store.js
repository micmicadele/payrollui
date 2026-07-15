import { defineStore } from "pinia";
import { api } from "src/boot/axios";

const storeName = "libraries";

export const useLibrariesStore = defineStore(storeName, () => {
  const getBranches = async () => {
    const response = await api.get("/libraries/branches");

    return response;
  };

  const getActiveEmployees = async () => {
    const response = await api.get("/libraries/active-employees");
    const { data } = response;
    return data;
  };

  const getAllEmployees = async () => {
    const response = await api.get("/libraries/all-employees");
    const { data } = response;
    return data;
  };

  const getDVGroupings = async () => {
    const response = await api.get("/libraries/dv-groupings");
    return response;
  };

  const getCutoffs = async () => {
    const response = await api.get("/libraries/processed-attendance-cutoffs");
    return response;
  };

  const getLoanTypes = async () => {
    const response = await api.get("/libraries/loan-types");
    const { data } = response;

    if (data?.length > 0) {
      const result = data.map((dt, index) => ({
        value: dt.LTypeID,
        label: dt.LoanType,
      }));

      return result;
    }

    return [];
  };

  const getAllBranches = async () => {
    const response = await api.get("/libraries/branches");
    const { data } = response;

    if (data?.length > 0) {
      const result = data.map((dt, index) => ({
        ...data,
        value: dt.brcode,
        label: dt.brloc,
      }));

      return result;
    }

    return [];
  };

  return {
    getBranches,
    getActiveEmployees,
    getDVGroupings,
    getCutoffs,
    getAllEmployees,
    getLoanTypes,
    getAllBranches,
  };
});
