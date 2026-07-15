<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { redirect } from "./constants/route-names";
import { reactive, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useQuasar, SessionStorage } from "quasar";
import SalaryEntryForm from "./GrossEntryForm.vue";
import { useGrossEncodingStore } from "src/stores/Employee/DefinedGross/employee-defined-gross-store";

const link = redirect();
const definedGrossStore = useGrossEncodingStore();
const isSubmitting = ref(false);
const router = useRouter();
const emp_id = SessionStorage.getItem("auth-store");
const $q = useQuasar();
const RowID = router.currentRoute.value.params.id;

const initialValue = {
  Employee: "",
  gross: 0,
  uniqueid: RowID,
  status: 0,
  UserID: emp_id,
};

const details = reactive(initialValue);

const getDetails = async () => {
  isSubmitting.value = true;
  const response = await definedGrossStore.getData(RowID);

  if (response) {
    Object.assign(details, response);
    details.Employee = +response.EmpID;
  }

  isSubmitting.value = false;
};

const storeData = async () => {
  isSubmitting.value = true;

  const formData = {
    EmpID: details.Employee,
    ...details,
  };

  try {
    const response = await definedGrossStore.saveData(formData);

    $q.notify({
      type: "positive",
      message: `${response?.data?.message}`,
    });

    link.dashboard_page();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `Something went wrong, If issue persists please contact MIS Department.`,
    });
  }
  isSubmitting.value = false;
};

const dialog = reactive({
  show: false,
  action: storeData,
  icon: "save",
  title: "Save Data?",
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
    <SalaryEntryForm
      :data="details"
      :action="storeData"
      :dialog="dialog"
      :submitting="isSubmitting"
    />
  </PageWrapper>
</template>
