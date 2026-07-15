<script setup>
import { useLibrariesStore } from "src/stores/Libraries/library-store";
import { paymonth } from "./constants/paymonth";
import { onMounted, reactive, ref, toRefs } from "vue";

const props = defineProps({
  payroll: Object,
});

const { payroll: pay } = toRefs(props);
const libraryStore = useLibrariesStore();
const loading = ref(false);

const data = reactive({
  loan: [],
  dump_loan: [],
});

const getDetails = async () => {
  loading.value = true;
  const loanTypes = await libraryStore.getLoanTypes();

  data.loan = data.dump_loan = loanTypes;
  loading.value = false;
  return;
};

const filterFn = (val, update, abort, type) => {
  update(() => {
    const needle = val.toLocaleLowerCase();

    data["dump_" + type] = data[type].filter(
      (v) => v["label"].toLocaleLowerCase().indexOf(needle) > -1
    );
  });
};
onMounted(async () => {
  await getDetails();
});
</script>
<template>
  <div class="row">
    <q-select
      outlined
      :loading="loading"
      class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
      :options="data.dump_loan"
      label="Loan Type"
      v-model="pay.loanid"
      option-value="value"
      option-label="label"
      emit-value
      @filter="(val, update, abort) => filterFn(val, update, abort, 'loan')"
      map-options
      lazy-rules
      fill-input
      hide-selected
      use-input
      :rules="[
        (val) =>
          (val !== null && val !== undefined && val !== '') ||
          'Loan Type is Required',
      ]"
    />
    <q-select
      outlined
      class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
      :options="paymonth"
      label="Pay Month"
      v-model="pay.pmonth"
      option-value="Month"
      option-label="Month"
      emit-value
      map-options
      lazy-rules
      :rules="[
        (val) =>
          (val !== null && val !== undefined && val !== '') ||
          'Pay Month is Required',
      ]"
    />
    <q-select
      outlined
      class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
      :options="[
        { label: +pay.pyear - 1, value: +pay.pyear - 1 },
        { label: +pay.pyear, value: +pay.pyear },
        { label: +pay.pyear + 1, value: +pay.pyear + 1 },
      ]"
      label="Year"
      v-model="pay.pyear"
      option-label="label"
      option-value="value"
      emit-value
      map-options
      lazy-rules
      :rules="[
        (val) =>
          (val !== null && val !== undefined && val !== '') ||
          'Pay Year is Required',
      ]"
    />
  </div>
</template>
