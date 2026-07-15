<script setup>
import PageTitle from "src/components/PageTitle.vue";
import FormDialog from "src/components/FormDialog.vue";
import ChipStatus from "./components/ChipStatus.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import BranchSelector from "src/components/Selectors/BranchSelector.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import EmployeeSelectorAll from "src/components/Selectors/EmployeeSelectorAll.vue";
import { columns } from "./constants/columns";
import { usePayslipStore } from "src/stores/Reports/Payslip/payslip-store";
import { paymonth, payfreq } from "./constants/paymonth";
import { SessionStorage, useQuasar } from "quasar";
import { ref, reactive, watch, onMounted } from "vue";

const InitialValues = {
  Employee: "",
  Division: "",
  pay_freq: "",
  type: "extract",
  pyear: new Date().getFullYear(),
  pmonth: "",
};

const show = reactive({
  show: false,
  action: null,
  icon: "archive",
  title: "",
});

const utils = reactive({
  pay_freq_opts: payfreq,
  filter: "",
  loading: false,
  rows: [],
  row_val: null,
});

const $q = useQuasar();
const payslipStore = usePayslipStore();
const payslip = reactive(InitialValues);
const emp_id = SessionStorage.getItem("auth-store");

const extract = async () => {
  utils.loading = true;

  const formData = {
    UserID: emp_id,
    empid: payslip.Employee,
    division: payslip.Division,
    payfreq: payslip.pay_freq,
    ...payslip,
  };

  try {
    const response = await payslipStore.getPayrollCutoffs(formData);

    utils.rows = response;

    if (utils.rows > 0) {
      $q.notify({
        type: "negative",
        message: `No Data Found.`,
      });
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error.response.data.message}`,
    });
  }

  utils.loading = false;
};

const showDialog = (row_data, act_type = "extract") => {
  const valid = validator();
  if (valid) {
    show.show = true;
    utils.row_val = row_data;

    if (act_type == "extract") {
      show.action = extract;

      if (payslip.type == "extract") {
        show.title = "Extract All Cutoffs for this Employee?";
      } else if (payslip.type == "batch") {
        show.title = "Generate payslips for this division?";
      } else if (payslip.type == "cutoff") {
        show.action = printBatchPayslips;
        show.title = "Print all payslips for this cutoff?";
      }
    }

    if (act_type == "print") {
      if (payslip.type == "extract") {
        show.action = printIndividual;
        show.title = "Print this cutoff?";
      } else if (payslip.type == "batch") {
        show.action = printBatchPayslips;
        show.title = "Generate payslips for this division?";
      }
    }
  }
};

const validator = () => {
  if (payslip.Employee == "" && payslip.type == "extract") {
    $q.notify({
      type: "negative",
      message: `Employee is required!`,
    });
    return false;
  }

  if (payslip.type == "batch") {
    if (payslip.Division == "") {
      $q.notify({
        type: "negative",
        message: `Division is required!`,
      });
      return false;
    }
    if (payslip.pay_freq == "") {
      $q.notify({
        type: "negative",
        message: `Pay Frequency is required!`,
      });
      return false;
    }
  }
  return true;
};

const printBatchPayslips = async () => {
  utils.loading = true;
  let formData = null;

  if (payslip.type == "cutoff") {
    formData = {
      UserID: emp_id,
      division: "All",
      payfreq: payslip.pay_freq,
      month: payslip.pmonth,
      year: payslip.pyear,
      type: 2,
    };
  } else {
    formData = {
      UserID: emp_id,
      division: payslip.Division,
      payfreq: payslip.pay_freq,
      month: utils.row_val.pmonth,
      year: utils.row_val.pyear,
      type: 1,
    };
  }

  try {
    const response = await payslipStore.print(formData, payslip.type);

    const { responseURL } = response?.request;

    if (responseURL) {
      window.open(
        responseURL,
        "batchPAYSLIP_" +
          formData.division +
          "_" +
          formData.pay_freq +
          "_FOR_" +
          formData.month +
          "_" +
          formData.year,
        "status=1,toolbar=1,menubar=1"
      );
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error.response.data.message}`,
    });
  }

  utils.loading = false;
};

