<template>
    <div class="flex h-screen bg-background text-on-background">
        <Sidebar />
        <main class="flex-1 p-8 overflow-y-auto">
            <router-view />
        </main>
    </div>
</template>

<script setup>
import Sidebar from "./components/Sidebar.vue";
import { useTheme } from "./composables/useTheme";

useTheme();
</script>
