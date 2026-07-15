<script setup>
import CustomDeductionsForm from "./CustomDeductionsForm.vue";
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import { reactive, ref } from "vue";
import { SessionStorage, useQuasar } from "quasar";
import { useCustomDeductionsStore } from "src/stores/PayrollExtraction/CustomDeductions/payroll-custom-deductions-store";
import { redirect } from "./constants/route-names";

const loading = ref(false);
const $q = useQuasar();
const customDeductionsStore = useCustomDeductionsStore();
const link = redirect();

const InitialValues = {
  id: null,
  Employee: "",
  pmonth: new Date().getMonth() + 1,
  pyear: new Date().getFullYear(),
  amount_to_deduct: 0,
  is_indefinite: false,
  type: "",
  UserID: SessionStorage.getItem("auth-store"),
};

const payroll = reactive(InitialValues);

const submitData = async () => {
  loading.value = true;

  const formData = {
    ...payroll,
  };

  try {
    const response = await customDeductionsStore.saveDeduction(formData);

    $q.notify({
      type: "positive",
      message: `${response.data.message}`,
    });

    link.dashboard_page();
  } catch (err) {
    $q.notify({
      type: "negative",
      message: `${err.response.data.message}`,
    });
  }

  loading.value = false;
};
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

    <CustomDeductionsForm
      :initial_value="payroll"
      :action="submitData"
      :loading_state="loading"
    />
  </PageWrapper>

  <LoadingComponent :isSubmitting="loading" />
</template>
