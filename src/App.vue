<template>
  <router-view />
</template>

<script>
import { defineComponent, onMounted } from "vue";
import { api } from "./boot/axios";

onMounted(async () => {
  axios.get("/sanctum/csrf-cookie").then((response) => {
    api.log(response);
  });
});
</script>
