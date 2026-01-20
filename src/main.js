import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'
import { createPinia } from 'pinia'
import TeaCatalog from '@/views/TeaCatalog.vue'
import TeaCart from '@/views/TeaCart.vue'
import FavoritesTea from './views/FavoritesTea.vue'
import LastOrders from './views/LastOrders.vue'
import AboutUs from '@/views/AboutUs.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App)
const pinia = createPinia()
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'AboutUs', component: AboutUs },
    { path: '/catalog', name: 'Catalog', component: TeaCatalog },
    { path: '/cart', name: 'Cart', component: TeaCart },
    { path: '/favorites', name: 'Favorites', component: FavoritesTea },
    { path: '/lastOrders', name: 'LastOrders', component: LastOrders },
  ],
})

app.component('TeaCatalog', TeaCatalog)
app.use(router)
app.use(ElementPlus)
app.use(pinia)
app.mount('#app')
