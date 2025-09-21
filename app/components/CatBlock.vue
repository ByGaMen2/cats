<script lang="ts" setup>
defineProps<{
  imageUrl: string;
}>();

defineEmits<{
  loaded: [];
}>();
</script>

<template>
  <div class="cat-block">
    <p>Вот вам красивая картинка с котом</p>
    <img :src="imageUrl" alt="Cat image" @load="$emit('loaded')" />
  </div>
</template>

<style scoped lang="scss">
.cat-block {
  margin: 1.25rem 0;
  text-align: left;
  width: 70%;
  p {
    text-align: center;
  }
  img {
    height: auto;
    width: 100%;
    border-radius: 0.5rem;
  }
}
</style>
