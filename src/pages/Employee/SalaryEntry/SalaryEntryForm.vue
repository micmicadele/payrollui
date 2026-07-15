<script setup>
import CardContainer from "src/components/CardContainer.vue";
import FormDialogVue from "src/components/FormDialog.vue";
import { toRefs } from "vue";

const props = defineProps({
  data: Object,
  action: Function,
  dialog: Object,
  submitting: Boolean,
});

const {
  data: initial_value,
  action: to_do,
  dialog: popup,
  submitting: loading_state,
} = toRefs(props);

const showDialog = () => {
  popup.value.show = true;
  popup.value.action = to_do;
};
</script>
<template>
  <q-form @submit.prevent="to_do">
    <CardContainer>
      <p class="text-subtitle2">Salary Information</p>
      <div class="row">
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="text"
          label="Employee ID #"
          v-model="initial_value.EmpID"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="text"
          label="Name"
          v-model="initial_value.Wname"
          readonly
        />

        <q-select
          outlined
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          :options="[
            { label: 'EGMPC', value: 1 },
            { label: 'BVMPC', value: 2 },
          ]"
          label="ATM Group"
          v-model="initial_value.atmgroup"
          option-value="value"
          option-label="label"
          emit-value
          map-options
        />
      </div>
    </CardContainer>
    <CardContainer>
      <div class="row">
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="text"
          label="Account Code"
          v-model="initial_value.account_code"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="Basic Salary"
          v-model="initial_value.BSAmt"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="Allowance"
          v-model="initial_value.AllowT"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="ECOLA"
          v-model="initial_value.ECOLA"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="Tax Shield"
          v-model="initial_value.TShield"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-4 q-py-md q-px-md"
          type="number"
          label="KTF Investor's Club"
          v-model="initial_value.ktf_investment"
        />
      </div>

      <div align="right">
        <q-btn
          :label="popup.label"
          :icon="popup.icon"
          color="primary"
          @click="showDialog"
          :loading="loading_state"
        />
      </div>
    </CardContainer>

    <!--Dialog Component-->
    <FormDialogVue :data="popup" />
  </q-form>
</template>
