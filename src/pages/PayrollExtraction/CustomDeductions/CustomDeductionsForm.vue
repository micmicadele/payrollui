<script setup>
import { toRefs } from "vue";
import { paymonth } from "./constants/paymonth";
import EmployeeSelector from "src/components/Selectors/EmployeeSelector.vue";
import CardContainer from "src/components/CardContainer.vue";

const props = defineProps({
  initial_value: Object,
  action: Function,
  loading_state: Boolean,
});

const {
  initial_value: data,
  action: to_do,
  loading_state: submitting,
} = toRefs(props);
</script>
<template>
  <CardContainer>
    <q-form @submit.prevent="to_do">
      <p class="text-subtitle2 q-pt-md q-px-md">Deduction Period</p>
      <div class="row">
        <q-checkbox
          class="col-md-2 q-pa-md"
          v-model="data.is_indefinite"
          label="Indefinite"
        />
      </div>
      <div class="row" v-if="!data.is_indefinite">
        <q-select
          outlined
          class="col-xs-12 col-md-6 q-pa-md"
          :options="paymonth"
          label="Pay Month"
          v-model="data.pmonth"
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
          class="col-xs-12 col-md-6 q-pa-md"
          :options="[
            { label: +data.pyear - 1, value: +data.pyear - 1 },
            { label: +data.pyear, value: +data.pyear },
            { label: +data.pyear + 1, value: +data.pyear + 1 },
          ]"
          label="Year"
          v-model="data.pyear"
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
      <p class="text-subtitle2 q-pt-md q-px-md">Custom Payroll Details</p>
      <div class="row">
        <EmployeeSelector
          :data="data"
          :custom_css="'col-xs-12 q-pa-md'"
          v-bind:class="
            data.type == 'PHIC' || data.type == 'WTAX' ? 'col-md-4' : 'col-md-6'
          "
          :custom_label="'Employee'"
        />
        <q-select
          outlined
          class="col-xs-12 q-pa-md"
          v-bind:class="
            data.type == 'PHIC' || data.type == 'WTAX' ? 'col-md-4' : 'col-md-6'
          "
          :options="[
            { label: 'Philhealth', value: 'PHIC' },
            { label: 'Withholding Tax', value: 'WTAX' },
            { label: 'Exclude Loan Deductions', value: 'EXCLOAN' },
            { label: 'Exclude Advances Deductions', value: 'EXCADV' },
            { label: 'Exclude Absences', value: 'EXCABS' },  
            { label: 'Exclude Suspension', value: 'EXCSUS' },
          ]"
          label="Type"
          v-model="data.type"
          option-label="label"
          option-value="value"
          emit-value
          map-options
          lazy-rules
          :rules="[
            (val) =>
              (val !== null && val !== undefined && val !== '') ||
              'Type is Required',
          ]"
        />

        <q-input
          v-if="data.type == 'PHIC' || data.type == 'WTAX'"
          outlined
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="Amount to Deduct"
          v-model="data.amount_to_deduct"
          min="0"
          step="any"
        />
      </div>
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="save"
          label="Save"
          type="submit"
          :loading="submitting"
        />
      </div>
    </q-form>
  </CardContainer>
</template>
