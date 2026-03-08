<script setup lang="ts">
import Accordion from '@/components/ui/accordion/Accordion.vue';
import AccordionContent from '@/components/ui/accordion/AccordionContent.vue';
import AccordionItem from '@/components/ui/accordion/AccordionItem.vue';
import AccordionTrigger from '@/components/ui/accordion/AccordionTrigger.vue';
import { ref } from 'vue';


const imgAbout = ref<string>('about1.png')
</script>


<template>
    <div class="flex flex-col lg:flex-row lg:gap-16 lg:justify-center md:items-center w-full md:mx-auto py-20 gap-8 px-5 md:px-20">
        <div class="flex flex-col gap-4 lg:text-left w-full lg:w-1/2">
            <h1 class="font-bold text-2xl lg:text-5xl mb-3 text-[#1733B9]">
                About me
            </h1>

            <p>
                 Hi! I'm a <span class="text-[#1733B9] font-medium">Design and Creative Technologies</span> student and an <span class="text-[#1733B9] font-medium">Ecuadorian</span> based in Valencia, Spain. 
                 I'm curious about how ideas turn into visuals and how design shapes the way people experience information, stories, and digital spaces. I enjoy experimenting, learning new tools, and bringing ideas to life.
            </p>
                  
            <Accordion type="single" collapsible class="w-full">
                <AccordionItem value="education">
                    <AccordionTrigger>Education</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li>Primer item</li>
                            <li>Segundo elemento</li>
                            <li>Tercer elemento</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="technical">
                    <AccordionTrigger>Technical Skills</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li>Adobe Illustrator</li>
                            <li>Adobe Photoshop</li>
                            <li>Adobe InDesign</li>
                            <li>Canva</li>
                            <li>Figma</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="soft">
                    <AccordionTrigger>Soft Skills</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li>Organization and planning</li>
                            <li>Creativity and visual thinking</li>
                            <li>Attention to detail</li>
                            <li>Problem solving</li>
                            <li>Adaptability</li>
                            <li>Team collaboration</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="languages">
                    <AccordionTrigger>Languages</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li>Spanish - Native</li>
                            <li>English - Advanced</li>
                            <li>French - Basic</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <p class="font-medium italic text-[#1733B9] mb-3">Constantly growing through the process of making.</p>

        </div>

        <figure class="flex justify-center min-w-min h-100 lg:h-125 -order-1 sm:-order-1 md:-order-1 lg:order-1">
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