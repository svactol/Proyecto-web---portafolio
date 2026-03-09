<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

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
        class="w-full h-full relative"
        :opts="{
            dragFree: props.dragFree,
            loop: props.loop
        }"
        >
        <CarouselContent>
            <CarouselItem v-for="(photo, index) in props.photos" :key="index">
               <Card class="border-none">
                    <CardContent class="p-0">
                        <img 
                        :src="`${ props.basePath }/${ photo }.jpg`" 
                        :alt="`Imagen ${ index + 1 } de proyecto`"
                        class="w-full min-h-[60vh] lg:min-h-screnn object-cover"
                        >
                    </CardContent>
               </Card>
            </CarouselItem>
        </CarouselContent>
        <CarouselPrevious class="absolute left-4"/>
        <CarouselNext class="absolute right-4"/>
    </Carousel>
</template>


<style scoped>

</style>