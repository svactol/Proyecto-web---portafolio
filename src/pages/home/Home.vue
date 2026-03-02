<script lang="ts" setup>
    import HomeCarrus from '@/components/HomeCarrus.vue';

    interface Tema {
        image: string
        word: string
    }

    const slides: Tema[] = [
        { image: '/images/home/de.png', word: 'Diseño Editorial' },
        { image: '/images/home/dg.png', word: 'Diseño Gráfico' },
        { image: '/images/home/foto.png', word: 'Fotografía' },
        { image: '/images/home/ilu.png', word: 'Ilustración' },
        { image: '/images/home/tipo.png', word: 'Tipografía' },
    ]
</script>

<template>
    <nav class="fixed top-0 left-0 w-full h-10 bg-gray-50 z-50 flex items-center px-5">
        <div class="flex justify-between w-full items-center">
            <RouterLink
                to="/"
                class="text-xs font-semibold tracking-wide"
            >
                SOFÍA VACAS T.
            </RouterLink>

            <div class="flex gap-8 text-xs font-semibold tracking-wider">
                <RouterLink to="/projects">Projects</RouterLink>
                <RouterLink to="/about">About</RouterLink>
                <RouterLink to="/contact">Contact</RouterLink>
            </div>
        </div>
    </nav>

    <HomeCarrus :slides="slides" />

    <footer clas="h-10 bg-white flex items-center justify-center px-6 md:px-16">
        <p class="text-xs">
            © 2026 Sofía Vacas T. - All rights reserved
        </p>
    </footer>
</template>

<style scoped>

</style>