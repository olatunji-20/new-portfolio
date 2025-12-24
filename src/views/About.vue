<template>
    <div>
        <Navbar />
        <main class="w-full my-20 mx-auto px-8 md:px-16 py-8 max-w-7xl">
            <!-- Header Section -->
            <div class="text-center mb-16">
                <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Me</h1>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                    Get to know more about my background, passion, and what drives me as a developer
                </p>
            </div>

            <!-- Main Content -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-start">
                <!-- Profile Image -->
                <div class="flex justify-center lg:justify-start">
                    <div class="relative">
                        <div class="absolute inset-0 bg-primary/20 rounded-full blur-2xl transform scale-110"></div>
                        <img src="/tunji.jpg" alt="Falana Sheriff Olatunji"
                            class="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-primary/30 shadow-2xl" />
                    </div>
                </div>

                <!-- About Me Content -->
                <div class="space-y-6">
                    <div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
                        <h2 class="text-2xl font-semibold text-gray-800 mb-4">Who I Am</h2>
                        <div class="space-y-4 text-gray-600 leading-relaxed">
                            <p>
                                Sheriff is a graduate of Pure and Applied Mathematics from the Prestigious Federal
                                University of Agriculture, Abeokuta (FUNAAB).
                            </p>
                            <p>
                                I am a forward-thinking individual with great passion for learning outside the box,
                                picking up new knowledge, innovating stuffs and exchanging ideas with smart and
                                ambitious individuals.
                            </p>
                            <p>
                                In summary, I say I'm a hardworking and industrious individual with a practical vision
                                of success looking to build my brand and grow my career as a freelance Vue.js Developer.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- What I Do Section -->
            <div class="bg-gray-50 rounded-lg p-8 md:p-12 border border-gray-200 mb-16">
                <h2 class="text-3xl font-semibold text-gray-800 mb-8 text-center">What I Do</h2>
                <div class="space-y-6 text-gray-600 leading-relaxed max-w-4xl mx-auto">
                    <p class="text-lg">
                        Ever since I wrote my first "Hello World" in those HTML tags, my aim has been to make sure I
                        develop as much as possible fully-functional and visually-appealing web applications.
                    </p>
                    <p>
                        So far, it's been possible through the use of CSS frameworks (Tailwind CSS) and other JavaScript
                        frontend frameworks (Vue.js) so as to beautify and add functionality to the webpages.
                    </p>
                    <p>
                        Well-structured Databases have also been built for storing website's data using MongoDB and
                        PostgreSQL on the server-side applications with the help of the Express.js framework on the
                        Node.js platform.
                    </p>
                </div>
            </div>

            <!-- Skills & Education -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <!-- Education -->
                <div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
                    <div class="flex items-center gap-4 mb-6">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253">
                                </path>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-semibold text-gray-800">Education</h3>
                    </div>
                    <div class="space-y-4">
                        <div>
                            <h4 class="text-lg font-semibold text-gray-800 mb-2">Pure and Applied Mathematics</h4>
                            <p class="text-gray-600">Federal University of Agriculture, Abeokuta (FUNAAB)</p>
                        </div>
                    </div>
                </div>

                <!-- Core Technologies -->
                <div class="bg-gray-50 rounded-lg p-8 border border-gray-200">
                    <div class="flex items-center gap-4 mb-6">
                        <div class="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                            <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                            </svg>
                        </div>
                        <h3 class="text-2xl font-semibold text-gray-800">Core Technologies</h3>
                    </div>
                    <div class="space-y-3">
                        <div class="flex items-center gap-3">
                            <span class="text-primary">•</span>
                            <span class="text-gray-600">Vue.js & Nuxt.js</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-primary">•</span>
                            <span class="text-gray-600">Node.js & Express.js</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-primary">•</span>
                            <span class="text-gray-600">MongoDB & PostgreSQL</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-primary">•</span>
                            <span class="text-gray-600">Tailwind CSS</span>
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-primary">•</span>
                            <span class="text-gray-600">JavaScript & TypeScript</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';
</script>