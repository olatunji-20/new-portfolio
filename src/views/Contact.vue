<template>
    <div>
        <Navbar />
        <main class="w-full my-20 mx-auto px-8 md:px-16 py-8 max-w-7xl">
            <!-- Header Section -->
            <div class="text-center mb-16">
                <h1 class="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Get In Touch</h1>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">
                    I'm just a click away.
                </p>
                <p class="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
                    Have a project in mind or want to collaborate? Feel free to reach out through any of the channels
                    below.
                </p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                <!-- Contact Form -->
                <div class="bg-white rounded-lg p-8 border border-gray-200">
                    <h2 class="text-2xl font-semibold text-gray-800 mb-6">Send me a message</h2>
                    <form @submit.prevent="handleSubmit" class="space-y-6">
                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-600 mb-2">Name</label>
                            <input type="text" id="name" v-model="form.name" required
                                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                placeholder="Your name" />
                        </div>
                        <div>
                            <label for="email" class="block text-sm font-medium text-gray-600 mb-2">Email</label>
                            <input type="email" id="email" v-model="form.email" required
                                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                placeholder="your.email@example.com" />
                        </div>
                        <div>
                            <label for="subject" class="block text-sm font-medium text-gray-600 mb-2">Subject</label>
                            <input type="text" id="subject" v-model="form.subject" required
                                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                                placeholder="What's this about?" />
                        </div>
                        <div>
                            <label for="message" class="block text-sm font-medium text-gray-600 mb-2">Message</label>
                            <textarea id="message" v-model="form.message" required rows="6"
                                class="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                placeholder="Tell me about your project or inquiry..."></textarea>
                        </div>
                        <button type="submit" :disabled="isSubmitting"
                            class="w-full bg-primary text-white cursor-pointer font-semibold rounded-lg px-6 py-3 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                            <span v-if="isSubmitting" class="animate-spin">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15">
                                    </path>
                                </svg>
                            </span>
                            <span>{{ isSubmitting ? 'Sending...' : 'Send Message' }}</span>
                        </button>
                        <div v-if="submitStatus.message"
                            :class="submitStatus.type === 'success' ? 'text-green-600' : 'text-red-600'"
                            class="text-sm mt-2 text-center">
                            {{ submitStatus.message }}
                        </div>
                    </form>
                </div>

                <!-- Contact Information -->
                <div class="space-y-8">
                    <!-- Social Media Links -->
                    <div class="bg-white rounded-lg p-8 border border-gray-200">
                        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Connect with me</h2>
                        <div class="grid grid-cols-2 gap-4">
                            <a href="https://github.com/olatunji-20" target="_blank" rel="noopener noreferrer"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">GitHub</span>
                            </a>

                            <a href="https://www.linkedin.com/in/falana-sheriff-16767b1b9" target="_blank"
                                rel="noopener noreferrer"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">LinkedIn</span>
                            </a>

                            <a href="https://x.com/Olatunji_20" target="_blank" rel="noopener noreferrer"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">Twitter/X</span>
                            </a>

                            <a href="https://wa.me/+2348065840255" target="_blank" rel="noopener noreferrer"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">WhatsApp</span>
                            </a>

                            <a href="https://www.upwork.com/freelancers/~012ab2846e57b8d152" target="_blank"
                                rel="noopener noreferrer"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary"
                                        viewBox="0 0 32 32">
                                        <path fill="currentColor"
                                            d="M24.75 17.542c-1.469 0-2.849-.62-4.099-1.635l.302-1.432l.01-.057c.276-1.521 1.13-4.078 3.786-4.078a3.605 3.605 0 0 1 3.604 3.604a3.605 3.605 0 0 1-3.604 3.599zm0-10.849c-3.385 0-6.016 2.198-7.083 5.818c-1.625-2.443-2.865-5.38-3.583-7.854h-3.646v9.484a3.403 3.403 0 0 1-3.396 3.396a3.406 3.406 0 0 1-3.396-3.396V4.657H0v9.484c0 3.885 3.161 7.068 7.042 7.068c3.885 0 7.042-3.182 7.042-7.068v-1.589c.708 1.474 1.578 2.974 2.635 4.297l-2.234 10.495h3.729l1.62-7.615c1.417.906 3.047 1.479 4.917 1.479c4 0 7.25-3.271 7.25-7.266c0-4-3.25-7.25-7.25-7.25z" />
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">Upwork</span>
                            </a>

                            <a target="_blank" href="mailto:falanasheriffdeen@gmail.com"
                                class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary hover:bg-white transition-all duration-300 group">
                                <div
                                    class="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                                    <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor"
                                        viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z">
                                        </path>
                                    </svg>
                                </div>
                                <span class="text-gray-800 font-medium">Email</span>
                            </a>
                        </div>
                    </div>

                    <!-- Resume Download -->
                    <div class="bg-white rounded-lg p-8 border border-gray-200">
                        <h2 class="text-2xl font-semibold text-gray-800 mb-4">View Resume</h2>
                        <p class="text-gray-600 mb-6">
                            Download my resume to learn more about my experience, skills, and qualifications.
                        </p>
                        <button @click="downloadResume"
                            class="w-full bg-primary text-white cursor-pointer font-semibold rounded-lg px-6 py-3 transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center gap-2">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z">
                                </path>
                            </svg>
                            Download Resume
                        </button>
                    </div>
                </div>
            </div>
        </main>
        <Footer />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import emailjs from '@emailjs/browser';
import Navbar from '@/components/Navbar.vue';
import Footer from '@/components/Footer.vue';

// EmailJS Configuration
// Replace these with your actual EmailJS credentials
// Get them from: https://www.emailjs.com/
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

const form = ref({
    name: '',
    email: '',
    subject: '',
    message: ''
});

const isSubmitting = ref(false);
const submitStatus = ref({
    type: '', // 'success' or 'error'
    message: ''
});

const handleSubmit = async () => {
    // Validate form
    if (!form.value.name || !form.value.email || !form.value.subject || !form.value.message) {
        submitStatus.value = {
            type: 'error',
            message: 'Please fill in all fields.'
        };
        setTimeout(() => {
            submitStatus.value.message = '';
        }, 5000);
        return;
    }

    isSubmitting.value = true;
    submitStatus.value = { type: '', message: '' };

    try {
        // Send email using EmailJS
        const templateParams = {
            from_name: form.value.name,
            from_email: form.value.email,
            subject: form.value.subject,
            message: form.value.message,
            to_email: 'your-email@example.com' // Your email address
        };

        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            templateParams,
            EMAILJS_PUBLIC_KEY
        );

        // Success
        submitStatus.value = {
            type: 'success',
            message: 'Thank you for your message! I will get back to you soon.'
        };

        // Reset form
        form.value = {
            name: '',
            email: '',
            subject: '',
            message: ''
        };

        // Clear success message after 5 seconds
        setTimeout(() => {
            submitStatus.value.message = '';
        }, 5000);

    } catch (error) {
        console.error('EmailJS Error:', error);
        submitStatus.value = {
            type: 'error',
            message: 'Sorry, there was an error sending your message. Please try again or contact me directly via email.'
        };

        // Clear error message after 5 seconds
        setTimeout(() => {
            submitStatus.value.message = '';
        }, 5000);
    } finally {
        isSubmitting.value = false;
    }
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