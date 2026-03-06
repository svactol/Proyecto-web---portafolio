<script lang="ts" setup>
import LogoBehance from '@/components/LogoBehance.vue';
import { Instagram, Linkedin } from 'lucide-vue-next';


</script>

<template>
    <div class="min-h-screen flex flex-col">
        <nav class="fixed top-0 w-full h-10 bg-gray-50 flex items-center px-5 z-50">
            <div class="flex justify-between w-full items-center">
                <RouterLink
                    to="/"
                    class="text-xs font-bold hover:text-blue-700"
                >
                    SOFÍA VACAS T.
                </RouterLink>    

                <div class="flex gap-8 text-xs font-semibold">
                    <RouterLink to="/projects" class="hover:text-blue-700">Projects</RouterLink>
                    <RouterLink to="/about" class="hover:text-blue-700">About</RouterLink>
                    <RouterLink to="/contact" class="hover:text-blue-700">Contact</RouterLink>
                </div>
            </div>
        </nav>

        <section class="flex items-center justify-center">
            <img 
                src="/images/home/portada.png" 
                alt="Sofía Vacas Portfolio"
                class="w-max h-max object-contain">
        </section>

        <footer class="h-10 bg-gray-50 flex items-center px-5 z-50">
            <div class="w-full flex items-center justify-between text-xs">
                <div>
                    <a href="mailto:svactol@bbaa.upv.es" class="hover:underline hover:text-blue-800">svactol@bbaa.upv.es</a>
                </div>
                <div>© 2026 Sofía Vacas T. - Valencia, Spain</div>
                <div class="flex gap-4 items-center">
                    <LogoBehance estilus="w-5 h-5 text:black hover:text-blue-700"/>
                    <Instagram class="w-5 h-5 hover:text-blue-700"/>
                    <Linkedin class="w-5 h-5 hover:text-blue-700"/>
                </div>
            </div>
        </footer>
    </div>
</template>

<style scoped>

</style>