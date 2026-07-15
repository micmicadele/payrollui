<script setup>
import { paymonth } from "./constants/paymonth";
import { toRefs } from "vue";

const props = defineProps({
  payroll: Object,
});

const { payroll: pay } = toRefs(props);
</script>
<template>
  <div class="row">
    <q-select
      outlined
      class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
      :options="[
        { label: 'Monthly', value: 'Monthly' },
        { label: 'Semi-Monthly', value: 'Semi' },
      ]"
      label="Pay Frequency"
      v-model="pay.pay_freq"
      option-value="value"
      option-label="label"
      emit-value
      map-options
      lazy-rules
      :rules="[
        (val) =>
          (val !== null && val !== undefined && val !== '') ||
          'Pay Frequency is Required',
      ]"
    />
    <q-select
      outlined
      class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
      :options="paymonth"
      label="Pay Month"
      v-model="pay.pay_month"
      option-value="Code"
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
        { label: +pay.pay_year - 1, value: +pay.pay_year - 1 },
        { label: +pay.pay_year, value: +pay.pay_year },
        { label: +pay.pay_year + 1, value: +pay.pay_year + 1 },
      ]"
      label="Year"
      v-model="pay.pay_year"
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
