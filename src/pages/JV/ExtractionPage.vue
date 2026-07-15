<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import moment from "moment";
import { useJVStore } from "src/stores/jv/jv-store";
import { ref, reactive } from "vue";
import { SessionStorage, useQuasar } from "quasar";
import { paymonth } from "./constants/paymonth";
import { types } from "./constants/types";

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  type: "",
  UserID: SessionStorage.getItem("auth-store"),
};

const details = reactive(payrollInitialValue);
const fetching = ref(false);
const JVStore = useJVStore();
const $q = useQuasar();

const extract = async () => {
  fetching.value = true;
  if (details.pay_month == "") {
    $q.notify({
      type: "negative",
      message: `Please Select a Pay Month`,
    });
    fetching.value = false;
    return;
  }

  if (details.type == "") {
    $q.notify({
      type: "negative",
      message: `Please Select Type of remittance`,
    });
    fetching.value = false;
    return;
  }

  const formData = {
    ...details,
  };

  try {
    const response = await JVStore.printJV(formData);

    $q.notify({
      type: "positive",
      message: `Please wait, printing now...`,
    });

    const { responseURL } = response?.request;

    if (responseURL) {
      window.open(responseURL, details.type, "status=1,toolbar=1,menubar=1");
    }
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `Something went wrong, If issue persists please contact MIS Department.`,
    });
  }

  //pang future pls iba gumawa - marvs full stackdev -sheessh
  fetching.value = false;
};

const dialog = reactive({
  confirm: false,
  title: "",
  action: extract,
});

const confirmAction = async (type) => {
  dialog.confirm = true;
  dialog.title = type;
};
</script>

<template>
  <PageWrapper>
    <PageTitle />

    <CardContainer>
      <q-form>
        <div class="row">
          <q-select
            outlined
            class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
            :options="types"
            label="Types"
            v-model="details.type"
            option-value="label"
            option-label="value"
            emit-value
            map-options
            lazy-rules
            :rules="[
              (val) =>
                (val !== null && val !== undefined && val !== '') ||
                'Please indicate type of remittance',
            ]"
          />
          <q-select
            outlined
            class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
            :options="paymonth"
            label="Pay Month"
            v-model="details.pay_month"
            option-value="Code"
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
            class="col-xs-12 col-md-4 q-px-sm q-pt-sm"
            :options="[
              { label: +details.pay_year - 1, value: +details.pay_year - 1 },
              { label: +details.pay_year, value: +details.pay_year },
              { label: +details.pay_year + 1, value: +details.pay_year + 1 },
            ]"
            label="Year"
            v-model="details.pay_year"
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
        <div class="text-right q-mt-sm q-mr-sm">
          <q-btn-group :loading="fetching" push>
            <q-btn
              color="primary"
              text-color="black"
              push
              label="Generate and Print"
              icon="print"
              @click="confirmAction('Print')"
            />
          </q-btn-group>
        </div>
      </q-form>
    </CardContainer>
  </PageWrapper>

  <!--Confirmation Dialog-->
  <q-dialog v-model="dialog.confirm" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <q-avatar icon="archive" color="primary" text-color="white" />
        <span class="q-ml-sm"
          >{{ dialog.title }} JV for the selected Pay Month?</span
        >
      </q-card-section>

      <q-card-actions align="right">
        <q-btn dense flat label="No" color="red" v-close-popup />
        <q-btn
          dense
          flat
          label="Yes"
          color="primary"
          type="button"
          v-close-popup
          @click="dialog.action"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
  <LoadingComponent :isSubmitting="fetching" />
</template>
