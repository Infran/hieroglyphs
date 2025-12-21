import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import i18n from './i18n'
import router from './router'
import { maskito } from '@maskito/vue'

createApp(App).use(i18n).use(router).directive('maskito', maskito).mount('#app')
