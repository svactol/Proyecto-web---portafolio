<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { projects, type Project } from './data';
import ProjectCarrus from '../../components/ProjectCarrus.vue';
import { ChevronLeft } from 'lucide-vue-next';

    const route = useRoute()
    const router = useRouter()
    const project = ref<Project | undefined>(
        projects.find(p => p.id === Number(route.params.id))
    )

</script>


<template>
    <div v-if="project" class="w-full">
        <div class="flex flex-col lg:flex-row">
            <div class="order-2 lg:order-1 lg:w-1/3 flex flex-col gap-6 px-5 md:mx-auto md:px-20 pt-10 lg:pt-30">
                <div
                    class="flex self-start items-center gap-1 cursor-pointer hover:underline text-[#8c8c8c]"
                    @click="router.push('/projects')"
                >
                    <ChevronLeft class="w-4 h-4"/>
                    <span class="text-sm">All projects</span>
                </div>
                
                <h1 class="font-bold text-2xl lg:text-4xl text-[#1733B9] -mb-6">
                    {{ project.title }}
                </h1>

                <p class="text-lg font-medium">
                    {{ project.year }}
                </p>

                <p class="text-base">
                    {{ project.description }}
                </p>

                <div class="flex flex-wrap gap-2">
                    <span
                        v-for="tag in project.tags"
                        :key="tag"
                        class="text-sm bg-[#ECECEC] px-3 py-1 rounded-full"
                    >
                        {{ tag }}
                    </span>
                </div>
            </div>

            <div class="order-1 lg:order-2 lg:w-2/3 w-full h-[45vh] sm:h-[50vh] md:h-[55vh] lg:h-screen">
                <ProjectCarrus
                    :photos="project.images"
                    :base-path="project.cover.replace('/cover.jpg', '')"
                />
            </div>
        </div>
    </div>
</template>


<style scoped>

</style>