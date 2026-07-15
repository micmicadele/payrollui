<script setup>
import CardContainer from "src/components/CardContainer.vue";
import FormDialogVue from "src/components/FormDialog.vue";
import EmployeeSelector from "src/components/Selectors/EmployeeSelector.vue";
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
      <p class="text-subtitle2">Please complete the form</p>
      <div class="row">
        <EmployeeSelector
          :data="initial_value"
          :custom_css="'col-xs-12 col-md-6 q-pa-md'"
          :custom_label="'Employee'"
        />
        <q-input
          outlined
          class="col-xs-12 col-md-6 q-pa-md"
          type="number"
          step="0.1"
          label="Gross"
          v-model="initial_value.gross"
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
