<script setup lang="ts">
    import {
    Carousel,
    CarouselContent,
    CarouselItem,
    } from '@/components/ui/carousel'
    import Autoplay from 'embla-carousel-autoplay'

    interface Slide {
    image: string
    word: string
    }

    interface Props {
    slides: Slide[]
    autoPlayDelay?: number
    loop?: boolean
    dragFree?: boolean    
    }

    const props = withDefaults(defineProps<Props>(), {
    autoPlayDelay: 3000,
    loop: true,
    dragFree: false,
    })
</script>


<template>
  <Carousel
    class="w-full h-[calc(100vh-40px)] mt-10"
    :opts="{
      dragFree: props.dragFree,
      loop: props.loop
    }"
    :plugins="[Autoplay({
      delay: props.autoPlayDelay,
    })]"
  >
    <CarouselContent class="h-full">
      <CarouselItem v-for="(slide, index) in props.slides" :key="index" class="h-full">
        <div class="relative w-full h-full">
          <img
            :src="slide.image"
            :alt="`Slide ${ index + 1 }`"
            class="w-full h-full object-cover"
          />

          <div class="absolute inset-0 bg-black/30"></div>

          <div class="absolute bottom-8 left-5 text-white">
            <h1 class="text-4xl md:text-6xl font-semibold tracking-wide">
              {{ slide.word }}
            </h1>
          </div>
        </div>
      </CarouselItem>
    </CarouselContent>
  </Carousel>
</template>


<style scoped>

</style>