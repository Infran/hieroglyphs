<template>
    <div class="flex h-screen bg-background text-on-background">
        <Sidebar />
        <main :class="['flex-1 overflow-y-auto p-4 md:p-8 transition-all duration-300 ease-in-out', isCollapsed ? 'ml-16' : 'ml-64']">
            <div class="max-w-4xl mx-auto">
                <router-view />
            </div>
        </main>
    </div>
</template>

<script setup>
import Sidebar from "./components/Sidebar.vue";
import { useTheme } from "./composables/useTheme";
import { useInputMode } from "./composables/useInputMode";
import { useSidebarState } from "./composables/useSidebarState";

const { isCollapsed } = useSidebarState();

useTheme();
useInputMode();
</script>
