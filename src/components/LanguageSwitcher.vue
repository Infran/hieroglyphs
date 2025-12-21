<template>
    <div class="relative" ref="dropdown">
        <button
            @click="isOpen = !isOpen"
            class="flex items-center justify-between w-full py-2 px-4 rounded-full bg-surface-container-high shadow-sm focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200"
        >
            <span class="flex items-center">
                <span class="text-2xl">{{ selectedLanguage.flag }}</span>
                <span class="ml-3 text-on-surface-variant">{{ selectedLanguage.name }}</span>
            </span>
            <span class="material-symbols-outlined text-on-surface-variant">arrow_drop_down</span>
        </button>
        <div
            v-if="isOpen"
            class="absolute w-full mt-1 bg-surface-container-high rounded-lg shadow-lg z-10 py-1"
        >
            <ul>
                <li
                    v-for="language in languages"
                    :key="language.code"
                    @click="selectLanguage(language)"
                    class="flex items-center p-3 cursor-pointer hover:bg-surface-container-low transition-colors duration-200 rounded-md mx-1 my-1"
                >
                    <span class="text-2xl">{{ language.flag }}</span>
                    <span class="ml-3 text-on-surface-variant">{{ language.name }}</span>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { languages } from '../config/languages';

const { locale } = useI18n();
const isOpen = ref(false);
const dropdown = ref(null);

const selectedLanguage = computed(() => {
    return languages.find((lang) => lang.code === locale.value) || languages[0];
});

const selectLanguage = (language) => {
    locale.value = language.code;
    isOpen.value = false;
};

const closeDropdown = (event) => {
    if (dropdown.value && !dropdown.value.contains(event.target)) {
        isOpen.value = false;
    }
};

onMounted(() => {
    document.addEventListener('click', closeDropdown);
});

onUnmounted(() => {
    document.removeEventListener('click', closeDropdown);
});
</script>
