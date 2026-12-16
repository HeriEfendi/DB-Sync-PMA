import { createApp } from 'vue';
import App from './App.vue';
import './styles/main.css';
import './styles/theme-light.css';
import { initTheme } from './composables/useTheme.js';

initTheme();
createApp(App).mount('#app');
