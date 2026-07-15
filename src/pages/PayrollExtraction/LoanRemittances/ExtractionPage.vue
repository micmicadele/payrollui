<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import moment from "moment";
import { ref, reactive } from "vue";
import FormDialog from "src/components/FormDialog.vue";
import { useQuasar, SessionStorage } from "quasar";
import ExtractForm from "./components/ExtractForm.vue";
import { usePayrollRemittanceStore } from "src/stores/PayrollExtraction/LoanRemittance/payroll-loan-remittance-store";
import LoadingComponent from "src/components/LoadingComponent.vue";

const payrollInitialValue = {
  loanid: "",
  pyear: moment().format("YYYY"),
  pmonth: "",
};

const fetching = ref(false);
const $q = useQuasar();
const payroll = reactive(payrollInitialValue);
const loanRemittanceStore = usePayrollRemittanceStore();
const empid = SessionStorage.getItem("auth-store");

const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
});

const printLoanRemittance = async () => {
  fetching.value = true;

  const formData = {
    loanid: payroll.loanid,
    pmonth: payroll.pmonth,
    pyear: payroll.pyear,
    UserID: empid,
  };

  try {
    const response = await loanRemittanceStore.printLoanRemittances(formData);

    const { responseURL } = response?.request;

    window.open(
      responseURL,
      `LOAN_REMITTANCES_${formData.loanid}_${formData.pmonth}_${formData.pyear}`,
      "w1",
      "status=1,toolbar=1,menubar=1"
    );

    $q.notify({
      type: "positive",
      message: `${response?.data.message || "Success!"}`,
    });
  } catch (err) {
    $q.notify({
      type: "negative",
      message: `${err?.response?.data.message || "An Error Occurred"}`,
    });
  }

  fetching.value = false;
  return;
};

const excelLoanRemittance = async () => {
  fetching.value = true;

  const formData = {
    loanid: payroll.loanid,
    pmonth: payroll.pmonth,
    pyear: payroll.pyear,
    UserID: empid,
  };

  try {
    const response = await loanRemittanceStore.generateLoanRemittanceExcel(
      formData
    );

    const { data } = response;

    const message = "Downloading excel report now...";

    if (data?.length > 0) {
      await exportDataToCSV(loans, "LOAN_REPORT");
    } else {
      message = "No data extracted, please try again!";
    }

    $q.notify({
      type: "positive",
      message: `${message}`,
    });
  } catch (err) {
    $q.notify({
      type: "negative",
      message: `${err?.response?.data.message || "An Error Occurred"}`,
    });
  }

  fetching.value = false;
  return;
};

const showDialog = (action) => {
  const valid = validator();
  if (valid) {
    show.title = "Generate Selected Pay Month?";
    show.action = action;
    show.show = true;
  }
};

const validator = () => {
  if (payroll.loanid == "") {
    $q.notify({
      type: "negative",
      message: `Loan Type is Required!`,
    });
    return false;
  }

  if (payroll.pmonth == "") {
    $q.notify({
      type: "negative",
      message: `Pay Month is Required!`,
    });
    return false;
  }

  if (payroll.pyear == "") {
    $q.notify({
      type: "negative",
      message: `Pay Year is Required!`,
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
      <ExtractForm :payroll="payroll" />
      <div class="text-right q-mt-sm q-mr-sm">
        <!-- <q-btn
          class="q-mr-sm"
          color="primary"
          icon="room_preferences"
          label="Generate Excel Report"
          @click="showDialog(excelLoanRemittance)"
        /> -->
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="print"
          label="Print Remittances"
          @click="showDialog(printLoanRemittance)"
        />
      </div>
    </CardContainer>
  </PageWrapper>
  <LoadingComponent :isSubmitting="fetching" />
  <FormDialog :data="show" />
</template>
