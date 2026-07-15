<script setup>
import PageWrapper from "src/components/PageWrapper.vue";
import PageTitle from "src/components/PageTitle.vue";
import { useQuasar } from "quasar";
import { onMounted, ref } from "vue";
import { columns } from "./constants/columns";
import { redirect } from "./constants/route-names";
import { useGrossEncodingStore } from "src/stores/Employee/DefinedGross/employee-defined-gross-store";
import ChipStatus from "./components/ChipStatus.vue";

const rows = ref([]);
const $q = useQuasar();
const link = redirect();
const loading = ref(true);
const filter = ref("");
const grossEncodingStore = useGrossEncodingStore();

const getDetails = async () => {
  loading.value = true;
  const response = await grossEncodingStore.getDashboard();

  loading.value = false;
  rows.value = response;
  return;
};

const changeStatus = (id) => {
  loading.value = true;
  try {
    $q.dialog({
      dark: false,
      title: "Confirm",
      message: "Would you like to change the status?",
      cancel: true,
      persistent: true,
    })
      .onOk(async () => {
        await grossEncodingStore.changeStatus({ uniqueid: id });
        await getDetails();
      })
      .onCancel(() => {
        //no action
      });
  } catch {
    $q.notify({ message: "Something Went Wrong!", color: "negative" });
  }

  loading.value = false;
  return;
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
          label="New"
          icon="add"
          align="center"
          @click="link.add_page()"
        >
          <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
            New Data
          </q-tooltip>
        </q-btn>
        <q-space />

        <q-space />
        <q-input
          class="q-pl-md"
          outlined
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
            icon="change_circle"
            align="center"
            @click="changeStatus(props.row.uniqueid)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Change Status
            </q-tooltip>
          </q-btn>
          <q-btn
            dense
            round
            flat
            icon="edit"
            align="center"
            @click="link.edit_page(props.row.uniqueid)"
          >
            <q-tooltip content-class="bg-grey-9 text-white" :offset="[5, 5]">
              Edit Data
            </q-tooltip>
          </q-btn>
        </q-td>
      </template>
    </q-table>
  </PageWrapper>
</template>
