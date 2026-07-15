<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { redirect } from "./constants/route-names";
import { reactive, onMounted, ref } from "vue";
import { useQuasar, SessionStorage } from "quasar";
import CustomPayrollForm from "./CustomPayrollForm.vue";
import { useAddtlPayrollStore } from "src/stores/PayrollExtraction/CustomAddtlPayroll/custom-payroll-store";
import { useRoute, useRouter } from "vue-router";

const link = redirect();
const { fetchData, submitForm } = useAddtlPayrollStore();
const isSubmitting = ref(false);
const emp_id = SessionStorage.getItem("auth-store");
const $q = useQuasar();
const router = useRouter();
const uid = router.currentRoute.value.params.id;

const initialValue = {
  id: uid,
  EmpID: "",
  Employee: "",
  remarks: "",
  cutoff: "",
  pyear: new Date().getFullYear(),
  pmonth: "",
  amount_to_add: "",
  posted: 0,
  last_edited_by: emp_id,
  type: "0", // 0 emp 1 non emp
};

const details = reactive(initialValue);

const getDetails = async () => {
  isSubmitting.value = true;

  try {
    const response = await fetchData({ id: uid }, "fetch");

    Object.keys(details).forEach((key) => {
      details[key] = response.data[key];
    });

    details.type = String(response.data.type);

    if (details.type == 0) {
      details["Employee"] = +response.data["EmpID"];
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message:
        error?.response?.data?.message ||
        "Something went wrong, If issue persists please contact MIS Department.",
    });
    link.dashboard_page();
  }

  isSubmitting.value = false;
  return;
};

onMounted(async () => {
  if (uid) {
    await getDetails();
  }
});

const storeData = async () => {
  isSubmitting.value = true;

  const formData = {
    ...details,
  };

  try {
    const response = await submitForm(formData, "save");

    $q.notify({
      type: "positive",
      message: `${response?.data?.message || "Data successfully saved."}`,
    });

    link.dashboard_page();
  } catch (error) {
    $q.notify({
      type: "negative",
      message:
        error?.response?.data?.message ||
        "Something went wrong, If issue persists please contact MIS Department.",
    });
  }
  isSubmitting.value = false;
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
    <CustomPayrollForm
      :data="details"
      :action="storeData"
      :submitting="isSubmitting"
    />
  </PageWrapper>
</template>
