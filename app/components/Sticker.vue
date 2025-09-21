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

const pawRotate = computed(() => isScrollingDown.value ? '0deg' : '180deg')
const hoverRotateLeft = computed(() => isScrollingDown.value ? '10deg' : '-10deg')
const hoverRotateRight = computed(() => isScrollingDown.value ? '-10deg' : '10deg')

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
        '--rotateX': pawRotate,
        '--hoverRotate': hoverRotateLeft
      }"
    />
    <img
      src="~/assets/images/pawprint-svgrepo-com.svg"
      alt="catPaws"
      class="paw paw--right"
      :style="{
        '--translateY': `${rightTranslateY}px`,
        '--rotateX': pawRotate,
        '--hoverRotate': hoverRotateRight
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
  

  &:hover {
    .paw--left {
      transform: translateX(-5px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg)) rotate(var(--hoverRotate, 10deg)) scale(1.15);
    }

    .paw--right {
      transform: translateX(5px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg)) rotate(var(--hoverRotate, -10deg)) scale(1.15);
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
  transition: transform 0.2s ease-out;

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