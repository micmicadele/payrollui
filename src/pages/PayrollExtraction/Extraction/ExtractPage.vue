<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import { SessionStorage, useQuasar } from "quasar";
import moment from "moment";
import { ref, reactive, onMounted } from "vue";
import { usePayrollExtractionStore } from "src/stores/PayrollExtraction/Extraction/payroll-extraction-store";
import { columnsMonthly } from "./constants/monthlies";
import { columnsSemiMonthly } from "./constants/semi-monthlies";
import { advances_col } from "./constants/advances";
import { loans_col } from "./constants/loans";
import ExtractForm from "./ExtractForm.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import ExtractError from "src/components/Dialog/ExtractError.vue";

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  UserID: SessionStorage.getItem("auth-store"),
};

const payroll = reactive(payrollInitialValue);

const $q = useQuasar();

const filter = reactive({
  semi: "",
  monthly: "",
  advances: "",
  loans: "",
});

const extractionStore = usePayrollExtractionStore();
const fetching = ref(false);

const rows = reactive({
  monthly: [],
  semi: [],
  advances: [],
  loans: [],
});

const show = reactive({
  show: false,
  icon: "groups",
  title: "Please double check the ff. employees.",
  data: [],
});

const extract = async () => {
  fetching.value = true;

  const { pay_month, pay_year } = payroll;

  if (pay_month == "") {
    $q.notify({
      type: "negative",
      message: `Please indicate pay month!`,
    });

    fetching.value = false;
    return;
  }

  const formData = {
    pay_month: pay_month,
    pay_year: pay_year,
    UserID: payroll.UserID,
  };

  try {
    const response = await extractionStore.extractPayroll(formData);

    //
    $q.notify({
      type: "positive",
      message: response.data.message,
    });

    rows.monthly = response.data.payroll["monthlies"].map((record) => ({
      EMPLOYEE: record.wname,
      BASICPAY: record.bpay,
      SUSPABS: parseFloat(record.absent) + parseFloat(record.sus),
      OT: record.ot,
      ND: record.nd,
      LATEUT: parseFloat(record.late) + parseFloat(record.ut),
      ADJ: record.adjtax,
      ECOLA: record.ecola,
      GROSSPAY: record.gross,
      WTAX: record.wtax,
      PREMSSS: record.sssprem,
      SSSMPF: record.sssmpf,
      PHILHEALTH: record.phealth,
      PREMPAGIBIG: record.pagprem,
      KTFEQUITY: record.ktfequity,
      KTFINVESTOR: record.ktf_investor,
      ADV: record.advances,
      CALFUND: record.cfund,
      TOTALDEDUCTION: record.deduc,
      PAYNET: record.net,
    }));

    rows.semi = response.data.payroll["semi-monthlies"].map((record) => ({
      EMPLOYEE: record.wname,
      DW: record.dw,
      LV:
        parseFloat(record.sl) +
        parseFloat(record.vl) +
        parseFloat(record.bl) +
        parseFloat(record.pl),
      HOL: record.hol,
      DAILYRATE: record.drate,
      OT: record.ot,
      ND: record.nd,
      LATEUT: parseFloat(record.late) + parseFloat(record.ut),
      ADJ: record.adjust,
      GROSSPAY: record.gross,
      WTAX: record.tax,
      SSS: record.ssscont,
      PHILHEALTH: record.medcont,
      PAGIBIG: record.hdmfcont,
      KTFEQUITY: record.ktfequity,
      KTFINVESTOR: record.ktf_investor,
      ADV: record.advance,
      SSSLOAN: record.sssloan,
      PAGIBIGLOAN: record.hdmfloan,
      KTFLOAN: record.ktfloan,
      FIGLIC: record.figlic,
      KEYFIN: record.keyfin,
      CSBI: record.csbi,
      EGPMC: record.egmpc,
      NHMFC: record.nhmfc,
      CALFUND: record.cfund,
      FLIFE: record.flife,
      EPI: record.epi,
      TOTALDEDUCTION: record.totalded,
      NETPAY: record.netpay,
    }));

    rows.advances = response.data.advances;
    rows.loans = response.data.loans;

    window.open(
      `http://172.28.1.2/payroll/payrollv2_monthlies_extraction.php?pay_month=${pay_month}&pay_year=${pay_year}`,
      "w1",
      "status=1,toolbar=1,menubar=1"
    );
    window.open(
      `http://172.28.1.2/payroll/payrollv2_semi_extraction.php?pay_month=${pay_month}&pay_year=${pay_year}`,
      "w2",
      "status=1,toolbar=1,menubar=1"
    );
  } catch (error) {
    console.log(error.response);
    $q.notify({
      type: "negative",
      message: `${error.response.data.message}`,
    });

    if (error.response.data.data?.length > 0) {
      show.show = true;
      show.data = error.response.data?.data;
    }
  }

  fetching.value = false;
};
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <ExtractForm :loading_state="fetching" :initial_value="payroll" :action="extract" />
    <CardContainer>
      <q-table flat bordered dense :rows="rows.monthly" :columns="columnsMonthly" row-key="name"
        :filter="filter.monthly" :loading="fetching" :rows-per-page-options="[10, 20]"
        no-data-label="No Records available.">
        <template v-slot:top>
          <h5>Monthly</h5>
          <q-space />
          <q-input borderless dense debounce="300" class="col-xs-12 col-md-2 q-mr-md" v-model="filter.monthly"
            placeholder="Search">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
      </q-table>
    </CardContainer>
    <CardContainer>
      <q-table flat bordered dense title="Semi-Monthly" :rows="rows.semi" :columns="columnsSemiMonthly" row-key="name"
        :filter="filter.semi" :loading="fetching" :rows-per-page-options="[10, 20]"
        no-data-label="No Records available.">
        <template v-slot:top>
          <h5>Semi-Monthly</h5>
          <q-space />
          <q-input borderless dense debounce="300" class="col-xs-12 col-md-2 q-mr-md" v-model="filter.semi"
            placeholder="Search">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
      </q-table>
    </CardContainer>
    <!-- loans -->
    <CardContainer>
      <q-table flat bordered dense title="Loans" :rows="rows.loans" :columns="loans_col" row-key="name"
        :filter="filter.loans" :loading="fetching" :rows-per-page-options="[10, 20]"
        no-data-label="No Records available.">
        <template v-slot:top>
          <h5>Loans</h5>
          <q-space />
          <q-input borderless dense debounce="300" class="col-xs-12 col-md-2 q-mr-md" v-model="filter.loans"
            placeholder="Search">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
      </q-table>
    </CardContainer>
    <!-- advances -->
    <CardContainer>
      <q-table flat bordered dense title="Advances" :rows="rows.advances" :columns="advances_col" row-key="name"
        :filter="filter.advances" :loading="fetching" :rows-per-page-options="[10, 20]"
        no-data-label="No Records available.">
        <template v-slot:top>
          <h5>Advances</h5>
          <q-space />
          <q-input borderless dense debounce="300" class="col-xs-12 col-md-2 q-mr-md" v-model="filter.advances"
            placeholder="Search">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
      </q-table>
    </CardContainer>
  </PageWrapper>
  <LoadingComponent :isSubmitting="fetching" />
  <ExtractError :data="show" />
</template>
