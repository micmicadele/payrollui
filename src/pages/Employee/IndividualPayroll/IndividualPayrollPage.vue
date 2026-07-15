<script setup>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import { useQuasar } from "quasar";
import { onMounted, ref, reactive, watch } from "vue";
import { paymonth } from "./constants/paymonth";
import { columns } from "./constants/columns";
import { redirect } from "./constants/route-names";
import { useIndivPayrollStore } from "src/stores/Employee/IndividualPayroll/indiv-payroll-store";

const filter = ref("");
const rows = ref([]);
const link = redirect();
const loading = ref(true);
const indivPayroll = useIndivPayrollStore();
const $q = useQuasar();

const details = reactive({
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1,
});

const getDetails = async () => {
  const response = await indivPayroll.fetchDetails(details.month, details.year);

  rows.value = response;

  loading.value = false;
};

watch(
  () => [details.month, details.year],
  async (newVal, oldVal) => {
    console.log(newVal);
    loading.value = true;
    await getDetails();
  }
);

onMounted(async () => {
  await getDetails();
});
</script>

<template>
  <PageWrapper>
    <PageTitle />
    <q-table
      :dense="$q.screen.lt.md"
      :rows="rows"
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
          </q-tooltip>
        </q-btn>
        <q-space />
        <q-select
          borderless
          dense
          class="col-2 q-pr-xl"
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
          class="col-2 q-pr-xl"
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
          class="q-pl-md"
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
            dense
            round
            flat
            icon="edit"
            align="center"
            @click="console.log(props.row)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Edit Payroll
            </q-tooltip>
          </q-btn>
        </q-td>
      </template>
    </q-table>
  </PageWrapper>
</template>
