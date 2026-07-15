<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { redirect } from "./constants/route-names";
import { reactive, ref } from "vue";
import { useQuasar, SessionStorage } from "quasar";
import GrossEntryForm from "./GrossEntryForm.vue";
import { useGrossEncodingStore } from "src/stores/Employee/DefinedGross/employee-defined-gross-store";

const link = redirect();
const definedGrossStore = useGrossEncodingStore();
const isSubmitting = ref(false);
const emp_id = SessionStorage.getItem("auth-store");
const $q = useQuasar();

const initialValue = {
  Employee: "",
  gross: 0,
  status: 0,
  UserID: emp_id,
};

const details = reactive(initialValue);

const storeData = async () => {
  isSubmitting.value = true;

  const formData = {
    uniqueid: null,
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
    <GrossEntryForm
      :data="details"
      :action="storeData"
      :dialog="dialog"
      :submitting="isSubmitting"
    />
  </PageWrapper>
</template>
