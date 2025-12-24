import { createApp } from 'vue'
import { createPinia } from 'pinia' // Import Pinia
import App from './App.vue'
import router from './router' // Import Router
import './index.css'

const app = createApp(App)

app.use(createPinia()) // Use Pinia
app.use(router)        // Use Router

app.mount('#app')