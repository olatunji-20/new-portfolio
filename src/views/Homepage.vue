<template>
    <div>
        <Navbar />
        <main class="w-full">
            <!-- Hero Section -->
            <section
                class="relative min-h-screen flex items-center justify-center px-8 md:px-16 py-20 overflow-hidden bg-linear-to-br from-gray-50 via-white to-gray-100">
                <!-- Background Gradient -->
                <div class="absolute inset-0 bg-linear-to-br from-white via-gray-50 to-white"></div>
                <div
                    class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(73,159,164,0.1),transparent_50%)]">
                </div>

                <div class="relative z-10 max-w-7xl mx-auto w-full">
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <!-- Left Side - Content -->
                        <div class="text-center lg:text-left space-y-8">
                            <div class="space-y-4">
                                <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 leading-tight">
                                    <span class="block">
                                        <span>{{ displayedText1 }}</span>
                                        <span v-if="isTyping1 || !typingComplete1" class="typing-cursor">|</span>
                                    </span>
                                    <span class="block text-primary">
                                        <span>{{ displayedText2 }}</span>
                                        <span v-if="isTyping2 || !typingComplete2" class="typing-cursor">|</span>
                                    </span>
                                </h1>
                                <div class="text-2xl md:text-3xl text-gray-600 font-medium">
                                    <span class="inline-block">MEVN Stack</span>
                                    <span class="mx-2 text-primary">•</span>
                                    <span class="inline-block">Full Stack Developer</span>
                                </div>
                            </div>

                            <p class="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                                Transforming ideas into powerful, scalable web applications using MongoDB, Express.js,
                                Vue.js, and Node.js.
                                Passionate about creating seamless user experiences and robust backend systems.
                            </p>

                            <div class="flex flex-wrap gap-4 justify-center lg:justify-start">
                                <router-link to="/projects">
                                    <button
                                        class="bg-primary text-white cursor-pointer font-semibold rounded-lg px-8 py-4 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transform hover:scale-105">
                                        View My Work
                                    </button>
                                </router-link>
                                <router-link to="/contact">
                                    <button
                                        class="bg-transparent border-2 border-primary text-primary cursor-pointer font-semibold rounded-lg px-8 py-4 transition-all duration-300 hover:bg-primary/10 hover:shadow-lg hover:shadow-primary/20 transform hover:scale-105">
                                        Get In Touch
                                    </button>
                                </router-link>
                            </div>
                        </div>

                        <!-- Right Side - Profile Image -->
                        <div class="flex justify-center lg:justify-end">
                            <div class="relative">
                                <div
                                    class="absolute inset-0 bg-primary/30 rounded-full blur-3xl transform scale-150 animate-pulse">
                                </div>
                                <div class="relative">
                                    <div
                                        class="absolute -inset-4 bg-linear-to-r from-primary/20 via-primary/40 to-primary/20 rounded-full animate-spin-slow">
                                    </div>
                                    <img src="/tunji.jpg" alt="Falana Sheriff Olatunji - MEVN Full Stack Developer"
                                        class="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-primary/50 shadow-2xl transform hover:scale-105 transition-transform duration-300" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- MEVN Stack Showcase -->
            <section class="py-20 px-8 md:px-16 bg-white">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">MEVN Stack Expertise</h2>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                            Mastery of the complete MEVN technology stack for building modern, full-stack applications
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <!-- MongoDB -->
                        <div
                            class="bg-gray-50 rounded-lg p-8 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-2">
                            <div
                                class="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 mx-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-primary"
                                    viewBox="0 0 32 32"><!-- Icon from CoreUI Brands by creativeLabs Łukasz Holeczek - https://creativecommons.org/publicdomain/zero/1.0/ -->
                                    <path fill="currentColor"
                                        d="M22.906 12.693c-1.682-7.417-5.656-9.849-6.083-10.781c-.469-.661-.974-1.911-.974-1.911c-.005.026-.005.042-.01.068v.016c0 .021-.005.031-.005.052v.021h-.005v.067h-.005c0 .01 0 .026-.005.031v.031q.001.017-.005.026v.026q.001.025-.005.042v.005a.3.3 0 0 1-.01.068v.01q-.006.007-.005.016v.021h-.005v.031h-.005v.021h-.01v.031h-.005V.61h-.005v.021h-.005v.021h-.005v.021h-.005v.021h-.005V.71h-.005v.021h-.005v.021h-.005c-.005 0-.005.005-.005.005v.01l-.005.01q-.001.016-.01.031c-.005.005-.005.005-.005.01v.01h-.005v.01h-.01v.026h-.01V.88h-.005v.005h-.005v.01h-.005v.016h-.005v.01h-.01v.016h-.005v.01h-.005v.01h-.005v.016h-.005v.01h-.005v.005h-.005v.01h-.01v.016h-.005v.005h-.005v.01h-.005v.016h-.005v.005h-.005v.01h-.005v.005h-.005v.016h-.01v.005h-.005v.01h-.005v.005h-.005v.01h-.005v.01c-.005 0-.005.005-.005.005v.005h-.005l-.016.026s-.01.01-.01.016c-.005 0-.005.005-.005.005v.005h-.005v.005h-.005v.01h-.01v.005h-.005v.005h-.005v.015h-.005v.005h-.005v.005h-.005v.01h-.005v-.01h-.01v.005h-.005v.01h-.005v.01h-.005v.005h-.005v.005h-.005v.005h-.005v.01h-.01v.005h-.005v.01h-.005v.005h-.005v.005h-.005v.016h-.005v.005h-.005v.005h-.005v.005h-.005v.005h-.01v.01h-.005v.005h-.005v.005h-.005v.01h-.005v.005h-.01v.005h-.005v.005h-.005v.01h-.005v.01h-.005v.005h-.005v.005h-.01v.005h-.005v.005h-.005v.01h-.005v.005h-.005v.01h-.005v.005h-.005v.005h-.005v.005h-.005v.005h-.01v.005c-.005 0-.005.005-.005.005l-.005.005l-.005.005v.01h-.005v.005h-.005v.005h-.005v.005h-.005l-.01.01v.005c-.01.005-.01.01-.021.021c0 0-.01.01-.016.01c-.016.01-.036.031-.052.047c-.01.005-.021.016-.031.021q-.031.03-.063.052c-.031.031-.063.052-.099.083h-.005l-.245.214h-.005c-.224.198-.49.453-.792.755l-.026.026c-1.813 1.875-4.672 5.786-4.969 12.104c-.031.521-.026 1.031.005 1.526v.01c.146 2.49.927 4.615 1.906 6.344c.385.688.807 1.313 1.234 1.875c1.469 1.938 2.969 3.089 3.349 3.37c.589 1.359.536 3.703.536 3.703l.859.286s-.177-2.266.068-3.365c.078-.339.255-.63.464-.88c.146-.099.563-.401 1.063-.859c.026-.026.042-.047.063-.073c2.026-1.891 5.813-6.547 4.516-14.13z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">MongoDB</h3>
                            <p class="text-gray-600 text-sm text-center">
                                NoSQL database expertise for flexible, scalable data storage and management
                            </p>
                        </div>

                        <!-- Express.js -->
                        <div
                            class="bg-gray-50 rounded-lg p-8 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-2">
                            <div
                                class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-primary"
                                    fill="currentColor" viewBox="0 0 128 128">
                                    <path
                                        d="M126.67 98.44c-4.56 1.16-7.38.05-9.91-3.75c-5.68-8.51-11.95-16.63-18-24.9c-.78-1.07-1.59-2.12-2.6-3.45C89 76 81.85 85.2 75.14 94.77c-2.4 3.42-4.92 4.91-9.4 3.7l26.92-36.13L67.6 29.71c4.31-.84 7.29-.41 9.93 3.45c5.83 8.52 12.26 16.63 18.67 25.21c6.45-8.55 12.8-16.67 18.8-25.11c2.41-3.42 5-4.72 9.33-3.46c-3.28 4.35-6.49 8.63-9.72 12.88c-4.36 5.73-8.64 11.53-13.16 17.14c-1.61 2-1.35 3.3.09 5.19C109.9 76 118.16 87.1 126.67 98.44M1.33 61.74c.72-3.61 1.2-7.29 2.2-10.83c6-21.43 30.6-30.34 47.5-17.06C60.93 41.64 63.39 52.62 62.9 65H7.1c-.84 22.21 15.15 35.62 35.53 28.78c7.15-2.4 11.36-8 13.47-15c1.07-3.51 2.84-4.06 6.14-3.06c-1.69 8.76-5.52 16.08-13.52 20.66c-12 6.86-29.13 4.64-38.14-4.89C5.26 85.89 3 78.92 2 71.39c-.15-1.2-.46-2.38-.7-3.57q.03-3.04.03-6.08m5.87-1.49h50.43c-.33-16.06-10.33-27.47-24-27.57c-15-.12-25.78 11.02-26.43 27.57" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Express.js</h3>
                            <p class="text-gray-600 text-sm text-center">
                                Fast, unopinionated web framework for building robust RESTful APIs and server
                                applications
                            </p>
                        </div>

                        <!-- Vue.js -->
                        <div
                            class="bg-gray-50 rounded-lg p-8 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-2">
                            <div
                                class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
                                <svg class="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M24 1.61H14.06L12 5.16 9.94 1.61H0L12 22.39 24 1.61zm-3.562 3.235L12 17.403 3.562 4.845h2.303L12 13.588l6.135-8.743h2.303z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Vue.js</h3>
                            <p class="text-gray-600 text-sm text-center">
                                Progressive JavaScript framework for building interactive, component-based user
                                interfaces
                            </p>
                        </div>

                        <!-- Node.js -->
                        <div
                            class="bg-gray-50 rounded-lg p-8 border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 transform hover:-translate-y-2">
                            <div
                                class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6 mx-auto">
                                <svg class="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.792,6.68C3.709,6.729,3.658,6.825,3.658,6.921v10.015c0,0.097,0.052,0.193,0.129,0.24l2.409,1.392 c1.307,0.654,2.105-0.116,2.105-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.455,18.69c-0.649-0.375-1.186-1.263-1.186-2.036V6.921 c0-0.772,0.54-1.659,1.196-2.036l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.658,0.38,1.197,1.266,1.197,2.036 v10.015c0,0.769-0.527,1.659-1.186,2.037l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-3.277c-1.966-0.782-2.857-1.597-2.857-2.727c0-1.055,0.816-1.788,2.179-1.788c1.363,0,1.851,0.389,2.632,1.375 c0.103,0.109,0.256,0.168,0.412,0.168c0.156,0,0.305-0.06,0.411-0.17l0.93-1.035c0.106-0.118,0.163-0.271,0.163-0.426 c0-0.158-0.062-0.302-0.163-0.41c-1.142-1.264-2.851-1.988-4.897-1.988c-2.606,0-4.482,1.681-4.482,4.028 c0,1.925,1.488,2.914,3.872,3.629c1.887,0.646,2.854,1.156,2.854,2.479c0,1.354-1.064,2.095-2.396,2.095 c-1.896,0-2.638-0.529-3.604-1.727c-0.09-0.11-0.231-0.169-0.387-0.169c-0.156,0-0.311,0.062-0.41,0.17l-1.027,1.037 c-0.099,0.105-0.158,0.254-0.155,0.41c0,0.158,0.063,0.305,0.163,0.411c1.425,1.718,3.486,2.535,6.146,2.535 C17.395,18.007,19.099,16.007,19.099,13.993z" />
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-3 text-center">Node.js</h3>
                            <p class="text-gray-600 text-sm text-center">
                                JavaScript runtime for building scalable, high-performance server-side applications
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Skills & Expertise -->
            <section class="py-20 px-8 md:px-16 bg-gray-50">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Skills & Expertise</h2>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                            A comprehensive toolkit for building modern, full-stack web applications
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <!-- Frontend Skills -->
                        <div class="bg-white rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
                                        </path>
                                    </svg>
                                </div>
                                <h3 class="text-2xl font-semibold text-gray-800">Frontend</h3>
                            </div>
                            <ul class="space-y-3">
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Vue.js 3 & Nuxt.js 3</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Pinia & Vuex State Management</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Vue Router & Navigation</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Tailwind CSS & Responsive Design</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Component Architecture</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>AOS Animations & Interactions</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Backend Skills -->
                        <div class="bg-white rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01">
                                        </path>
                                    </svg>
                                </div>
                                <h3 class="text-2xl font-semibold text-gray-800">Backend</h3>
                            </div>
                            <ul class="space-y-3">
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Node.js & Express.js</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>RESTful API Development</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>MongoDB & Mongoose ODM</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>PostgreSQL & Database Design</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Authentication & Authorization</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Server-Side Rendering (SSR)</span>
                                </li>
                            </ul>
                        </div>

                        <!-- Tools & Technologies -->
                        <div class="bg-white rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="flex items-center gap-4 mb-6">
                                <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                                    </svg>
                                </div>
                                <h3 class="text-2xl font-semibold text-gray-800">Tools & More</h3>
                            </div>
                            <ul class="space-y-3">
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Git & Version Control</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Figma to Code Conversion</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Webpack & Vite Build Tools</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Testing & Debugging</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Deployment & DevOps</span>
                                </li>
                                <li class="flex items-center gap-3 text-gray-600">
                                    <span class="text-primary">✓</span>
                                    <span>Performance Optimization</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <!-- What I Do -->
            <section class="py-20 px-8 md:px-16 bg-white">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">What I Do</h2>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                            From concept to deployment, I bring your ideas to life
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="bg-gray-50 rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-semibold text-gray-800 mb-4">Full-Stack Development</h3>
                            <p class="text-gray-600 leading-relaxed">
                                I develop complete web applications from frontend to backend, ensuring seamless
                                integration
                                between user interfaces and server-side logic. My expertise spans the entire MEVN stack,
                                allowing me to build scalable, maintainable applications.
                            </p>
                        </div>

                        <div class="bg-gray-50 rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01">
                                    </path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-semibold text-gray-800 mb-4">UI/UX Implementation</h3>
                            <p class="text-gray-600 leading-relaxed">
                                Transforming Figma designs into pixel-perfect, interactive web experiences. I focus on
                                creating
                                responsive, accessible interfaces with smooth animations and modern design patterns that
                                enhance
                                user engagement.
                            </p>
                        </div>

                        <div class="bg-gray-50 rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-semibold text-gray-800 mb-4">Performance Optimization</h3>
                            <p class="text-gray-600 leading-relaxed">
                                I optimize applications for speed, scalability, and efficiency. From database query
                                optimization
                                to code splitting and lazy loading, I ensure your applications perform at their best.
                            </p>
                        </div>

                        <div class="bg-gray-50 rounded-lg p-8 border border-gray-200 shadow-sm">
                            <div class="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mb-6">
                                <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4">
                                    </path>
                                </svg>
                            </div>
                            <h3 class="text-2xl font-semibold text-gray-800 mb-4">E-Commerce Solutions</h3>
                            <p class="text-gray-600 leading-relaxed">
                                Building robust e-commerce platforms with shopping carts, payment integration, inventory
                                management,
                                and order processing systems. I create secure, user-friendly online stores that drive
                                conversions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Featured Projects Preview -->
            <section class="py-20 px-8 md:px-16 bg-gray-50">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Featured Projects</h2>
                        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                            A glimpse into my recent work and accomplishments
                        </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        <div
                            class="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                            <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-2">EXCLUSIVE</h3>
                            <p class="text-gray-600 text-sm mb-4">E-commerce platform built with Vue.js and modern
                                libraries</p>
                            <router-link to="/projects" class="text-primary hover:text-primary/80 text-sm font-medium">
                                View Project →
                            </router-link>
                        </div>

                        <div
                            class="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                            <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z">
                                    </path>
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-2">GDLive</h3>
                            <p class="text-gray-600 text-sm mb-4">Web application with Vue.js, Pinia, and AOS animations
                            </p>
                            <router-link to="/projects" class="text-primary hover:text-primary/80 text-sm font-medium">
                                View Project →
                            </router-link>
                        </div>

                        <div
                            class="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                            <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
                                    </path>
                                </svg>
                            </div>
                            <h3 class="text-xl font-semibold text-gray-800 mb-2">FURNITUR</h3>
                            <p class="text-gray-600 text-sm mb-4">E-commerce website built with Nuxt.js 3</p>
                            <router-link to="/projects" class="text-primary hover:text-primary/80 text-sm font-medium">
                                View Project →
                            </router-link>
                        </div>
                    </div>

                    <div class="text-center">
                        <router-link to="/projects">
                            <button
                                class="bg-primary text-white cursor-pointer font-semibold rounded-lg px-8 py-4 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transform hover:scale-105">
                                View All Projects
                            </button>
                        </router-link>
                    </div>
                </div>
            </section>

            <!-- Call to Action -->
            <section class="py-20 px-8 md:px-16 bg-linear-to-r from-primary/10 via-primary/20 to-primary/10">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Ready to Build Something Amazing?</h2>
                    <p class="text-xl text-gray-700 mb-8 leading-relaxed">
                        Let's collaborate to turn your vision into a powerful, scalable web application.
                        I'm here to help you succeed.
                    </p>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <router-link to="/contact">
                            <button
                                class="bg-primary text-white cursor-pointer font-semibold rounded-lg px-10 py-4 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transform hover:scale-105">
                                Start a Project
                            </button>
                        </router-link>
                        <router-link to="/services">
                            <button
                                class="bg-transparent border-2 border-primary text-primary cursor-pointer font-semibold rounded-lg px-10 py-4 transition-all duration-300 hover:bg-primary/10 hover:shadow-lg transform hover:scale-105">
                                View Services
                            </button>
                        </router-link>
                    </div>
                </div>
            </section>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';

