import { ref, onMounted, watch } from 'vue';

export function useSidebarState() {
  const isCollapsed = ref(false);

  // Load state from localStorage on mount
  onMounted(() => {
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState !== null) {
      isCollapsed.value = JSON.parse(savedState);
    }
  });

  // Watch for changes and save to localStorage
  watch(isCollapsed, (newValue) => {
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newValue));
  });

  const toggleSidebar = () => {
    isCollapsed.value = !isCollapsed.value;
  };

  return {
    isCollapsed,
    toggleSidebar,
  };
}
