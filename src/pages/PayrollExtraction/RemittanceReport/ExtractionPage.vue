<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import moment from "moment";
import MonthYear from "src/components/Input/MonthYear.vue";
import { ref, reactive } from "vue";
import { usePayMonth } from "src/hooks/usePayMonth";
import FormDialog from "src/components/FormDialog.vue";
import { useQuasar } from "quasar";
import { exportDataToCSV } from "src/hooks/exportToCSV";
import { paymonth } from "src/components/Input/constants/paymonth";
import { usePayrollRemittanceStore } from "src/stores/PayrollExtraction/LoanRemittance/payroll-loan-remittance-store";
import LoadingComponent from "src/components/LoadingComponent.vue";

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  pay_freq: "",
  type: "",
};

const { getFirstDayOfMonth, getEndDayOfMonth } = usePayMonth();
const fetching = ref(false);
const $q = useQuasar();
const remmitanceStore = usePayrollRemittanceStore();
const payroll = reactive(payrollInitialValue);
const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
});

const excel_report = async () => {
  fetching.value = true;
  try {
    const response = await remmitanceStore.generateLoanRemittanceExcelForJV({
      ...payroll,
    });

    exportDataToCSV(
      response,
      `${payroll.pay_month}-${payroll.pay_year}_${payroll.type}`
    );
  } catch (error) {
    console.log(error);
  }

  fetching.value = false;
};

const extract = async () => {
  const datefrom = getFirstDayOfMonth(payroll.pay_month, payroll.pay_year);
  const dateto = getEndDayOfMonth(payroll.pay_month, payroll.pay_year);

  if (payroll.pay_freq == "Monthly") {
    window.open(
      "http://172.28.1.2/payroll/payreport/payroll_payreg_report_monthly_contri.php?group=" +
        "asd" +
        "&branchname=" +
        "asd" +
        "&datefrom=" +
        datefrom +
        "&dateto=" +
        dateto,
      "PAYREG MONTHLY",
      "w1",
      "status=1,toolbar=1,menubar=1"
    );
  } else if (payroll.pay_freq == "Semi") {
    window.open(
      "http://172.28.1.2/payroll/payreport/payroll_payreg_report_semi_monthly_contri.php?" +
        "datefrom=" +
        datefrom +
        "&dateto=" +
        dateto,
      "PAYREG SEMI-MONTHLY",
      "w1",
      "status=1,toolbar=1,menubar=1"
    );
  }
};

const showDialog = (type, action) => {
  const valid = validator();
  if (valid) {
    show.show = true;
    show.action = action;
    show.title = `${type} Selected Pay Month?`;
  }
};

const validator = () => {
  if (payroll.pay_month == "") {
    $q.notify({
      type: "negative",
      message: `Pay Month is Required!`,
    });
    return false;
  }
  return true;
};
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <CardContainer>
      <div><p>Payroll Report</p></div>
      <MonthYear :payroll="payroll" />
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="cyan-7"
          icon="print"
          label="Print Report"
          @click="showDialog('Print', extract)"
        />
      </div>
    </CardContainer>

    <CardContainer>
      <div><p>Payroll Remittance Excel</p></div>
      <div class="row">
        <q-select
          outlined
          class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
          :options="[
            { label: 'SSS', value: 'SSS Contribution' },
            { label: 'Pagibig', value: 'HDMF Contribution' },
            { label: 'Philhealth', value: 'Philhealth Contribution' },
          ]"
          label="Remittance Type"
          v-model="payroll.type"
          option-value="value"
          option-label="label"
          emit-value
          map-options
          lazy-rules
          :rules="[
            (val) =>
              (val !== null && val !== undefined && val !== '') ||
              'Remittance Type is Required',
          ]"
        />
        <q-select
          outlined
          class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
          :options="paymonth"
          label="Pay Month"
          v-model="payroll.pay_month"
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
            { label: payroll.pay_year - 1, value: payroll.pay_year - 1 },
            { label: payroll.pay_year, value: payroll.pay_year },
            { label: payroll.pay_year + 1, value: payroll.pay_year + 1 },
          ]"
          label="Year"
          v-model="payroll.pay_year"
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
          icon="room_preferences"
          label="Generate Excel"
          @click="showDialog('Export to Excel', excel_report)"
        />
      </div>
    </CardContainer>
    <LoadingComponent :isSubmitting="fetching" />
  </PageWrapper>
  <FormDialog :data="show" />
</template>
