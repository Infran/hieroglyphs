<template>
    <aside :class="['flex flex-col bg-surface-container text-on-surface-container border-r border-outline transition-all duration-300', isCollapsed ? 'w-20' : 'w-64']">
        <!-- Header -->
        <div class="h-16">
            <div v-if="isCollapsed" class="flex-1 flex flex-col items-center justify-between p-2">
              <button  @click="toggleSidebar" class="flex items-center rounded-full transition-colors duration-200 flex-col w-12 h-12 justify-center hover:bg-surface-container-high hover:text-on-surface-variant">
                  <span class="material-symbols-outlined text-9xl text-primary">token</span>
              </button>
            </div>
            <div v-else class="w-full h-full flex-1 flex items-center justify-between px-4">
                <div class="flex items-center">
                    <span class="material-symbols-outlined text-3xl text-primary">token</span>
                    <h1 class="text-xl font-bold ml-2">{{ t('hieroglyphs') }}</h1>
                </div>
                <div class="py-4 px-2">
                    <button @click="toggleSidebar" class="flex items-center rounded-full transition-colors duration-200 flex-col w-10 h-10 justify-center hover:bg-surface-container-high hover:text-on-surface-variant">
                        <span class="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </div>
        </div>

        <!-- Main Navigation -->
        <nav class="flex-1 flex flex-col items-center space-y-2 py-4 px-2">
            <router-link
                v-for="item in mainNavigationItems"
                :key="item.name"
                :to="item.path"
                :class="[
                    'flex items-center rounded-full transition-colors duration-200',
                    isCollapsed ? 'flex-col w-12 h-12 justify-center' : 'w-full h-12 px-4 justify-start',
                    {
                        'bg-primary-container text-on-primary-container': $route.path === item.path,
                        'hover:bg-surface-container-high hover:text-on-surface-variant': $route.path !== item.path,
                    }
                ]"
            >
                <span class="material-symbols-outlined">
                    {{ item.icon }}
                </span>
                <span :class="['text-sm', { 'hidden': isCollapsed, 'ml-2': !isCollapsed }]">
                    {{ t(item.name) }}
                </span>
            </router-link>
        </nav>

        <!-- Footer Navigation -->
        <div class="py-4 px-2">
            <router-link
                :to="settingsItem.path"
                :key="settingsItem.name"
                :class="[
                    'flex items-center rounded-full transition-all duration-200',
                    isCollapsed ? 'h-12 w-12 mx-auto justify-center' : 'h-12 px-4 justify-start',
                    {
                        'bg-primary-container text-on-primary-container': $route.path === settingsItem.path,
                        'hover:bg-surface-container-high hover:text-on-surface-variant': $route.path !== settingsItem.path,
                    }
                ]"
            >
                <span class="material-symbols-outlined">
                    {{ settingsItem.icon }}
                </span>
                <span v-if="!isCollapsed" :class="['text-sm', { 'ml-2': !isCollapsed }]">
                    {{ t(settingsItem.name) }}
                </span>
            </router-link>
        </div>
    </aside>
</template>

<script setup>
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';
import { useSidebarState } from '../composables/useSidebarState';

const { t } = useI18n();
const route = useRoute();
const { isCollapsed, toggleSidebar } = useSidebarState();

const mainNavigationItems = [
    { name: 'home', path: '/', icon: 'home' },
    { name: 'cpf', path: '/cpf', icon: 'person' },
    { name: 'cnpj', path: '/cnpj', icon: 'business' },
];
const settingsItem = { name: 'settings', path: '/settings', icon: 'settings' };

</script>
