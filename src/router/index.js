import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '../views/Homepage.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import Projects from '../views/Projects.vue'
import Services from '../views/Services.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'Homepage',
            component: Homepage
        },
        {
            path: '/about',
            name: 'About',
            component: About
        },
        {
            path: '/contact',
            name: 'Contact',
            component: Contact
        },
        {
            path: '/projects',
            name: 'Projects',
            component: Projects
        },
        {
            path: '/services',
            name: 'Services',
            component: Services
        }
    ],
    scrollBehavior(stand, homepage, savedPosition) {
        if (savedPosition) {
            return savedPosition
        }
        return {
            top: 0,
            left: 0,
            behavior: 'smooth'
        }
    }
})
export default router