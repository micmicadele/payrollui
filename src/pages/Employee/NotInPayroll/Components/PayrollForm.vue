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
      class="col-xs-12 col-md-4 q-pa-md"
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

    <!-- row -->
    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Philhealth Contribution"
      v-model="pay.medcont"
    />

    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Insurance Premium"
      v-model="pay.inspremgyrt"
    />
    <q-input
      class="col-xs-12 col-md-4 q-pa-md"
      type="number"
      outlined
      label="Insurance Premium Gold"
      v-model="pay.inspremgold"
    />
    <!--  row -->
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="Pag-ibig Contribution"
      v-model="pay.hdmfcont"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="Pag-ibig MP2"
      v-model="pay.pagibigmp2"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="HDMF Loan MP"
      v-model="pay.hdmfloanmp"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="HDMF Loan H"
      v-model="pay.hdmfloanh"
    />

    <!-- row -->

    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="SSS Contribution"
      v-model="pay.ssscont"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="SSS MPF"
      v-model="pay.sssmpf"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="SSS Loan Salary"
      v-model="pay.sssloansalary"
    />
    <q-input
      class="col-xs-12 col-md-3 q-pa-md"
      type="number"
      outlined
      label="SSS Loan Calamity"
      v-model="pay.sssloancalamity"
    />
  </div>
</template>
