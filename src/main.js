import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
// import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import App from './App.vue'

// Add these 👇
import router from './router'
import { createPinia } from 'pinia'

const app = createApp(App)

// use plugins
app.use(createPinia())
app.use(router)

app.mount('#app')
