<template>
    <aside class="w-64 bg-surface text-on-surface flex flex-col border-r border-outline">
        <div class="h-16 flex items-center justify-center">
            <h1 class="text-xl font-bold text-on-surface">{{ t('hieroglyphs') }}</h1>
        </div>
        <nav class="flex-1 px-4 space-y-2">
            <router-link
                v-for="item in menuItems"
                :key="item.name"
                :to="item.path"
                class="flex items-center px-4 py-2 text-base font-medium rounded-full hover:bg-surface-variant hover:text-on-surface-variant"
                active-class="bg-primary-container text-on-primary-container hover:bg-surface-variant hover:text-on-surface-variant"
            >
                <span class="material-symbols-outlined mr-2">{{ item.icon }}</span>
                {{ t(item.name) }}
            </router-link>
        </nav>
        <div class="p-4">
            <router-link
                :to="settingsItem.path"
                class="flex items-center px-4 py-2 text-base font-medium rounded-full hover:bg-surface-variant hover:text-on-surface-variant"
                active-class="bg-primary-container text-on-primary-container hover:bg-surface-variant hover:text-on-surface-variant"
            >
                <span class="material-symbols-outlined mr-2">{{ settingsItem.icon }}</span>
                {{ t(settingsItem.name) }}
            </router-link>
        </div>
    </aside>
</template>

<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

const menuItems = [
    { name: 'home', path: '/', icon: 'home' },
    { name: 'cpf', path: '/cpf', icon: 'person' },
    { name: 'cnpj', path: '/cnpj', icon: 'business' },
];

const settingsItem = { name: 'settings', path: '/settings', icon: 'settings' };
</script>
