import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Sobre from '../views/Sobre.vue'
import Contato from '@/views/Contato.vue'


export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/sobre', component: Sobre },
    { path: '/contato', component: Contato }

  ]
})
