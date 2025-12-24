<template>
    <div>
        <Navbar />
        <main class="w-full my-20 mx-auto px-8 md:px-16 py-8 max-w-7xl">
            <!-- Header Section -->
            <div class="text-center mb-16">
                <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">My Services</h1>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                    Comprehensive full-stack development solutions using Vue.js and Node.js to bring your ideas to life
                </p>
            </div>

            <!-- Services Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <!-- Frontend Development -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Frontend Development</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        Build responsive, interactive user interfaces using Vue.js 3, Nuxt.js, and modern frontend
                        libraries including Pinia, Vue Router, and AOS animations.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Vue.js 3 & Nuxt.js 3
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Responsive Design
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Component Architecture
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            State Management (Pinia)
                        </li>
                    </ul>
                </div>

                <!-- Backend Development -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Backend Development</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        Develop robust server-side applications with Node.js, RESTful APIs, database integration, and
                        secure authentication systems.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Node.js & Express
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            RESTful API Development
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Database Design & Integration
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Authentication & Authorization
                        </li>
                    </ul>
                </div>

                <!-- Full-Stack Solutions -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Full-Stack Solutions</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        End-to-end web application development from concept to deployment, ensuring seamless integration
                        between frontend and backend.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Complete Web Applications
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            System Architecture
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            API Integration
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Deployment & DevOps
                        </li>
                    </ul>
                </div>

                <!-- E-Commerce Development -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">E-Commerce Platforms</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        Create feature-rich online stores with shopping carts, payment integration, inventory
                        management, and order processing systems.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Shopping Cart Systems
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Payment Gateway Integration
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Product Management
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Order Processing
                        </li>
                    </ul>
                </div>

                <!-- UI/UX Implementation -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">UI/UX Implementation</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        Transform Figma designs into pixel-perfect, interactive web applications with smooth animations
                        and modern user experiences.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Figma to Code Conversion
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Pixel-Perfect Implementation
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Interactive Animations
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Modern UI Components
                        </li>
                    </ul>
                </div>

                <!-- Web Application Development -->
                <div
                    class="bg-white rounded-lg p-6 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
                    <div class="mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                            </svg>
                        </div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">Web Application Development</h3>
                    </div>
                    <p class="text-gray-600 mb-4">
                        Build scalable web applications for businesses, communities, and organizations with custom
                        features and functionality.
                    </p>
                    <ul class="text-sm text-gray-600 space-y-2">
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Custom Web Applications
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Business Solutions
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Community Platforms
                        </li>
                        <li class="flex items-center gap-2">
                            <span class="text-primary">✓</span>
                            Scalable Architecture
                        </li>
                    </ul>
                </div>
            </div>

            <!-- Additional Services Section -->
            <div class="bg-white rounded-lg p-8 border border-gray-200 mb-16">
                <h2 class="text-2xl font-semibold text-gray-800 mb-6">Additional Services</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="flex items-start gap-4">
                        <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                            <span class="text-primary text-lg">⚡</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Performance Optimization</h3>
                            <p class="text-gray-600 text-sm">Optimize application performance, loading times, and user
                                experience for better engagement.</p>
                        </div>
                    </div>
                    <div class="flex items-start gap-4">
                        <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                            <span class="text-primary text-lg">🔧</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Code Maintenance & Updates</h3>
                            <p class="text-gray-600 text-sm">Ongoing support, bug fixes, feature additions, and keeping
                                your application up-to-date.</p>
                        </div>
                    </div>
                    <div class="flex items-start gap-4">
                        <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                            <span class="text-primary text-lg">📱</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Responsive Design</h3>
                            <p class="text-gray-600 text-sm">Ensure your application works flawlessly across all devices
                                - desktop, tablet, and mobile.</p>
                        </div>
                    </div>
                    <div class="flex items-start gap-4">
                        <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                            <span class="text-primary text-lg">🚀</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-2">Deployment & Hosting</h3>
                            <p class="text-gray-600 text-sm">Deploy your application to production with proper
                                configuration and hosting setup.</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Call to Action -->
            <!-- <div
                class="text-center bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg p-8 border border-primary/30">
                <h2 class="text-2xl font-semibold text-gray-800 mb-4">Ready to Start Your Project?</h2>
                <p class="text-gray-600 mb-6 max-w-2xl mx-auto">
                    Let's discuss how I can help bring your vision to life with modern, scalable web solutions.
                </p>
                <router-link to="/contact">
                    <button
                        class="bg-primary text-gray-800 font-semibold rounded-lg px-8 py-3 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50">
                        Get In Touch
                    </button>
                </router-link>
            </div> -->
        </main>
        <Footer />
    </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
</script>