const printIndividual = async () => {
  utils.loading = true;

  const formData = {
    UserID: emp_id,
    empid: payslip.Employee,
    month: utils.row_val.pmonth,
    year: utils.row_val.pyear,
    type: "officer",
  };

  try {
    const response = await payslipStore.print(formData);

    const { responseURL } = response?.request;

    if (responseURL) {
      window.open(
        responseURL,
        "myPAYSLIP_" +
          formData.empid +
          "_FOR_" +
          formData.month +
          "_" +
          formData.year,
        "status=1,toolbar=1,menubar=1"
      );
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error.response.data.message}`,
    });
  }

  utils.loading = false;
};

watch(
  () => payslip.type,
  (newVal, oldVal) => {
    utils.rows = [];
  }
);

onMounted(() => {
  if (emp_id == 1553) {
    utils.utils.pay_freq_opts = [
      {
        value: "Semi-Monthly",
        label: "Semi-Monthly",
      },
    ];
  }
});
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <CardContainer>
      <div class="q-gutter-sm">
        <q-radio
          v-if="emp_id != 1553"
          v-model="payslip.type"
          val="extract"
          label="Per Employee"
        />
        <q-radio v-model="payslip.type" val="batch" label="Per Division" />
        <q-radio v-model="payslip.type" val="cutoff" label="Per Cutoff" />
      </div>
      <div class="row">
        <EmployeeSelectorAll
          v-if="payslip.type == 'extract' && emp_id != 1553"
          :data="payslip"
          :custom_css="'col-xs-12'"
          :custom_label="'Employee'"
        />
        <BranchSelector
          v-if="payslip.type == 'batch'"
          :data="payslip"
          :custom_css="'col-xs-12 col-md-6'"
          :custom_label="'Branch'"
        />
        <q-select
          use-input
          v-if="payslip.type == 'batch'"
          outlined
          class="col-xs-12 col-md-6 q-pa-md"
          :options="utils.pay_freq_opts"
          hide-selected
          fill-input
          label="Pay Frequency"
          v-model="payslip.pay_freq"
          option-label="value"
          option-value="value"
          emit-value
          map-options
        >
          <template v-slot:no-option>
            <q-item>
              <q-item-section class="text-black"> No results </q-item-section>
            </q-item>
          </template>
        </q-select>
      </div>

      <div class="row" v-if="payslip.type == 'cutoff'">
        <!-- all -->
        <q-select
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          :options="utils.pay_freq_opts"
          label=" Pay Frequency"
          v-model="payslip.pay_freq"
          option-value="value"
          option-label="label"
          emit-value
          map-options
          lazy-rules
          :rules="[
            (val) =>
              (val !== null && val !== undefined && val !== '') ||
              'Pay Frequency is Required',
          ]"
        />
        <q-select
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          :options="paymonth"
          label="Pay Month"
          v-model="payslip.pmonth"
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
          class="col-xs-12 col-md-4 q-pa-md"
          :options="[
            { label: +payslip.pyear - 1, value: +payslip.pyear - 1 },
            { label: +payslip.pyear, value: +payslip.pyear },
            { label: +payslip.pyear + 1, value: +payslip.pyear + 1 },
          ]"
          label="Year"
          v-model="payslip.pyear"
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

      <!-- extract -->
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="room_preferences"
          label="Extract"
          @click="
            () => {
              showDialog(null, 'extract');
            }
          "
        />
      </div>
    </CardContainer>

    <CardContainer v-if="utils.rows.length > 0">
      <q-table
        flat
        bordered
        dense
        :rows="utils.rows"
        :columns="columns"
        row-key="EmpID"
        :filter="filter"
        :loading="utils.loading"
        :rows-per-page-options="[10, 20]"
        no-data-label="No Records available."
      >
        <template v-slot:top>
          <h5>Cutoffs</h5>
          <q-space />
          <q-input
            borderless
            dense
            debounce="300"
            class="col-xs-12 col-md-2 q-mr-md"
            v-model="filter"
            placeholder="Search"
          >
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
        <template v-slot:body-cell-status="props">
          <q-td :props="props">
            <ChipStatus :status="+props.row.status" />
          </q-td>
        </template>

        <template v-slot:body-cell-action="props">
          <q-td>
            <q-btn
              dense
              round
              flat
              icon="print"
              align="center"
              @click="
                () => {
                  showDialog(props.row, 'print');
                }
              "
            >
              <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
                {{ "PRINT" }}
              </q-tooltip>
            </q-btn>
          </q-td>
        </template></q-table
      >
    </CardContainer>
  </PageWrapper>
  <LoadingComponent :isSubmitting="utils.loading" />
  <FormDialog :data="show" />
</template>
