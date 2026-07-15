<script setup>
import { useQuasar } from "quasar";
import CardContainer from "src/components/CardContainer.vue";
import EmployeeSelector from "src/components/Selectors/EmployeeSelector.vue";
import { reactive, toRefs, watch } from "vue";

const props = defineProps({
  data: Object,
  action: Function,
  submitting: Boolean,
});

const {
  data: initial_value,
  action: to_do,
  submitting: loading_state,
} = toRefs(props);

const $q = useQuasar();

watch(
  () => initial_value.value.Employee,
  (newVal) => {
    if (initial_value.value.type == 0) {
      if (newVal) {
        initial_value.value.EmpID = newVal;
        return;
      }

      initial_value.value.EmpID = "";
    }
  },
  { immediate: true }
);

const confirmAction = () => {
  $q.dialog({
    dark: false,
    title: "Confirm",
    message: "Would you like to save the ff data?",
    cancel: true,
    persistent: true,
  })
    .onOk(() => {
      to_do.value();
    })
    .onCancel(() => {
      //no action
    })
    .onDismiss(() => {
      //no action
    });
};
</script>
<template>
  <q-form @submit.prevent="to_do">
    <CardContainer>
      <p class="text-subtitle2">Salary Information</p>
      <!-- add radio button for types - Employee and Non Employee -->
      <q-radio
        v-model="initial_value.type"
        val="0"
        label="Employee"
        class="q-mr-md"
      />
      <q-radio v-model="initial_value.type" val="1" label="Non Employee" />
      <hr />

      <div class="row">
        <EmployeeSelector
          :data="initial_value"
          :custom_css="'col-xs-12 col-md-3 q-pa-md'"
          :custom_label="'Employee'"
          v-if="initial_value.type == 0"
        />

        <q-input
          outlined
          class="col-xs-12 col-md-3 q-py-md q-px-md"
          type="text"
          label="Employee"
          v-model="initial_value.EmpID"
          v-else
        />

        <q-select
          outlined
          class="col-xs-12 col-md-3 q-py-md q-px-md"
          :options="[
            { label: 'First Cutoff', value: 1 },
            { label: 'Second Cutoff', value: 2 },
          ]"
          label="Cutoff"
          v-model="initial_value.cutoff"
          option-value="value"
          option-label="label"
          emit-value
          map-options
        />

        <q-select
          outlined
          class="col-xs-12 col-md-3 q-py-md q-px-md"
          :options="[
            { label: 'January', value: 'January' },
            { label: 'February', value: 'February' },
            { label: 'March', value: 'March' },
            { label: 'April', value: 'April' },
            { label: 'May', value: 'May' },
            { label: 'June', value: 'June' },
            { label: 'July', value: 'July' },
            { label: 'August', value: 'August' },
            { label: 'September', value: 'September' },
            { label: 'October', value: 'October' },
            { label: 'November', value: 'November' },
            { label: 'December', value: 'December' },
          ]"
          label="Pay Month"
          v-model="initial_value.pmonth"
          option-value="value"
          option-label="label"
          emit-value
          map-options
        />

        <q-select
          outlined
          class="col-xs-12 col-md-3 q-py-md q-px-md"
          :options="[
            {
              label: +initial_value.pyear - 1,
              value: +initial_value.pyear - 1,
            },
            { label: +initial_value.pyear, value: +initial_value.pyear },
            {
              label: +initial_value.pyear + 1,
              value: +initial_value.pyear + 1,
            },
          ]"
          label="Pay Year"
          v-model="initial_value.pyear"
          option-value="value"
          option-label="label"
          emit-value
          map-options
        />
      </div>
      <div class="row">
        <q-input
          outlined
          class="col-xs-12 col-md-6 q-py-md q-px-md"
          type="number"
          prefix="₱"
          label="Amount to Add"
          v-model="initial_value.amount_to_add"
        />
        <q-input
          outlined
          class="col-xs-12 col-md-6 q-py-md q-px-md"
          type="text"
          label="Remarks"
          v-model="initial_value.remarks"
        />
      </div>
      <div align="right">
        <q-btn
          label="Save"
          icon="save"
          color="primary"
          @click="confirmAction"
          :loading="loading_state"
        />
      </div>
    </CardContainer>
  </q-form>
</template>
