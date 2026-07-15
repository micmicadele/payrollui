<script setup>
import { reactive, toRefs } from "vue";
import { paymonth } from "./constants/paymonth";
import FormDialogVue from "src/components/FormDialog.vue";
import CardContainer from "src/components/CardContainer.vue";
import { usePayrollExtractionStore } from "src/stores/PayrollExtraction/Extraction/payroll-extraction-store";
import { useQuasar } from "quasar";
import { exportDataToCSV } from "src/hooks/exportToCSV";
import IncompleteDtr from "src/components/PayrollExtraction/IncompleteDtr.vue";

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

const extractionStore = usePayrollExtractionStore();
const $q = useQuasar();

const showIncomplete = reactive({
  show: false,
  rows: [],
});

const postPayroll = async () => {
  submitting.value = true;

  if (data.value.pay_month == "") {
    $q.notify({
      type: "negative",
      message: `Please indicate pay month!`,
    });
    submitting.value = false;
    return;
  }

  const formData = {
    pay_month: data.value.pay_month,
    pay_year: data.value.pay_year,
  };

  const response = await extractionStore.checkDtr(formData);

  if (response?.data.employees.length >= 1) {
    $q.notify({
      type: "negative",
      message: response?.data.message,
    });
    showIncomplete.show = true;
    showIncomplete.rows = response?.data.employees;
    showIncomplete.type = response?.data.type;
    isLoading.value = false;

    return;
  }

  try {
    const response = await extractionStore.payrollPosting(formData);

    $q.notify({
      type: "positive",
      message: `${response.data.message}`,
    });

    const { affected } = response.data;

    if (affected?.length > 0) {
      const { loans, advances } = affected;

      $q.notify({
        type: "positive",
        message: `Downloading Excel Report for affected loans/advances now...`,
      });
      //
      if (loans.length > 0) {
        await exportDataToCSV(loans, "LOAN_REPORT");
      }
      if (advances.length > 0) {
        await exportDataToCSV(advances, "ADVANCES_REPORT");
      }
    }
  } catch (err) {
    $q.notify({
      type: "negative",
      message: `${err.response.data.message}`,
    });
  }

  submitting.value = false;
};

const dialog = reactive({
  show: false,
  action: postPayroll,
  title: "Are you sure you want to post this payroll?",
  icon: "confirm",
});

const confirmAction = () => {
  dialog.show = true;
};
</script>
<template>
  <CardContainer>
    <q-form @submit.prevent="to_do">
      <div class="row">
        <q-select
          outlined
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
          :options="paymonth"
          label="Pay Month"
          v-model="data.pay_month"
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
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
          :options="[
            { label: +data.pay_year - 1, value: +data.pay_year - 1 },
            { label: +data.pay_year, value: +data.pay_year },
            { label: +data.pay_year + 1, value: +data.pay_year + 1 },
          ]"
          label="Year"
          v-model="data.pay_year"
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
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="archive"
          label="Extract"
          type="submit"
          :loading="submitting"
        />
        <q-btn
          color="secondary"
          icon="fact_check"
          label="Post"
          @click="confirmAction"
          :loading="submitting"
        />
      </div>
    </q-form>
  </CardContainer>

  <!--Dialog Component-->
  <FormDialogVue :data="dialog" />
  <IncompleteDtr :data="showIncomplete" />
</template>
