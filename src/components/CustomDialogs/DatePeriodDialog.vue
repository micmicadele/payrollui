<script setup>
import { toRefs, reactive } from "vue";
import CardContainer from "../CardContainer.vue";

const props = defineProps({
  dialog: Object,
});

const { dialog: data } = toRefs(props);
</script>
<template>
  <!--Confirmation Dialog-->
  <q-dialog v-model="data.show" persistent>
    <CardContainer>
      <q-card-section class="row items-center justify-center text-center">
        <div class="col">
          <span class="q-ml-sm text-h6">{{ data.title }}</span>
        </div>
      </q-card-section>
      <div class="row">
        <q-input
          class="col-xs-12 col-md-6 q-pa-md"
          label="Start Date"
          outlined
          v-model="data.data.start_date"
        >
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy
                cover
                transition-show="scale"
                transition-hide="scale"
              >
                <q-date v-model="data.data.start_date" mask="YYYY-MM-DD">
                  <div class="row items-center justify-end">
                    <q-btn v-close-popup label="Close" color="primary" flat />
                  </div>
                </q-date>
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
        <q-input
          class="col-xs-12 col-md-6 q-pa-md"
          label="End Date"
          outlined
          v-model="data.data.end_date"
        >
          <template v-slot:append>
            <q-icon name="event" class="cursor-pointer">
              <q-popup-proxy
                cover
                transition-show="scale"
                transition-hide="scale"
              >
                <q-date v-model="data.data.end_date" mask="YYYY-MM-DD">
                  <div class="row items-center justify-end">
                    <q-btn v-close-popup label="Close" color="primary" flat />
                  </div>
                </q-date>
              </q-popup-proxy>
            </q-icon>
          </template>
        </q-input>
        <q-card-actions class="col-12" align="right">
          <q-btn
            :disable="data.state"
            dense
            flat
            label="Cancel"
            color="red"
            v-close-popup
            @click="() => (data.show = !data.show)"
          />
          <q-btn
            :disable="data.data.start_date == '' || data.state"
            dense
            flat
            label="Generate"
            color="primary"
            @click="data.action"
          />
        </q-card-actions>
      </div>
    </CardContainer>
  </q-dialog>
</template>
