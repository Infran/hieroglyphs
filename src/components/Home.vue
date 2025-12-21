<script setup>
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<template>
    <div class="p-4">
        <h1 class="text-4xl font-bold text-on-surface mb-2">{{ t('hieroglyphs') }}</h1>
        <p class="text-lg text-on-surface-variant mb-8">
            {{ t('home.description') }}
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <router-link
                to="/cpf"
                class="flex items-center p-6 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-colors"
            >
                <span class="material-symbols-outlined text-4xl text-primary mr-4">person</span>
                <div>
                    <h2 class="text-2xl font-bold text-on-surface-variant mb-2">{{ t('cpfDecipher') }}</h2>
                    <p class="text-on-surface-variant">{{ t('home.description.cpf') }}</p>
                </div>
            </router-link>

            <router-link
                to="/cnpj"
                class="flex items-center p-6 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-colors"
            >
                <span class="material-symbols-outlined text-4xl text-primary mr-4">business</span>
                <div>
                    <h2 class="text-2xl font-bold text-on-surface-variant mb-2">{{ t('cnpjDecipher') }}</h2>
                    <p class="text-on-surface-variant">{{ t('home.description.cnpj') }}</p>
                </div>
            </router-link>
        </div>
    </div>
</template>
