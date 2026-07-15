<script setup>
import CardContainer from "src/components/CardContainer.vue";
import FormDialogVue from "src/components/FormDialog.vue";
import { reactive, toRefs } from "vue";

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
      <p class="text-subtitle2">Loan Information</p>
      <div class="row">
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Employee ID #"
          v-model="initial_value.ee_details['EmpID']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Name"
          v-model="initial_value.ee_details['Wname']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Pay Frequency"
          v-model="initial_value.ee_details['PayFreq']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Loan ID #"
          v-model="initial_value.loan_details['LoanID']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Loan Date"
          v-model="initial_value.loan_details['LDate']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Description"
          v-model="initial_value.loan_details['Descript']"
          readonly
        />

        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Amount"
          v-model="initial_value.loan_details['LoanAmt']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Monthly Amortization"
          v-model="initial_value.loan_details['LoanDue']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Loan Balance"
          v-model="initial_value.loan_details['LoanBal']"
          readonly
        />
        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="First Due Date"
          v-model="initial_value.loan_details['FirstDueDate']"
          readonly
        />

        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Term"
          v-model="initial_value.loan_details['Terms']"
          readonly
        />

        <q-input
          outlined
          class="col-xs-12 col-md-4 q-pa-md"
          type="text"
          label="Reference #"
          v-model="initial_value.loan_details['RefNo']"
          readonly
        />
      </div>
    </CardContainer>
    <CardContainer>
      <p class="text-subtitle2">Payment Information</p>

      <div class="row">
        <q-input
          class="col-xs-12 col-md-3 q-pa-md"
          label="Date"
          outlined
          v-model="initial_value.RefDate"
        >
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy
                cover
                transition-show="scale"
                transition-hide="scale"
              >
                <q-date v-model="initial_value.RefDate" mask="YYYY-MM-DD">
                  <div class="row items-center justify-end">
                    <q-btn v-close-popup label="Close" color="primary" flat />
                  </div>
                </q-date>
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
        <q-input
          outlined
          class="col-xs-12 col-md-3 q-pa-md"
          type="text"
          label="Reference #"
          v-model="initial_value.RefNumber"
        />
        <q-input
          outlined
          class="col-xs-12 col-md-3 q-pa-md"
          type="text"
          label="Payment Reference"
          v-model="initial_value.RefName"
        />
        <q-input
          outlined
          prefix="₱"
          class="col-xs-12 col-md-3 q-pa-md"
          type="number"
          step="any"
          label="Paid Amount"
          v-model="initial_value.payment"
        />
        <q-input
          outlined
          class="col-12 q-pa-md"
          type="textarea"
          label="Remarks"
          v-model="initial_value.Remarks"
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
