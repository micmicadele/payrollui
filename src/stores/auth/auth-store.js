import { defineStore } from "pinia";
import { api } from "src/boot/axios";
import { SessionStorage } from "quasar";
import { ref } from "vue";

const storeName = "auth-store";
export const useAuthStore = defineStore(storeName, () => {
  // STATES
  const currentUser = ref(null);

  const login = async (empid) => {
    const response = await api.get(`/init/get-uac/${empid}`);
    if (response.data.message == "Log in Success") {
      let uac = { ...response.data.uac };

      currentUser.value = uac;

      SessionStorage.set(storeName, empid);

      return response.data.uac;
    } else {
      SessionStorage.clear();
    }
  };

  const isLoggedIn = () => {
    if (SessionStorage.getItem(storeName) !== null) {
      currentUser.value = SessionStorage.getItem(storeName);
    }
    return (
      currentUser.value != null || SessionStorage.getItem(storeName) != null
    );
  };

  const saveMenu = async (formData) => {
    const response = await api.post(`/init/set-uac`, formData);
    return response;
  };

  const getUAC = async (empid) => {
    const response = await api.get(`/init/assigned-uac/${empid}`);
    const { data } = response;

    if (data.length > 0) {
      const result = data.map((uac, index) => ({
        no: index + 1,
        ...uac,
      }));

      return result;
    }
    return [];
  };

  return {
    login,
    isLoggedIn,
    saveMenu,
    getUAC,
  };
});
