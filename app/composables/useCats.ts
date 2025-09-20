// composables/useCats.ts

export function useCats() {
  const images = ref<string[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const hasMore = ref(true);
  const sentinel = ref<HTMLDivElement | null>(null); 

  let observer: IntersectionObserver | null = null;

  async function fetchCats(count: number) {
    if (loading.value || !hasMore.value) return;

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

  function setupObserver() {
    if (!sentinel.value) return;

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !loading.value && hasMore.value) {
            fetchCats(3);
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
    setupObserver();
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  return {
    images,
    loading,
    error,
    hasMore,
    fetchCats,
    sentinel, 
  };
}
