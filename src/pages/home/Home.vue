<script lang="ts" setup>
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

    <section class="relative h-screen w-full overflow-hidden">

    </section>

    <footer clas="h-10 bg-white flex items-center justify-center px-6 md:px-16">
        <p class="text-xs">
            © 2026 Sofía Vacas T. - All rights reserved
        </p>
    </footer>
</template>

<style scoped>

</style>