<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { redirect } from "./constants/route-names";
import { onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useQuasar, SessionStorage } from "quasar";
import LoanPaymentEntryForm from "./LoanPaymentEntryForm.vue";
import { useLoanLedgerStore } from "src/stores/Reports/LoanLedger/loan-ledger-store";
import LoadingComponent from "src/components/LoadingComponent.vue";

const link = redirect();
const loanLedgerStore = useLoanLedgerStore();
const isSubmitting = ref(false);
const router = useRouter();
const emp_id = SessionStorage.getItem("auth-store");
const $q = useQuasar();
const loan_id = router.currentRoute.value.params.id;

const initialValue = {
  LoanID: loan_id,
  payment: 0,
  RefDate: "",
  RefNumber: "",
  Remarks: "",
  RefName: "",
  UserID: emp_id,
  ee_details: {
    EmpID: "",
    Wname: "",
    PayFreq: "",
  },
  loan_details: {
    LoanID: "",
    LDate: "",
    Descript: "",
    LoantAmt: "",
    LoanDue: "",
    LoanBal: "",
    FirstDueDate: "",
    Terms: "",
    RefNo: "",
  },
};

const details = reactive(initialValue);

const getDetails = async () => {
  isSubmitting.value = true;
  const response = await loanLedgerStore.getLoanDetails(loan_id);

  const { data } = response;

  if (data) {
    Object.assign(details.ee_details, data.ee_details);
    Object.assign(details.loan_details, data.loan_details);
  }

  isSubmitting.value = false;
};

const storeData = async () => {
  isSubmitting.value = true;

  const formData = {
    payment: details.payment,
    RefDate: details.RefDate,
    RefNumber: details.RefNumber,
    Remarks: details.Remarks,
    RefName: details.RefName,
    UserID: emp_id,
  };

  try {
    const response = await loanLedgerStore.saveLoanPayments(formData, loan_id);

    $q.notify({
      type: "positive",
      message: `${response.data.message}`,
    });

    link.dashboard_page();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error.response.data.message}`,
    });
  }
  isSubmitting.value = false;
};

const dialog = reactive({
  show: false,
  action: storeData,
  icon: "save",
  title: "Create new payment?",
  label: "Save",
});

onMounted(async () => {
  await getDetails();
});
</script>
<template>
  <PageWrapper>
    <div class="flex">
      <q-btn
        dense
        flat
        round
        color="primary"
        icon="arrow_back"
        class="q-pa-sm q-mr-sm self-center"
        @click="link.dashboard_page"
      />
      <PageTitle />
    </div>
    <LoanPaymentEntryForm
      :data="details"
      :action="storeData"
      :dialog="dialog"
      :submitting="isSubmitting"
    />
    <LoadingComponent :isSubmitting="isSubmitting" />
  </PageWrapper>
</template>
