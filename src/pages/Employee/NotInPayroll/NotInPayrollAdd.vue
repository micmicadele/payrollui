<script setup>
import CardContainer from "src/components/CardContainer.vue";
import PayrollForm from "./Components/PayrollForm.vue";
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import { reactive, ref } from "vue";
import { useQuasar } from "quasar";
import { useNotInPayrollStore } from "src/stores/Employee/NotInPayroll/not-in-payroll-store";
import { redirect } from "./constants/route-names";
import FormDialog from "src/components/FormDialog.vue";

const loading = ref(false);
const $q = useQuasar();
const NotInPayroll = useNotInPayrollStore();
const link = redirect();

const InitialValues = {
  Employee: "",
  pmonth: "",
  pyear: new Date().getFullYear(),
  gross: 0,
  wtax: 0,
  ssscont: 0,
  medcont: 0,
  hdmfcont: 0,
  sssloansalary: 0,
  sssloancalamity: 0,
  hdmfloanmp: 0,
  hdmfloanh: 0,
  netpay: 0,
  inspremgold: 0,
  inspremgyrt: 0,
  sssmpf: 0,
  pagibigmp2: 0,
};

const payroll = reactive(InitialValues);

const submitData = async () => {
  loading.value = true;

  const formData = {
    empid: payroll.Employee,
    ...payroll,
  };

  try {
    const response = await NotInPayroll.saveDetails(formData);

    $q.notify({
      type: "positive",
      message: `${response.data.message}`,
    });

    link.dashboard_page();
  } catch (err) {
    console.log(err);
    $q.notify({
      type: "negative",
      message: `${err.response.data.message}`,
    });
  }

  loading.value = false;
};

const dialog = reactive({
  show: false,
  action: submitData,
  icon: "save",
  title: "Save data?",
  label: "Save",
});

const save = () => {
  dialog.show = true;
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
    <CardContainer>
      <PayrollForm :payroll="payroll" />
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="save"
          label="Save"
          @click="save"
        />
      </div>
    </CardContainer>
  </PageWrapper>
  <FormDialog :data="dialog" />
  <LoadingComponent :isSubmitting="loading" />
</template>
