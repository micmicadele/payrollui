<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import moment from "moment";
import MonthYear from "src/components/Input/MonthYear.vue";
import { ref, reactive } from "vue";
import { usePayMonth } from "src/hooks/usePayMonth";
import FormDialog from "src/components/FormDialog.vue";
import { SessionStorage, useQuasar } from "quasar";
import { paymonth } from "src/components/Input/constants/paymonth";
import { usePayRegStore } from "src/stores/PayrollExtraction/Register/payroll-register-store";
import LoadingComponent from "src/components/LoadingComponent.vue";

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  pay_freq: "",
  type: "",
};

const { getFirstDayOfMonth, getEndDayOfMonth } = usePayMonth();
const payregStore = usePayRegStore();
const currentUser = SessionStorage.getItem("auth-store");
const fetching = ref(false);
const $q = useQuasar();

const payroll = reactive(payrollInitialValue);

const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
  type: "payco",
});

const extract = async () => {
  fetching.value = true;
  const payfreq = payroll.pay_freq == "Semi" ? "Semi-Monthly" : "Monthly";

  try {
    const response = await payregStore.printPayrollRegister({
      pay_freq: payfreq,
      type: payroll.type,
      sort_type: show.type,
      pay_month: payroll.pay_month,
      pay_year: payroll.pay_year,
      UserID: currentUser,
    });

    window.open(
      response,
      "payreg_" +
        payroll.pay_freq +
        "_" +
        payroll.pay_month +
        "_" +
        payroll.pay_year
    );

    $q.notify({
      type: "positive",
      message: `Report will now be generated, please wait!`,
    });
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error?.response?.data?.message || "Something went wrong."}`,
    });
  }

  fetching.value = false;
  return;
};

const analyze = () => {
  const datefrom = getFirstDayOfMonth(payroll.pay_month, payroll.pay_year);
  const dateto = getEndDayOfMonth(payroll.pay_month, payroll.pay_year);
  const payfreq = payroll.pay_freq == "Semi" ? "Semi-Monthly" : "Monthly";

  window.open(
    "http://172.28.1.2/payroll/payreport/payroll_analysis.php?payfreq=" +
      payfreq +
      "&datefrom=" +
      datefrom +
      "&dateto=" +
      dateto,
    "PAY REG ANALYSIS",
    "w1",
    "status=1,toolbar=1,menubar=1"
  );
};

const showDialog = (action, type) => {
  const valid = validator();
  payroll.type = type;

  if (valid) {
    show.show = true;
    show.action = action;
    show.title = "Generate Selected Pay Month?";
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
      <div class="text-left q-gutter-md q-mt-sm q-mr-sm">
        <q-radio
          v-model="show.type"
          checked-icon="task_alt"
          unchecked-icon="panorama_fish_eye"
          val="payco"
          label="Per Paying Company"
        />
        <q-radio
          v-model="show.type"
          checked-icon="task_alt"
          unchecked-icon="panorama_fish_eye"
          val="division"
          label="Per Division"
        />
      </div>

      <MonthYear :payroll="payroll" v-if="show.type == 'payco'" />
      <div class="row" v-if="show.type == 'division'">
        <q-select
          outlined
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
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
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
          :options="[
            { label: +payroll.pay_year - 1, value: +payroll.pay_year - 1 },
            { label: +payroll.pay_year, value: +payroll.pay_year },
            { label: +payroll.pay_year + 1, value: +payroll.pay_year + 1 },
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
      <div class="text-right q-gutter-md q-mt-sm q-mr-sm">
        <q-btn
          color="green"
          icon="print"
          label="Print Summary"
          :loading="fetching"
          @click="showDialog(extract, 'summary')"
        />
        <q-btn
          color="green"
          icon="print"
          label="Print Detailed"
          :loading="fetching"
          @click="showDialog(extract, 'complete')"
        />
        <q-btn
          color="orange"
          icon="troubleshoot"
          label="Analysis"
          :loading="fetching"
          @click="showDialog(analyze, '')"
        />
      </div>
    </CardContainer>
  </PageWrapper>
  <FormDialog :data="show" />
  <LoadingComponent :isSubmitting="fetching" />
</template>
