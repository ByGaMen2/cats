<script lang="ts" setup></script>

<template>
  <div class="layout">
    <PageHeader />
    <main>
      <PageWrapper>
        <slot></slot>
      </PageWrapper>
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout {
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
