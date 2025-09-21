export function useCats() {
  const images = ref<string[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const sentinel = ref<HTMLDivElement | null>(null);
  const observerActive = ref(false);

  let observer: IntersectionObserver | null = null;
  let debounceTimer: number | null = null;

  async function fetchCats(count: number) {
    if (loading.value) return;

    loading.value = true;
    error.value = null;

    try {
      const newImages: string[] = [];
      for (let i = 0; i < count; i++) {
        const response = await $fetch<{ url: string }>(
          "https://cataas.com/cat?json=true"
        );
        newImages.push(response.url);
      }
      images.value.push(...newImages);
    } catch (err) {
      console.error("Failed to fetch cats:", err);
      error.value = "Не удалось загрузить котиков";
    } finally {
      loading.value = false;
    }
  }

  function debouncedFetchCats(count: number, delay: number = 300) {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    debounceTimer = window.setTimeout(() => {
      fetchCats(count);
    }, delay);
  }

  function setupObserver() {
    if (!sentinel.value) return;

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loading.value && observerActive.value) {
            debouncedFetchCats(3, 500); 
          }
        });
      },
      {
        rootMargin: "100px",
        threshold: 0.1,
      }
    );

    observer.observe(sentinel.value);
  }

  onMounted(async () => {
    await fetchCats(3);

    await nextTick();

    setupObserver();
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
  });

  return {
    images,
    loading,
    error,
    sentinel,
    observerActive,
  };
}
