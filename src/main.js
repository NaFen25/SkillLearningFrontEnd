import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useAuthStore } from './store/useAuthStore' 
import PrimeVue from 'primevue/config'
// import 'primevue/resources/themes/aura-light-green/theme.css' // Choose a theme
// import 'primevue/resources/primevue.min.css'
// import 'primeicons/primeicons.css'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)

// 🛡 Add global navigation guard *after* creating pinia
router.beforeEach((to, from, next) => {
  const userStore = useAuthStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

app.use(PrimeVue)
app.use(router)
app.mount('#app')

