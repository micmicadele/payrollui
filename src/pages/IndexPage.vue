<template>
  <PageWrapper>
    <PageTitle />
  </PageWrapper>
</template>

<script>
import PageTitle from "src/components/PageTitle.vue";
import PageWrapper from "src/components/PageWrapper.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "IndexPage",
  components: { PageWrapper, PageTitle },
});
</script>
