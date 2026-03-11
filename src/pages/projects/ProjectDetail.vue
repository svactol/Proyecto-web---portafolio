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
        <div class="flex flex-col lg:flex-row w-full">
            <div class="w-full lg:w-1/3 flex flex-col gap-5 px-5 md:px-20 lg:px-12 pt-20 lg:pt-0 lg:justify-center">
                <div
                    class="flex items-center gap-1 cursor-pointer hover:underline text-[#8c8c8c]"
                    @click="router.push('/projects')"
                >
                    <ChevronLeft class="w-4 h-4"/>
                    <span class="text-sm font-medium">All projects</span>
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

                <p v-if="project.team?.length" class="text-sm">
                    Team: {{ project.team.join(', ') }}
                </p>

                <div class="flex flex-wrap gap-2">
                    <span
                        v-for="tag in project.tags"
                        :key="tag"
                        class="text-sm bg-[#ECECEC] px-3 py-1 rounded-full mb-8 lg:mb-0"
                    >
                        {{ tag }}
                    </span>
                </div>
            </div>
            <div class="relative w-full lg:w-2/3 sm:h-[400px] md:h-[600px] lg:h-screen flex items-center">
                <ProjectCarrus
                    :photos="project.images"
                    :base-path="project.cover.replace('/cover.jpg', '')"
                    class="w-full h-full"
                />
            </div>
        </div>
    </div>
</template>


<style scoped>

</style>