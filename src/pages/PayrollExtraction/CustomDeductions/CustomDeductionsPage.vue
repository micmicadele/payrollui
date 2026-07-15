<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import FormDialog from "src/components/FormDialog.vue";
import { useQuasar } from "quasar";
import { onMounted, ref, reactive, watch } from "vue";
import { paymonth } from "./constants/paymonth";
import { columns } from "./constants/columns";
import { redirect } from "./constants/route-names";
import { useCustomDeductionsStore } from "src/stores/PayrollExtraction/CustomDeductions/payroll-custom-deductions-store";

const filter = ref("");
const tab = ref("");
const table = reactive({
  rows: [],
  dump: [],
});
const params = reactive({
  row_id: "",
  type: "",
});

const link = redirect();
const loading = ref(true);
const customDeductionStore = useCustomDeductionsStore();
const $q = useQuasar();

const details = reactive({
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1,
});

const getDetails = async () => {
  const response = await customDeductionStore.getDeductionsProfiled(
    details.month,
    details.year
  );

  table.rows = response;
  table.dump = response;

  loading.value = false;
};

const tableActionsForDeductions = async () => {
  if (params.type == "edit") {
    link.edit_page(params.row_id);
    return;
  }

  try {
    const response = await customDeductionStore.actionForDeduction(
      params.row_id,
      params.type
    );

    $q.notify({
      type: "positive",
      message: `${response?.data.message}`,
    });

    await getDetails();
  } catch (error) {
    $q.notify({
      type: "negative",
      message: `${error.response?.data.message}`,
    });
  }
};

watch(
  () => [details.month, details.year],
  async (newVal, oldVal) => {
    loading.value = true;
    await getDetails();
  }
);

watch(
  () => tab.value,
  (newVal, oldVal) => {
    table.rows = table.dump;
    if (newVal != "") {
      table.rows = table.rows.filter((row) => row.indefinite == newVal);
    }
  }
);

const dialog = reactive({
  show: false,
  action: tableActionsForDeductions,
  icon: "",
  title: "",
  label: "",
});

const confirmAction = (type, id) => {
  dialog.show = true;

  params.type = type;
  params.row_id = id;

  switch (type) {
    case "delete":
      dialog.icon = "delete";
      dialog.title = "Are you sure that you want to remove this data?";
      dialog.label = "Delete";
      break;
    case "stop":
      dialog.icon = "do_not_disturb_on";
      dialog.title = "Are you sure that you want to stop this custom payroll?";
      dialog.label = "Stop Custom Payroll";
      break;
    case "edit":
      dialog.icon = "edit";
      dialog.title = "Are you sure that you want to edit this custom payroll?";
      dialog.label = "Edit Custom Payroll";
      break;
  }
};

onMounted(async () => {
  await getDetails();
});
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <q-table
      :dense="$q.screen.lt.md"
      :rows="table.rows"
      :columns="columns"
      row-key="id"
      :filter="filter"
      :loading="loading"
      :rows-per-page-options="[10, 20]"
      no-data-label="No Records Available."
    >
      <template v-slot:top>
        <q-btn
          dense
          flat
          icon="add"
          label="New"
          color="primary"
          @click="link.add_page()"
        >
          <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
            New Entry
          </q-tooltip> </q-btn
        ><q-space />
        <q-tabs
          v-model="tab"
          narrow-indicator
          dense
          align="justify"
          class="text-secondary"
        >
          <q-tab :ripple="{ color: 'primary' }" name="" label="All" />
          <q-tab :ripple="{ color: 'primary' }" name="1" label="Indefinite" />
        </q-tabs>
        <q-space />
        <q-select
          borderless
          dense
          class="col-xs-12 col-md-2 q-pr-xl"
          :options="paymonth"
          label="Filter by Month"
          v-model="details.month"
          option-label="Month"
          option-value="Code"
          emit-value
          map-options
        >
          <template v-slot:append>
            <q-icon name="filter_alt" />
          </template>
        </q-select>
        <q-select
          borderless
          dense
          class="col-xs-12 col-md-2 q-pr-xl"
          :options="[
            { label: +details.year - 2, value: +details.year - 2 },
            { label: +details.year - 1, value: +details.year - 1 },
            { label: +details.year, value: +details.year },
            { label: +details.year + 1, value: +details.year + 1 },
            { label: +details.year + 2, value: +details.year + 2 },
          ]"
          label="Filter by Year"
          v-model="details.year"
          option-label="label"
          option-value="value"
          emit-value
          map-options
        >
          <template v-slot:append>
            <q-icon name="filter_alt" />
          </template>
        </q-select>
        <q-input
          class="col-xs-12 col-md-2 q-pl-md"
          borderless
          dense
          debounce="300"
          v-model="filter"
          placeholder="Search"
        >
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>
      </template>

      <template v-slot:body-cell-action="props">
        <q-td>
          <q-btn
            :disable="props.row.indefinite == 1"
            dense
            round
            flat
            icon="delete"
            align="center"
            @click="confirmAction('delete', props.row.id)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Delete
            </q-tooltip>
          </q-btn>
          <q-btn
            dense
            round
            flat
            icon="edit"
            align="center"
            @click="confirmAction('edit', props.row.id)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Edit
            </q-tooltip>
          </q-btn>
          <q-btn
            v-if="props.row.indefinite == 1"
            dense
            round
            flat
            icon="do_not_disturb_on"
            align="center"
            @click="confirmAction('stop', props.row.id)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Stop Custom Payroll
            </q-tooltip>
          </q-btn>
        </q-td>
      </template>
    </q-table>

    <FormDialog :data="dialog" />
  </PageWrapper>
</template>
