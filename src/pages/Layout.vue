<script setup lang="ts">
    import LogoBehance from '@/components/LogoBehance.vue';
    import { Instagram, Linkedin } from 'lucide-vue-next';

</script>


<template>
    <div class="grid grid-rows-[auto_1fr_auto] min-h-screen">
        <header class="fixed top-0 w-full h-15 md:h-10  bg-[#ECECEC] flex items-center px-5 z-50">
            <div class="flex justify-between w-full items-center">
                <RouterLink to="/" class="text-sm md:text-xs font-bold hover:text-[#324FCD]">
                    SOFÍA VACAS T.
                </RouterLink>    

                <div class="flex gap-8 text-sm md:text-xs font-semibold">
                    <RouterLink to="/projects" active-class="font-bold text-[#324FCD]" class="hover:text-[#324FCD]">Projects</RouterLink>
                    <RouterLink to="/about" active-class="font-bold text-[#324FCD]" class="hover:text-[#324FCD]">About</RouterLink>
                    <RouterLink to="/contact" active-class="font-bold text-[#324FCD]" class="hover:text-[#324FCD]">Contact</RouterLink>
                </div>
            </div>
        </header>

        <main class="min-h-screen w-full flex flex-col">
            <RouterView /> 
        </main>

        <footer class="fixed bottom-0 w-full h-10 bg-[#ECECEC] flex items-center px-5">
                <div class="w-full flex items-center justify-between text-sm md:text-xs">
                    <div>
                        <a href="mailto:svactol@bbaa.upv.es" class="hover:underline hover:text-[#324FCD]">svactol@bbaa.upv.es</a>
                    </div>
                    <div class="hidden sm:block">© 2026 Sofía Vacas T. - Valencia, Spain</div>
                    <div class="flex gap-4 items-center">
                        <LogoBehance estilus="w-5 h-5 text hover:text-[#324FCD]"/>
                        <Instagram class="w-5 h-5 hover:text-[#324FCD]"/>
                        <Linkedin class="w-5 h-5 hover:text-[#324FCD]"/>
                    </div>
                </div>
        </footer>
    </div>
</template>


<style scoped>

</style>