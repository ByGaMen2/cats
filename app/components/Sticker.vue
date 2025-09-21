<script lang="ts" setup>

const scrollY = ref(0)
const lastScrollY = ref(0)
const isScrollingDown = ref(true)

const handleScroll = () => {
  const currentScrollY = window.scrollY
  isScrollingDown.value = currentScrollY > lastScrollY.value
  lastScrollY.value = currentScrollY
  scrollY.value = currentScrollY
}

const leftTranslateY = computed(() => {
  const base = Math.sin(scrollY.value * 0.01) * 10
  return isScrollingDown.value ? base : -base
})

const rightTranslateY = computed(() => {
  const base = Math.sin(scrollY.value * 0.01 + Math.PI) * 10
  return isScrollingDown.value ? base : -base
})

const pawRotateX = computed(() => isScrollingDown.value ? '0deg' : '180deg')

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="sticker">
    <img
      src="~/assets/images/pawprint-svgrepo-com.svg"
      alt="catPaws"
      class="paw paw--left"
      :style="{
        '--translateY': `${leftTranslateY}px`,
        '--rotateX': pawRotateX
      }"
    />
    <img
      src="~/assets/images/pawprint-svgrepo-com.svg"
      alt="catPaws"
      class="paw paw--right"
      :style="{
        '--translateY': `${rightTranslateY}px`,
        '--rotateX': pawRotateX
      }"
    />
  </div>
</template>

<style scoped lang="scss">
.sticker {
  position: fixed;
  right: 5%;
  top: 50%;
  z-index: 2;
  cursor: pointer;
  transform: translateY(-50%);
  
  transition: transform 0.2s ease;

  &:hover {
    .paw--left {
      transform: translateX(-8px) translateY(var(--translateY, 0px)) rotateX(var(--rotateX, 0deg)) rotate(10deg);
    }

    .paw--right {
      transform: translateX(8px) translateY(var(--translateY, 0px)) rotateX(var(--rotateX, 0deg)) rotate(-10deg);
    }
  }

  @include respond-to(lg) {
    right: 20%;
  }
}

.paw {
  width: 2.1rem;
  height: 2.1rem;
  transform-origin: center;
  transition: transform 0.2s ease;

  &--left {
    transform: translateX(-5px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg));
  }

  &--right {
    transform: translateX(5px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg));
  }

  @include respond-to(lg) {
    width: 4.2rem;
    height: 4.2rem;
  }
}
</style>