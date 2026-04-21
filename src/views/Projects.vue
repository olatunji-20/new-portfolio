<template>
    <div>
        <Navbar />
        <main class="w-full my-20 mx-auto px-8 md:px-16 py-8 max-w-7xl">
            <!-- Header Section -->
            <div class="text-center mb-16">
                <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Sample Projects</h1>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                    A collection of web applications and platforms I've built using Vue.js, Nuxt.js, and modern web
                    technologies
                </p>
            </div>

            <!-- Projects Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                <!-- TIPSY-AI Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://tipsyai.com" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/tipsy-ai.png" alt="TipsyAI"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">TIPSY AI</h3>
                        <p class="text-gray-600 mb-4 text-sm">Built with Vue.js, TipsyAI offers an interactive user
                            experience with modern web technologies and seamless AI
                            integration to provide intelligent solutions and recommendations.</p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Artificial
                                Intelligence</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Figma</span>
                        </div>
                        <button type="button" @click="showPrivateRepoToast('tipsy')"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </button>
                        <div v-if="privateRepoToast.tipsy"
                            class="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 shadow-xs transition-all duration-300"
                            role="status" aria-live="polite">
                            <span class="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber-500"></span>
                            <p>the github repository for this project is private</p>
                        </div>
                    </div>
                </div>

                <!-- EKOZ Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://myekoz.com" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/ekoz.png" alt="EKOZ"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">EKOZ</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            A modern business website focused on clean presentation, responsive design, and a smooth
                            browsing experience for users.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Responsive Design</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Composition API</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Artificial
                                Intelligence</span>
                        </div>
                        <button type="button" @click="showPrivateRepoToast('ekoz')"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </button>
                        <div v-if="privateRepoToast.ekoz"
                            class="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 shadow-xs transition-all duration-300"
                            role="status" aria-live="polite">
                            <span class="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-amber-500"></span>
                            <p>the github repository for this project is private</p>
                        </div>
                    </div>
                </div>

                <!-- SYNC WEB Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://sync-web-ebon.vercel.app/" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/sync-web.png" alt="Sync Web"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">SYNC WEB</h3>
                        <p class="text-gray-600 mb-4 text-sm">A modern web application built for smooth real-time
                            collaboration and a clean user experience, with responsive layouts and intuitive workflows.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Composition API</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue Router</span>
                        </div>
                        <a href="https://github.com/olatunji-20/sync-web.git" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- CONTROL SHIELD Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://control-shield-front-end.vercel.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/control-shield.png" alt="Control Shield"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">CONTROL SHIELD</h3>
                        <p class="text-gray-600 mb-4 text-sm">Built with Nuxt.js, Control Shield provides robust
                            security
                            solutions with an intuitive interface for managing and safeguarding systems against threats.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Nuxt.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Cybersecurity</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Figma</span>
                        </div>
                        <a href="https://github.com/olatunji-20/control-shield" target="_blank"
                            rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- EXCLUSIVE Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://exclusive-commerce.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/exclusive.png" alt="Exclusive"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">EXCLUSIVE</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            An e-commerce platform I created with Vue.js. I used several Vue.js libraries to bring
                            this
                            Figma design to life.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">E-commerce</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Figma</span>
                        </div>
                        <a href="https://github.com/olatunji-20/exclusive" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- GDLive Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://gdbeta.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/gdlive.png" alt="GDLive"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">GDLive</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            A web application I developed from a Figma design I came across online. I created it with
                            Vue.js and the help of several Vue.js libraries such as PINIA, VUE-ROUTER and AOS for
                            on-scroll animations.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Pinia</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue Router</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">AOS</span>
                        </div>
                        <a href="https://github.com/olatunji-20/gdlive" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- DELOG Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://delog-plus.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/delog-plus.png" alt="DELOG"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">DELOG</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            A logistics company website. Got the Figma design from a job post on Upwork and brought it
                            to life with Vue.js 3.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js 3</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Logistics</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Figma</span>
                        </div>
                        <a href="https://github.com/olatunji-20/delog" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- FURNITUR Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://furnitur-interior.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/furnitur.png" alt="FURNITUR"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">FURNITUR</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            I built the FURNITUR e-commerce website with Nuxt.js 3. Got the Figma design from the Figma
                            community and I brought it to life.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Nuxt.js 3</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">E-commerce</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Figma</span>
                        </div>
                        <a href="https://github.com/olatunji-20/furnitur" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- JASPER-NFT Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://jasper-nft.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/jasper-nft.png" alt="Nefa"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">JASPER-NFT</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            I built the JASPER-NFT Landing page with Vue.js 3. Got the Figma design from a friend and I
                            brought it to life.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Vue.js 3</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">NFT</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Landing Page</span>
                        </div>
                        <a href="https://github.com/olatunji-20/nefa" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- CFC-SCHOOL Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://cfcschool.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/cfc.png" alt="CFC-SCHOOL"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">CFC-SCHOOL</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            An online global school community which helps students to be productive. It helps students
                            stay motivated.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Education</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Community</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Web App</span>
                        </div>
                        <a href="https://github.com/olatunji-20/cfc-school" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- LOVESPORTS Project -->
                <div
                    class="bg-gray-50 rounded-lg overflow-hidden border border-gray-200 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 group">
                    <div>
                        <a href="https://lovesports.netlify.app" target="_blank" rel="noopener noreferrer"
                            class="h-48 bg-white flex items-center justify-center overflow-hidden">
                            <div
                                class="w-full h-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                                <img src="/project-images/lovesport.png" alt="LOVESPORTS"
                                    class="object-cover w-full h-full hover:scale-105 transition-all duration-300">
                            </div>
                        </a>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">LOVESPORTS</h3>
                        <p class="text-gray-600 mb-4 text-sm">
                            An online e-commerce platform which enables customers place order for different kinds of
                            sportswear and equipment.
                        </p>
                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">E-commerce</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Sports</span>
                            <span class="px-2 py-1 bg-primary/20 text-primary text-xs rounded">Shopping</span>
                        </div>
                        <a href="https://github.com/olatunji-20/sports" target="_blank" rel="noopener noreferrer"
                            class="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            View Repo
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14">
                                </path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import { reactive } from 'vue';
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';

const privateRepoToast = reactive({
    tipsy: false,
    ekoz: false
});

const privateRepoTimeouts = {};

function showPrivateRepoToast(project) {
    privateRepoToast[project] = true;

    if (privateRepoTimeouts[project]) {
        clearTimeout(privateRepoTimeouts[project]);
    }

    privateRepoTimeouts[project] = setTimeout(() => {
        privateRepoToast[project] = false;
    }, 2500);
}
</script>