const displayedText1 = ref('');
const displayedText2 = ref('');
const isTyping1 = ref(false);
const isTyping2 = ref(false);
const typingComplete1 = ref(false);
const typingComplete2 = ref(false);

const fullText1 = "Hi, I'm";
const fullText2 = "Sheriff Falana";

const typeWriter = (text, displayedTextRef, isTypingRef, typingCompleteRef, speed = 100, delay = 0) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            isTypingRef.value = true;
            let index = 0;

            const typeInterval = setInterval(() => {
                if (index < text.length) {
                    displayedTextRef.value += text.charAt(index);
                    index++;
                } else {
                    clearInterval(typeInterval);
                    isTypingRef.value = false;
                    typingCompleteRef.value = true;
                    resolve();
                }
            }, speed);
        }, delay);
    });
};

onMounted(() => {
    // Start typing the first text immediately
    typeWriter(fullText1, displayedText1, isTyping1, typingComplete1, 100, 0)
        .then(() => {
            // Wait a bit before starting the second text
            return typeWriter(fullText2, displayedText2, isTyping2, typingComplete2, 100, 500);
        });
});
</script>

<style scoped>
@keyframes spin-slow {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

.animate-spin-slow {
    animation: spin-slow 20s linear infinite;
}

@keyframes blink {

    0%,
    50% {
        opacity: 1;
    }

    51%,
    100% {
        opacity: 0;
    }
}

.typing-cursor {
    display: inline-block;
    animation: blink 1s infinite;
    font-weight: 300;
    margin-left: 2px;
}
</style>