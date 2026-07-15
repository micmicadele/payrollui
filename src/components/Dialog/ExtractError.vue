<script setup>
import { toRefs } from "vue";
import { error_cols } from "./constants/ExtractError";

const props = defineProps({
  data: Object,
});

const { data: dialog } = toRefs(props);
</script>
<template>
  <!--Confirmation Dialog-->
  <q-dialog v-model="dialog.show" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <q-avatar :icon="dialog.icon" color="indigo-14" text-color="white" />
        <span class="q-ml-sm">{{ dialog.title }}</span>
      </q-card-section>
      <q-card-section class="row q-py-md">
        <q-table
          flat
          bordered
          dense
          :rows="dialog.data"
          :columns="error_cols"
          row-key="Wname"
          :rows-per-page-options="[5, 10, 15]"
          no-data-label="No Records available."
        >
        </q-table>
      </q-card-section>
      <!-- actions -->
      <q-card-actions align="right">
        <q-btn
          dense
          flat
          label="Close"
          color="red"
          v-close-popup
          @click="() => (dialog.show = !dialog.show)"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>
