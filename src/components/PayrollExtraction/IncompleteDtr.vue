<script setup>
import { toRefs, ref } from "vue";

const props = defineProps({
  data: Object,
});

const { data: propsData } = toRefs(props);
</script>
<template>
  <q-dialog v-model="propsData.show">
    <q-card>
      <q-card-section>
        <div
          class="row q-pa-xs justify-center text-black text-weight-bolder text-h6"
        >
          The following Employees have
          {{
            propsData.type == 1
              ? ` incomplete count of days`
              : ` less than zero salary`
          }}.
        </div>

        <div class="row q-pa-xs" v-for="dt in propsData.rows" :key="dt.EmpID">
          <q-chip color="light-gray">
            <q-avatar rounded icon="cancel"> </q-avatar>
            {{ dt.EmpID + " - " + dt.Wname }}
          </q-chip>
        </div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
