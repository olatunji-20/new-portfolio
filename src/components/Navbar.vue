<template>
        <nav class="w-full bg-white border-b border-gray-200 shadow-sm relative">
                <!-- Main Navbar -->
                <div class="w-full px-4 md:px-8 lg:px-16 py-4 md:py-8 flex justify-between items-center">
                        <div class="flex items-center gap-4 md:gap-8">
                                <!-- Logo Container -->
                                <router-link to="/" class="flex items-center gap-0 hover:opacity-80 transition-opacity">
                                        <div class="logo-container flex items-center justify-center">
                                                <img src="/sheriff-logo.svg" alt="Sheriff-Logo"
                                                        class="w-10 h-10 md:w-20 md:h-20">
                                                <h1
                                                        class="text-md md:text-xl font-semibold text-primary -ml-2 md:-ml-3">
                                                        Sheriff
                                                        Falana
                                                </h1>
                                        </div>
                                </router-link>

                        </div>

                        <!-- Desktop Navigation Links -->
                        <div class="hidden md:flex items-center gap-4">
                                <router-link to="/"
                                        class="text-primary px-3 py-2 transition-all duration-300 cursor-pointer hover:text-gray-700 font-medium">Home</router-link>
                                <router-link to="/about"
                                        class="text-primary px-3 py-2 transition-all duration-300 cursor-pointer hover:text-gray-700 font-medium">About</router-link>
                                <router-link to="/projects"
                                        class="text-primary px-3 py-2 transition-all duration-300 cursor-pointer hover:text-gray-700 font-medium">Projects</router-link>
                                <router-link to="/services"
                                        class="text-primary px-3 py-2 transition-all duration-300 cursor-pointer hover:text-gray-700 font-medium">Services</router-link>
                                <router-link to="/contact"
                                        class="text-primary px-3 py-2 transition-all duration-300 cursor-pointer hover:text-gray-700 font-medium">Contact</router-link>
                        </div>
                        <!-- Desktop Download Resume Button -->
                        <button @click="downloadResume"
                                class="hidden md:block bg-primary text-white font-bold rounded-lg border border-primary px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary/90 hover:shadow-md">
                                Download Resume
                        </button>

                        <!-- Mobile Hamburger Menu Button -->
                        <button @click="toggleMobileMenu"
                                class="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                                aria-label="Toggle menu">
                                <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M4 6h16M4 12h16M4 18h16"></path>
                                </svg>
                                <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                                d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                        </button>
                </div>

                <!-- Mobile Menu -->
                <div v-if="isMobileMenuOpen" class="md:hidden border-t border-gray-200 bg-white">
                        <div class="flex flex-col px-4 py-4 space-y-2">
                                <router-link to="/" @click="closeMobileMenu">
                                        <button
                                                class="w-full text-left text-gray-700 rounded-lg border border-gray-300 px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary hover:text-white hover:border-primary">
                                                Home
                                        </button>
                                </router-link>
                                <router-link to="/about" @click="closeMobileMenu">
                                        <button
                                                class="w-full text-left text-gray-700 rounded-lg border border-gray-300 px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary hover:text-white hover:border-primary">
                                                About
                                        </button>
                                </router-link>
                                <router-link to="/projects" @click="closeMobileMenu">
                                        <button
                                                class="w-full text-left text-gray-700 rounded-lg border border-gray-300 px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary hover:text-white hover:border-primary">
                                                Projects
                                        </button>
                                </router-link>
                                <router-link to="/services" @click="closeMobileMenu">
                                        <button
                                                class="w-full text-left text-gray-700 rounded-lg border border-gray-300 px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary hover:text-white hover:border-primary">
                                                Services
                                        </button>
                                </router-link>
                                <router-link to="/contact" @click="closeMobileMenu">
                                        <button
                                                class="w-full text-left text-gray-700 rounded-lg border border-gray-300 px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary hover:text-white hover:border-primary">
                                                Contact
                                        </button>
                                </router-link>
                                <button @click="downloadResume(); closeMobileMenu();"
                                        class="w-full bg-primary text-white font-bold rounded-lg border border-primary px-4 py-2 transition-all duration-300 cursor-pointer hover:bg-primary/90 hover:shadow-md mt-2">
                                        Download Resume
                                </button>
                        </div>
                </div>
        </nav>
</template>

<script setup>
import { ref } from 'vue';

const isMobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
        isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
        isMobileMenuOpen.value = false;
};

const downloadResume = async () => {
        try {
                // Fetch the PDF file from the public folder
                const response = await fetch('/resume/SHERIFF_FALANA.pdf');
                if (!response.ok) {
                        throw new Error('Failed to download resume');
                }

                // Convert response to blob
                const resumeBlob = await response.blob();

                // Create a blob URL for opening in a new tab
                const resumeUrl = URL.createObjectURL(resumeBlob);

                // Open the PDF in a new tab
                window.open(resumeUrl, '_blank');

                // Trigger download by creating a temporary anchor element
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = 'SHERIFF_FALANA_RESUME.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                // Clean up the blob URL after a delay to allow download to start
                setTimeout(() => {
                        URL.revokeObjectURL(resumeUrl);
                }, 100);
        } catch (error) {
                console.error('Error downloading resume:', error);
                alert('Error downloading resume. Please try again later.');
        }
};
</script>

<style scoped>
.logo-container {
        min-width: 40px;
        height: 40px;
}

@media (min-width: 768px) {
        .logo-container {
                min-width: 50px;
                height: 50px;
        }
}

/* Active route styling */
.router-link-active {
        color: #A9582B !important;
        /* red-600 */
}
</style>