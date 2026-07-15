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

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  pay_freq: "",
};

const { getFirstDayOfMonth, getEndDayOfMonth } = usePayMonth();
const fetching = ref(false);
const $q = useQuasar();

const payroll = reactive(payrollInitialValue);
const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
});

const extract = async () => {
  const datefrom = getFirstDayOfMonth(payroll.pay_month, payroll.pay_year);
  const dateto = getEndDayOfMonth(payroll.pay_month, payroll.pay_year);

  if (payroll.pay_freq == "Monthly") {
    window.open(
      "http://172.28.1.2/payroll/payreport/payroll_payreg_report_monthly_advances.php?group=" +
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
      "http://172.28.1.2/payroll/payreport/payroll_payreg_report_semi_monthly_advances.php?" +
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

const analyze = () => {
  const datefrom = getFirstDayOfMonth(payroll.pay_month, payroll.pay_year);
  const dateto = getEndDayOfMonth(payroll.pay_month, payroll.pay_year);

  window.open(
    "http://172.28.1.2/payroll/payreport/payroll_analysis.php?payfreq=" +
      "Monthly" +
      "&datefrom=" +
      datefrom +
      "&dateto=" +
      dateto,
    "PAY REG ANALYSIS",
    "w1",
    "status=1,toolbar=1,menubar=1"
  );
};
const showDialog = (action) => {
  const valid = validator();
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
      <MonthYear :payroll="payroll" />
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="room_preferences"
          label="Generate"
          @click="showDialog(extract)"
        />
      </div>
    </CardContainer>
  </PageWrapper>
  <FormDialog :data="show" />
</template>
