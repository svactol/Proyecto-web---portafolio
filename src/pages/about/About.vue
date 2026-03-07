<script setup lang="ts">
import { ref } from 'vue';


const imgAbout = ref<string>('about1.png')
</script>


<template>
    <div class="flex flex-col lg:flex-row lg:gap-16 lg:justify-center md:items-center w-full md:mx-auto py-20 gap-8 px-5 md:px-20">
        <div class="flex flex-col gap-4 lg:text-left w-full lg:w-1/2">
            <h1 class="font-bold text-2xl lg:text-5xl mb-3 text-[#1733B9]">
                About me
            </h1>

            <p class="mb-3 lg:max-w-xl">
            Hi! I'm a Design and Creative Technologies student and an ecuadorian based in Valencia, Spain. 
            I'm curious about how ideas turn into visuals and how design shapes the way people experience information, stories, and digital spaces. I enjoy experimenting, learning new tools, and bringing ideas to life.
            </p>
            
            <p class="font-medium italic text-[#1733B9] mb-3">Constantly growing through the process of making.</p>
            
        </div>
        
        <figure class="flex justify-center min-w-min h-100 lg:h-125">
            <img 
            class="object-contain h-full w-auto rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            :src="`/images/about/${ imgAbout }`" 
            alt=""
            @mouseenter="imgAbout='about2.png'"
            @mouseleave="imgAbout='about1.png'"
            >
        </figure>
    </div>
</template>


<style scoped>

</style>