<script lang="ts" setup></script>

<template>
  <div class="layout">
    <PageHeader />
    <main>
      <PageWrapper>
        <slot></slot>
      </PageWrapper>
    </main>
    <!-- <PageFooter /> -->
  </div>
</template>

<style scoped lang="scss">
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

// :deep(.page-footer) {
//   margin-top: auto;
// }
</style>
