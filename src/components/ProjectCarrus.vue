<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

interface Props {
    photos: string[]
    basePath: string
    autoPlayDelay?: number
    loop?: boolean
    dragFree?: boolean
}

const props = withDefaults(defineProps<Props>(), {
    autoPlayDelay: 2000,
    loop: true,
    dragFree: false
})
</script>


<template>
    <Carousel
        class="w-full sm:h-[400px] md:h-[600px] lg:h-screen relative"
        :opts="{
            dragFree: props.dragFree,
            loop: props.loop
        }"
        >
        <CarouselContent class="h-full m-0 p-0">
            <CarouselItem v-for="(photo, index) in props.photos" :key="index" class="basis-full p-0 flex justify-center items-center">
               <Card class="w-full h-full lg:h-screen border-none rounded-none flex-none p-0">
                    <CardContent class="w-full h-full p-0 flex justify-center items-center">
                        <img 
                        :src="`${ props.basePath }/${ photo }.jpg`" 
                        :alt="`Imagen ${ index + 1 } de proyecto`"
                        class="w-full h-full object-cover object-center"
                        >
                    </CardContent>
               </Card>
            </CarouselItem>
        </CarouselContent>
        <CarouselPrevious class="left-5 flex items-center">
            <ChevronLeft/>
        </CarouselPrevious>
        <CarouselNext class="right-5 flex items-center">
            <ChevronRight/>
        </CarouselNext>
    </Carousel>
</template>


<style scoped>

</style>