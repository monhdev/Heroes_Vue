import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
       {
      path: '/',
      name: 'inicio',
      component: () => import('../views/NewView.vue')
    },

       {
      path: '/new',
      name: 'new',
      component: () => import('../views/NewView.vue')
    },

    {
      path: '/api',
      name: 'api',
      component: () => import('../views/NewView.vue')
    },

    {
      path: '/single/:charId',
      name: 'single',
      props: true,
      component: () => import('../views/CharactersView.vue')
    },


  ]
})

export default router
