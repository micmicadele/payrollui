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
const branches = ref([]);
const librariesStore = useLibrariesStore();

const {
  data: obj,
  custom_css: cust_css,
  custom_label: cust_label,
} = toRefs(props);

const getDetails = async () => {
  const response = await librariesStore.getBranches();

  const { data } = response;

  if (data) {
    return data;
  }

  return [];
};

const filterFn = (val, update, abort) => {
  update(() => {
    const needle = val.toLocaleLowerCase();

    options.value = branches.value.filter(
      (v) => v.brloc.toLocaleLowerCase().indexOf(needle) > -1
    );
  });
};

onMounted(async () => {
  branches.value = await getDetails();
  options.value = await branches.value;
});
</script>
<template>
  <q-select
    use-input
    outlined
    v-bind:class="cust_css"
    class="q-py-md q-px-md"
    :options="options"
    hide-selected
    fill-input
    :label="cust_label"
    v-model="obj.Division"
    @filter="filterFn"
    option-label="brloc"
    option-value="brloc"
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
