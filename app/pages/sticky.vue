<script lang="ts" setup>
const { images, loading, error, sentinel } = useCats();
</script>

<template>
  <div>
    <h2>Бесконечная галерея котов</h2>

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div class="cat-grid">
      <CatBlock v-for="(img, index) in images" :key="index" :imageUrl="img" />

      <div ref="sentinel" class="sentinel" aria-hidden="true"></div>
    </div>

    <div v-if="loading" class="loading">Загружаем ещё котиков...</div>
  </div>
</template>

<style scoped lang="scss">
.sticky-page {
}
</style>
