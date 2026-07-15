<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { useQuasar } from "quasar";
import { onMounted, ref, reactive, watch } from "vue";
import { columns } from "./constants/columns";
import { redirect } from "./constants/route-names";
import { useAddtlPayrollStore } from "src/stores/PayrollExtraction/CustomAddtlPayroll/custom-payroll-store";

const rows = ref([]);
const $q = useQuasar();
const loading = ref(true);
const filter = ref("");
const { fetchData, submitForm } = useAddtlPayrollStore();
const link = redirect();

const getDetails = async () => {
  loading.value = true;
  const response = await fetchData({}, "dashboard");

  rows.value = response.data;
  loading.value = false;
};

const cancelData = async (id) => {
  loading.value = true;
  try {
    const response = await submitForm({ id: id }, "cancel");

    $q.notify({
      type: "positive",
      message: response.data.message || "Data cancelled successfully.",
    });
    await getDetails();
  } catch (error) {
    console.log("Error cancelling data:", error);
    $q.notify({
      type: "negative",
      message: error.response?.data?.message || "Failed to cancel data.",
    });
  }

  loading.value = false;
  return;
};

const confirmAction = (row) => {
  $q.dialog({
    title: "Confirm",
    message: "Are you sure you want to cancel this record?",
    cancel: true,
    persistent: true,
  }).onOk(() => {
    cancelData(row);
  });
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
          round
          label="New"
          icon="add"
          @click="link.add_page()"
        />

        <q-space />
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

      <template v-slot:body-cell-posted="props">
        <q-td :props="props">
          <q-chip
            color="green"
            size="12px"
            text-color="white"
            v-show="+props.row.posted === 1"
          >
            Posted
          </q-chip>
          <q-chip
            color="orange"
            size="12px"
            text-color="white"
            v-show="+props.row.posted === 0"
          >
            Unposted
          </q-chip>
          <q-chip
            color="red"
            size="12px"
            text-color="white"
            v-show="+props.row.posted === 2"
          >
            Cancelled
          </q-chip>
        </q-td>
      </template>

      <template v-slot:body-cell-action="props">
        <q-td>
          <q-btn
            dense
            round
            flat
            :disable="props.row.posted != 0"
            icon="edit"
            align="center"
            @click="link.edit_page(props.row.id)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Edit
            </q-tooltip>
          </q-btn>
          <q-btn
            dense
            :disable="props.row.posted != 0"
            round
            @click="confirmAction(props.row.id)"
            flat
            icon="cancel"
            align="center"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Cancel
            </q-tooltip>
          </q-btn>
        </q-td>
      </template>
    </q-table>
  </PageWrapper>
</template>
