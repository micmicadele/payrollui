<script setup>
import EmployeeSelector from "src/components/Selectors/EmployeeSelector.vue";
import { paymonth } from "../constants/paymonth";
import { toRefs } from "vue";

const props = defineProps({
  payroll: Object,
});

const { payroll: pay } = toRefs(props);
</script>
<template>
  <div class="row">
    <EmployeeSelector
      :data="pay"
      :custom_css="'col-xs-12 col-md-4 q-pa-md'"
      :custom_label="'Employee'"
    />
    <q-select
      outlined
      class="col-xs-12 col-md-4 q-pa-md"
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
      class="col-xs-12 col-md-4 q-pa-md"
      :options="[
        { label: +pay.pay_year - 1, value: +pay.pay_year - 1 },
        { label: +pay.pay_year, value: +pay.pay_year },
        { label: +pay.pay_year + 1, value: +pay.pay_year + 1 },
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
    <!-- second row -->
    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Gross Pay"
      v-model="pay.gross"
    />
    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Withholding Tax"
      v-model="pay.wtax"
    />
    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Net Pay"
      v-model="pay.netpay"
    />
  </div>
</template>
