<script lang="ts" setup>
defineProps<{
  catCount: number;
}>();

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
    <div class="sticker__counter">
      <p>Загружено котов: {{ catCount }}</p>
    </div>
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
  right: 10%;
  top: 50%;
  z-index: 2;
  cursor: pointer;
  transform: translateY(-50%);

  .paw {
  width: 1.2rem;
  height: 1.2rem;
  transform-origin: center;
  transition: transform 0.2s ease-out;

  &--left {
    transform: translateX(-2px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg));
  }

  &--right {
    transform: translateX(2px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg));
  }

  
}

  &:hover {
    .paw--left {
      transform: translateX(-5px) translateY(var(--translateY, 0px)) rotate(var(--rotateX, 0deg)) rotate(var(--hoverRotate, 10deg)) scale(1.15);
    }

    .paw--right {
      transform: translateX(5px) translateY(var(--translateY, 0px))
        rotate(var(--rotateX, 0deg)) rotate(var(--hoverRotate, -10deg))
        scale(1.15);
    }

    .sticker__counter {
        opacity: 1;
        transform: translateX(-110%) scale(1);
    }
  }
  .sticker__counter {
  position: absolute;
  transform: translateY(-50%) translateX(25px) scale(0.8);
  opacity: 0;
  background: rgba(255, 255, 255, 0.95);
  color: color("black");
  border-radius: 0.5rem;
  padding: 0 0.4rem ;
  white-space: nowrap;
  transition: all 0.3s ease-out;
  pointer-events: none;
}
  @include respond-to(md) {
    right: 12%;
     .paw {
        width: 1.8rem;
        height: 1.8rem;
    }
  }
  @include respond-to(lg) {
    .sticker__counter {
        padding: 0.5rem;
    }
    .paw {
        width: 2.6rem;
        height: 2.6rem;
    }
  }
  @include respond-to(xl) {
    left: calc(50% + 29rem);
    .paw {
        width: 3.2rem;
        height: 3.2rem;
    }
  }
}
</style>