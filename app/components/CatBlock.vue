<script lang="ts" setup>
defineProps<{
  imageUrl: string;
  index: number
}>();

defineEmits<{
  loaded: [];
}>();
</script>

<template>
  <div class="cat-block">
    <p>Вот вам красивая картинка с котом № {{ index + 1 }}</p>
    <img :src="imageUrl" alt="Cat image" @load="$emit('loaded')" />
  </div>
</template>

<style scoped lang="scss">
.cat-block {
  margin: 1.25rem 0;
  text-align: left;
  width: 70%;
  p {
    text-align: left;
  }
  img {
    height: auto;
    width: 100%;
    border-radius: 0.5rem;
  }
}
</style>
