<script lang="ts" setup>
interface Props {
  imageUrl: string;
}

defineProps<Props>();
</script>

<template>
  <div class="cat-block">
    <img :src="imageUrl" alt="Cat image" />
    <p>Вот вам красивая картинка с котом</p>
  </div>
</template>

<style scoped lang="scss">
.cat-block {
  margin: 1.25rem 0;
  text-align: left;
  width: 60%;

  img {
    width: 100%;
    border-radius: 0.5rem;
    
  }
  @include respond-to(lg) {
    width: 70%;
    img {
        height: 100%;
    }
  }
}
</style>
