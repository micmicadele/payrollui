<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import CardContainer from "src/components/CardContainer.vue";
import LoadingComponent from "src/components/LoadingComponent.vue";
import moment from "moment";
import { usePreDVStore } from "src/stores/pre-dv/pre-dv-store";
import { ref, reactive, onMounted, watch } from "vue";
import { SessionStorage, useQuasar } from "quasar";
import { paymonth } from "./constants/paymonth";
import { columns } from "./constants/columns";
import { truncateData } from "src/hooks/dataManipulation";

const payrollInitialValue = {
  pay_month: "",
  pay_year: moment().format("YYYY"),
  UserID: SessionStorage.getItem("auth-store"),
};
const payroll = reactive(payrollInitialValue);
const fetching = ref(false);
const preDVStore = usePreDVStore();
const $q = useQuasar();
const rows = ref([]);
const filter = ref("");

const extract = async () => {
  fetching.value = true;

  const formData = {
    ...payroll,
    type: dialog.action_type,
  };

  if (payroll.pay_month == "") {
    $q.notify({
      type: "negative",
      message: `Please Select a Pay Month`,
    });
    fetching.value = false;
    return;
  }

  if (dialog.action_type == "Print All") {
    window.open(
      `http://172.28.1.16:8181/payrollv2-rest-api/api/pre-dv/print-all-dv/${formData.pay_month}/${formData.pay_year}/${formData.UserID}`,
      "individual-pre-dv",
      "status=1,toolbar=1,menubar=1"
    );
    fetching.value = false;
    return;
  }

  try {
    const response = await preDVStore.preDVExtraction(formData);

    $q.notify({
      type: "positive",
      message: `${response.message}`,
    });

    rows.value = response.groupings;
    if (response.groupings > 0) {
      window.open(
        `http://172.28.1.16:8181/payrollv2-rest-api/api/pre-dv/print-all-dv/${formData.pay_month}/${formData.pay_year}/${formData.UserID}`,
        "individual-pre-dv",
        "status=1,toolbar=1,menubar=1"
      );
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

watch(
  () => payroll.pay_month,
  (newVal, oldVal) => {
    rows.value = [];
  }
);

const dialog = reactive({
  confirm: false,
  title: "",
  action: extract,
  action_type: "",
});

const confirmAction = async (type) => {
  dialog.confirm = true;
  dialog.title = type;
  dialog.action_type = type;
};
</script>

<template>
  <PageWrapper>
    <PageTitle />

    <CardContainer>
      <div class="row">
        <q-select
          outlined
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
          :options="paymonth"
          label="Pay Month"
          v-model="payroll.pay_month"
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
          class="col-xs-12 col-md-6 q-px-sm q-pt-sm"
          :options="[
            { label: +payroll.pay_year - 1, value: +payroll.pay_year - 1 },
            { label: +payroll.pay_year, value: +payroll.pay_year },
            { label: +payroll.pay_year + 1, value: +payroll.pay_year + 1 },
          ]"
          label="Year"
          v-model="payroll.pay_year"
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
            color="blue"
            text-color="black"
            push
            label="Preview"
            icon="visibility"
            @click="confirmAction('Preview')"
          />
          <q-btn
            color="primary"
            text-color="black"
            push
            label="Extract"
            @click="confirmAction('Extract')"
          />
          <q-btn
            v-if="rows.length > 0"
            color="orange"
            text-color="black"
            push
            icon="print"
            label="Print ALL"
            @click="confirmAction('Print All')"
          />
        </q-btn-group>
      </div>
      <q-form> </q-form>
    </CardContainer>

    <CardContainer v-if="rows.length > 0">
      <q-table
        flat
        dense
        :rows="rows"
        :columns="columns"
        row-key="name"
        :filter="filter"
        :loading="fetching"
        hide-bottom
        :rows-per-page-options="[0]"
        no-data-label="No Records available."
      >
        <template v-slot:top>
          <q-space />
          <q-input
            borderless
            dense
            debounce="300"
            class="col-xs-12 col-md-3 q-mr-md"
            v-model="filter"
            placeholder="Search"
          >
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>

        <template v-slot:body-cell-description="props">
          <q-td :props="props">
            <p>
              {{ truncateData(props.row.description, 35) }}
              <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
                {{ props.row.description }}
              </q-tooltip>
            </p>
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
                preDVStore.printIndividualDV({
                  ...props.row,
                  pay_year: payroll.pay_year,
                  pay_month: payroll.pay_month,
                  UserID: SessionStorage.getItem('auth-store'),
                })
              "
            >
              <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
                Print
              </q-tooltip>
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </CardContainer>
  </PageWrapper>

  <!--Confirmation Dialog-->
  <q-dialog v-model="dialog.confirm" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <q-avatar icon="archive" color="primary" text-color="white" />
        <span class="q-ml-sm"
          >{{ dialog.title }} Pre DV for the selected Pay Month?</span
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
