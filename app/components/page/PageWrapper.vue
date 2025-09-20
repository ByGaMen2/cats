<script lang="ts" setup></script>

<template>
  <div class="page-wrapper">
    <slot></slot>
  </div>
</template>

<style scoped lang="scss">
.page-wrapper {
  width: 100%;
  margin: 0 auto;
  padding: 1rem;

  @include respond-to(sm) {
    padding: 1.5rem;
  }

  @include respond-to(md) {
    padding: 2rem;
  }

  @include respond-to(lg) {
    max-width: 1440px;
  }
}
</style>
