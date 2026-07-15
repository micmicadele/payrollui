<script setup>
import PageTitle from "src/components/PageTitle.vue";
import FormDialog from "src/components/FormDialog.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import { paymonth } from "./constants/paymonth";
import { useQuasar } from "quasar";
import { reactive } from "vue";
import { useWTAXStore } from "src/stores/Reports/WTAX/wtax-store";
import { exportDataToCSV } from "src/hooks/exportToCSV";

const InitialValues = {
  type: "monthly",
  pyear: new Date().getFullYear(),
  pmonth: "",
  mode: "print",
  reporttype: "wtax",
};

const taxReport = reactive({ ...InitialValues });
const wtaxStore = useWTAXStore();

const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
});

const utils = reactive({
  loading: false,
});

const $q = useQuasar();

const showDialog = (params, type) => {
  const valid = validator();
  if (valid) {
    show.action = printWtax;
    if (type == "excel") {
      taxReport.mode = "excel";
      show.icon = "archive";
    } else {
      show.action = printWtax;
      show.icon = "print";
      taxReport.mode = "print";
    }

    if (taxReport.type == "monthly") {
      show.title = `Withholding Tax Report for ${taxReport.pmonth} ${taxReport.pyear}`;
    } else {
      show.title = `Annual Withholding Tax Report for ${taxReport.pyear}`;
    }

    show.show = true;
  }
};

const printWtax = async () => {
  utils.loading = true;
  const formData = {
    type: taxReport.type,
    pyear: taxReport.pyear,
    pmonth: taxReport.pmonth ? taxReport.pmonth : "annual",
    mode: taxReport.mode,
    reporttype: taxReport.reporttype,
  };

  try {
    const response = await wtaxStore.print(formData);

    //if printout
    if (taxReport.mode == "print") {
      const { responseURL } = response?.request;

      window.open(
        responseURL,
        "Withholding Tax Report",
        "width=800,height=600"
      );

      $q.notify({
        type: "positive",
        message: `Withholding Tax Report for ${taxReport.pmonth} ${taxReport.pyear} has been generated successfully. Opening printout now...`,
      });
    }

    if (taxReport.mode == "excel") {
      const { filename, data } = response?.data;

      //if excel
      exportDataToCSV(data, filename);
      $q.notify({
        type: "positive",
        message: `Withholding Tax Report for ${taxReport.pmonth} ${taxReport.pyear} has been generated successfully. Downloading now...`,
      });
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `Error: ${error?.response?.data?.message}`,
    });
  }

  utils.loading = false;
  return;
};

const validator = () => {
  if (taxReport.type == "monthly") {
    if (taxReport.pmonth == "") {
      $q.notify({
        type: "negative",
        message: `Pay Month is required!`,
      });
      return false;
    }
  }

  if (taxReport.pyear == "") {
    $q.notify({
      type: "negative",
      message: `Pay Year is required!`,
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
      <div class="q-gutter-sm">
        <q-radio v-model="taxReport.type" val="monthly" label="Per Month" />
        <q-radio v-model="taxReport.type" val="annual" label="Annual" />
      </div>

      <div class="row">
        <q-select
          outlined
          v-if="taxReport.type == 'monthly'"
          v-bind:class="taxReport.type == 'monthly' ? 'col-md-6' : ''"
          class="col-xs-12 q-pa-md"
          :options="paymonth"
          label="Pay Month"
          v-model="taxReport.pmonth"
          option-value="Month"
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
          v-bind:class="taxReport.type == 'monthly' ? 'col-md-6' : ''"
          class="col-xs-12 q-pa-md"
          :options="[
            { label: +taxReport.pyear - 1, value: +taxReport.pyear - 1 },
            { label: +taxReport.pyear, value: +taxReport.pyear },
            { label: +taxReport.pyear + 1, value: +taxReport.pyear + 1 },
          ]"
          label="Year"
          v-model="taxReport.pyear"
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
      <p class="q-pl-md q-pt-md">Type of report</p>
      <div class="q-gutter-sm">
        <q-radio
          v-model="taxReport.reporttype"
          val="remittance"
          label="For Remittance"
        />
        <q-radio
          v-model="taxReport.reporttype"
          val="wtax"
          label="For Wtax Report"
        />
      </div>
      <!-- extract -->
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="room_preferences"
          label="Generate Excel"
          @click="
            () => {
              showDialog(null, 'excel');
            }
          "
        />
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="print"
          label="Print"
          @click="
            () => {
              showDialog(null, 'print');
            }
          "
        />
      </div>
    </CardContainer>
  </PageWrapper>
  <LoadingComponent :isSubmitting="utils.loading" />
  <FormDialog :data="show" />
</template>
