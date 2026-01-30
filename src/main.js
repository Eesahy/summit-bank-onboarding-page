import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'   // <-- import router

const app = createApp(App)
app.use(router)                 // <-- register router
app.mount('#app')
