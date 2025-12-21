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
                <div class="flex items-center border border-outline rounded-full p-1">
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="highContrastMode" value="off" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                            :class="{ 'bg-secondary-container text-on-secondary-container': highContrastMode === 'off' }"
                        >
                            <span class="material-symbols-outlined mr-2">tonality</span>
                            {{ $t('off') }}
                        </span>
                    </label>
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="highContrastMode" value="on" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                            :class="{ 'bg-secondary-container text-on-secondary-container': highContrastMode === 'on' }"
                        >
                            <span class="material-symbols-outlined mr-2">contrast</span>
                            {{ $t('on') }}
                        </span>
                    </label>
                </div>
            </div>

            <!-- Input Mode Setting -->
            <div class="p-4 bg-surface-container-low rounded-2xl">
                <label class="flex items-center text-lg font-medium text-on-surface-variant mb-4">
                    <span class="material-symbols-outlined mr-2">tune</span>
                    {{ t('inputMode') }}
                </label>
                <div class="flex items-center border border-outline rounded-full p-1">
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="inputMode" value="mask" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                            :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'mask' }"
                        >
                            <span class="material-symbols-outlined mr-2">edit_note</span>
                            {{ $t('mask') }}
                        </span>
                    </label>
                    <label class="relative flex-1 text-center cursor-pointer">
                        <input type="radio" v-model="inputMode" value="blocks" class="sr-only" />
                        <span
                            class="flex justify-center items-center px-4 py-1 rounded-full transition text-sm"
                            :class="{ 'bg-secondary-container text-on-secondary-container': inputMode === 'blocks' }"
                        >
                            <span class="material-symbols-outlined mr-2">grid_view</span>
                            {{ $t('blocks') }}
                        </span>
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
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useTheme } from '../composables/useTheme';
import { useInputMode } from '../composables/useInputMode';
import LanguageSwitcher from './LanguageSwitcher.vue';

const { t } = useI18n();
const { theme, highContrast } = useTheme();
const { isBlockMode, updateValue } = useInputMode();
const isLocalhost = computed(() => window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const highContrastMode = computed({
  get: () => highContrast.value ? 'on' : 'off',
  set: (val) => {
    highContrast.value = val === 'on';
  }
});

const inputMode = computed({
  get: () => isBlockMode.value ? 'blocks' : 'mask',
  set: (val) => {
    updateValue(val === 'blocks');
  }
});
</script>
