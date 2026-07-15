<script setup>
import CardContainer from "src/components/CardContainer.vue";
import PayrollForm from "./Components/PayrollForm.vue";
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import { reactive } from "vue";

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
  console.log(payroll);
};
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <CardContainer>
      <PayrollForm :payroll="payroll" />
      <div class="text-right q-mt-sm q-mr-sm">
        <q-btn
          class="q-mr-sm"
          color="primary"
          icon="save"
          label="Save"
          @click="submitData"
        />
      </div>
    </CardContainer>
  </PageWrapper>
</template>
