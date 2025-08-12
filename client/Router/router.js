import { createRouter, createWebHistory } from 'vue-router'


import Adversary from "../src/components/Adversary.vue"

const routes = [
    
        {
        path: "/Adversary",
        name: "Adversary",
        component: Adversary
    }

]


const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router