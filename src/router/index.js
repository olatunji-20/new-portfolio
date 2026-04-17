import { createRouter, createWebHistory } from 'vue-router'
import { applyRouteSeo } from '../utils/seo'

const homepageStructuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sheriff Falana",
    jobTitle: "MEVN Full-Stack Developer",
    description: "Full-stack developer building scalable web applications with Vue.js, Node.js, Express, and MongoDB.",
    url: "/",
    sameAs: [
        "https://github.com/olatunji-20",
        "https://www.linkedin.com/in/falana-sheriff-16767b1b9",
        "https://x.com/Olatunji_20",
        "https://www.upwork.com/freelancers/~012ab2846e57b8d152"
    ]
}

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'Homepage',
            component: () => import('../views/Homepage.vue'),
            meta: {
                title: "Sheriff Falana | MEVN Full-Stack Developer Portfolio",
                description: "Explore Sheriff Falana's portfolio featuring modern MEVN stack web applications, frontend expertise, backend architecture, and full-stack delivery.",
                keywords: "Sheriff Falana, portfolio, MEVN stack developer, Vue.js developer, Node.js developer, full-stack web developer",
                canonicalPath: '/',
                structuredData: homepageStructuredData
            }
        },
        {
            path: '/about',
            name: 'About',
            component: () => import('../views/About.vue'),
            meta: {
                title: "About Sheriff Falana | Full-Stack Developer Background",
                description: "Learn about Sheriff Falana's background, education, and technical experience building reliable full-stack applications with modern JavaScript technologies.",
                keywords: "about Sheriff Falana, developer background, full-stack engineer profile, Vue.js expert",
                canonicalPath: '/about'
            }
        },
        {
            path: '/contact',
            name: 'Contact',
            component: () => import('../views/Contact.vue'),
            meta: {
                title: "Contact Sheriff Falana | Hire a MEVN Developer",
                description: "Get in touch with Sheriff Falana for freelance and contract web development projects across Vue.js, Node.js, APIs, and performance optimization.",
                keywords: "contact Sheriff Falana, hire Vue developer, MEVN freelancer, full-stack contractor",
                canonicalPath: '/contact'
            }
        },
        {
            path: '/projects',
            name: 'Projects',
            component: () => import('../views/Projects.vue'),
            meta: {
                title: "Projects by Sheriff Falana | Vue.js and Nuxt Case Studies",
                description: "Browse selected web projects by Sheriff Falana, including AI, e-commerce, SaaS, and business platforms built with Vue.js, Nuxt, and modern tooling.",
                keywords: "Sheriff Falana projects, Vue.js portfolio projects, Nuxt developer work, case studies",
                canonicalPath: '/projects'
            }
        },
        {
            path: '/services',
            name: 'Services',
            component: () => import('../views/Services.vue'),
            meta: {
                title: "Web Development Services | Sheriff Falana",
                description: "Discover full-stack web development services from Sheriff Falana, including frontend engineering, backend APIs, e-commerce builds, and deployment support.",
                keywords: "web development services, Vue.js services, Node.js API development, e-commerce development",
                canonicalPath: '/services'
            }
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

router.afterEach((to) => {
    applyRouteSeo(to.meta)
})

export default router