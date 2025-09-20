<script lang="ts" setup></script>

<template>
  <header class="site-header">
    <PageWrapper>
      <h1 class="site-header__title">Тестовое задание</h1>
      <nav class="site-header__nav">
        <NuxtLink to="/" class="site-header__link">Главная</NuxtLink>
        <NuxtLink to="/sticky" class="site-header__link">Стикер</NuxtLink>
      </nav>
    </PageWrapper>
  </header>
</template>

<style scoped lang="scss">
.site-header {
  div {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  &__nav {
    display: flex;
    gap: 0.5rem;
  }
}
</style>
