<script setup>
import { toRefs } from "vue";
import { reactive, onMounted, ref } from "vue";
import { useLibrariesStore } from "src/stores/Libraries/library-store.js";

const props = defineProps({
  data: Object,
  custom_css: String,
  custom_label: String,
});

const options = ref([]);
const employees = ref([]);
const librariesStore = useLibrariesStore();

const {
  data: obj,
  custom_css: cust_css,
  custom_label: cust_label,
} = toRefs(props);

const getDetails = async () => {
  const response = await librariesStore.getActiveEmployees();
  return response;
};

const filterFn = (val, update, abort) => {
  update(() => {
    const needle = val.toLocaleLowerCase();

    options.value = employees.value.filter(
      (v) => v.wname.toLocaleLowerCase().indexOf(needle) > -1
    );
  });
};

onMounted(async () => {
  employees.value = await getDetails();
  options.value = await getDetails();
});
</script>
<template>
  <q-select
    use-input
    outlined
    v-bind:class="cust_css"
    class="q-pa-md"
    :options="options"
    hide-selected
    fill-input
    :label="cust_label"
    v-model="obj.Employee"
    @filter="filterFn"
    option-label="wname"
    option-value="EmpID"
    emit-value
    map-options
  >
    <template v-slot:no-option>
      <q-item>
        <q-item-section class="text-black"> No results </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>
