<script lang="ts" setup>
const { images, loading, error, sentinel, observerActive } = useCats();

const loadedCount = ref(0);

function onLoaded() {
  loadedCount.value++;
}

watch(loadedCount, (newVal) => {
  if (newVal === images.value.length && images.value.length > 0) {
    observerActive.value = true;
  }
});
</script>

<template>
  <div class="sticky-page">
    <h2 class="sticky-page__heading">Бесконечная галерея котов</h2>

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <CatBlock v-for="(img, index) in images" :key="index" :imageUrl="img" @loaded="onLoaded" :index="index" />

    <div ref="sentinel" class="sentinel" aria-hidden="true"></div>

    <div v-if="loading" class="loading">Загружаем ещё котиков...</div>

    <Sticker :catCount="images.length" />
  </div>
</template>

<style scoped lang="scss">
.sticky-page {
    position: relative;
    background-image: url(~/assets/images/road.png);
    background-size: 100%;
    &__heading {
        text-align: center;
        background-color: color('white');
    }
}
</style>
