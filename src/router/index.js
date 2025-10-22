// src/router.js
import { createRouter, createWebHistory } from 'vue-router'
import CompanyView from '../views/CompanyView.vue'
import WorkerView from '../views/WorkerView.vue'

const routes = [
  {
    path: '/company',
    name: 'Company',
    component: CompanyView
  },
  {
    path: '/worker',
    name: 'Worker',
    component: WorkerView
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router