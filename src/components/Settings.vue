<template>
    <div class="p-4">
        <h2 class="text-3xl font-bold text-on-surface mb-6">{{ t('settings') }}</h2>

        <div class="space-y-8 max-w-md">
            <!-- Language Setting -->
            <div class="p-4 bg-surface-container-low rounded-2xl">
                <label class="flex items-center text-lg font-medium text-on-surface-variant mb-4">
                    <span class="material-symbols-outlined mr-2">language</span>
                    {{ t('language') }}
                </label>
                <LanguageSwitcher />
            </div>

            <!-- Theme Setting -->
            <div class="p-4 bg-surface-container-low rounded-2xl">
                <label class="flex items-center text-lg font-medium text-on-surface-variant mb-4">
                    <span class="material-symbols-outlined mr-2">contrast</span>
                    {{ t('theme') }}
                </label>
                <div class="flex items-center border border-outline rounded-full p-1">
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="theme" value="system" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-2 rounded-full transition"
                            :class="{ 'bg-secondary-container text-on-secondary-container': theme === 'system' }"
                        >
                            <span class="material-symbols-outlined mr-2">brightness_auto</span>
                            {{ t('system') }}
                        </span>
                    </label>
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="theme" value="light" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-2 rounded-full transition"
                            :class="{ 'bg-secondary-container text-on-secondary-container': theme === 'light' }"
                        >
                            <span class="material-symbols-outlined mr-2">light_mode</span>
                            {{ t('light') }}
                        </span>
                    </label>
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="theme" value="dark" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-2 rounded-full transition"
                            :class="{ 'bg-secondary-container text-on-secondary-container': theme === 'dark' }"
                        >
                            <span class="material-symbols-outlined mr-2">dark_mode</span>
                            {{ t('dark') }}
                        </span>
                    </label>
                </div>
            </div>

            <!-- High Contrast Setting -->
            <div class="p-4 bg-surface-container-low rounded-2xl">
                <label class="flex items-center text-lg font-medium text-on-surface-variant mb-4">
                    <span class="material-symbols-outlined mr-2">invert_colors</span>
                    {{ t('highContrast') }}
                </label>
                <div class="flex items-center justify-between">
                    <span class="text-on-surface-variant">{{ t('enableHighContrast') }}</span>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" v-model="highContrast" class="sr-only peer">
                        <div
                            class="w-11 h-6 bg-surface rounded-full peer peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-focus dark:peer-focus:ring-primary-dark-focus peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-surface-container-low  after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"
                        ></div>
                    </label>
                </div>
            </div>
        </div>

        <!-- Dev only -->
        <div v-if="isLocalhost" class="mt-8 p-4 bg-surface-container-low rounded-2xl max-w-md">
            <h3 class="text-lg font-medium text-on-surface-variant mb-4">Developer Options</h3>
            <router-link to="/palette-examples" class="text-primary hover:underline flex items-center">
                <span class="material-symbols-outlined mr-2">palette</span>
                View Palette Examples
            </router-link>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useTheme } from '../composables/useTheme';
import LanguageSwitcher from './LanguageSwitcher.vue';

const { t } = useI18n();
const { theme, highContrast } = useTheme();
const isLocalhost = computed(() => window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
</script>
