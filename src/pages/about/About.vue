<script setup lang="ts">
import Progress from '@/components/ui/progress/Progress.vue';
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
                 Hi! I'm a <span class="text-[#1733B9]">Design and Creative Technologies</span> student and an <span class="text-[#1733B9]">Ecuadorian</span> based in Valencia, Spain. 
                 I'm curious about how ideas turn into visuals and how design shapes the way people experience information, stories, and digital spaces. I enjoy experimenting, learning new tools, and bringing ideas to life.
            </p>
                  
            <Accordion type="single" collapsible class="w-full">
                <AccordionItem value="education">
                    <AccordionTrigger class="text-base">Education</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li class="grid grid-cols-[1fr_auto] mb-2">
                                <span>Bachelor in Design and Creative Technologies</span>
                                <span class="text-right">2024 - Present</span>
                                <span class="font-light text-[#737373]">Polytechnic University of Valencia | Valencia, Spain</span>
                            </li>

                            <li class="grid grid-cols-[1fr_auto]">
                                <span>High School Diploma in Science</span>
                                <span class="text-right">2023</span>
                                <span class="font-light text-[#737373]">Unidad Educativa Bilingüe Steiner Internacional | Guayaquil, Ecuador</span>
                            </li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="technical">
                    <AccordionTrigger class="text-base">Technical Skills</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <!-- aquí se siguió el ejemplo de progress en shadcn -->
                            <div class="grid grid-cols-[1fr_160px] items-center"> 
                                <span>Adobe Illustrator</span>
                                <Progress :model-value="80" class="w-full"/>
                            </div>

                            <div class="grid grid-cols-[1fr_160px] items-center">
                                <span>Adobe Photoshop</span>
                                <Progress :model-value="55" class="w-full"/>
                            </div>

                            <div class="grid grid-cols-[1fr_160px] items-center">
                                <span>Adobe InDesign</span>
                                <Progress :model-value="60" class="w-full"/>
                            </div>

                            <div class="grid grid-cols-[1fr_160px] items-center">
                                <span>Figma</span>
                                <Progress :model-value="25" class="w-full"/>
                            </div>

                            <div class="grid grid-cols-[1fr_160px] items-center">
                                <span>Canva</span>
                                <Progress :model-value="75" class="w-full"/>
                            </div>
                        </ul>
                    </AccordionContent>
                </AccordionItem>

                <AccordionItem value="soft">
                    <AccordionTrigger class="text-base">Soft Skills</AccordionTrigger>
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
                    <AccordionTrigger class="text-base">Languages</AccordionTrigger>
                    <AccordionContent class="text-base">
                        <ul>
                            <li>Spanish - Native</li>
                            <li>English - Advanced</li>
                            <li>French - Basic</li>
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <p class="text-[#1733B9]">Constantly growing through the process of making.</p>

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