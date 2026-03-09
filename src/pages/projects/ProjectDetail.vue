<script setup lang="ts">
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { projects, type Project } from './data';
import ProjectCarrus from '../../components/ProjectCarrus.vue';



const route = useRoute()

const project = ref<Project | undefined>(
    projects.find(p => p.id === Number(route.params.id))
)
</script>


<template>
    <div v-if="project" class="w-full md:mx-auto px-5 md:px-20 pt-30">
        <div class="flex flex-col lg:flex-row gap-12">
            <div class="lg:w-1/4 flex flex-col gap-6">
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
            <div class="lg:w-3/4 w-full">
                <ProjectCarrus
                    :photos="project.images"
                    :base-path="project.cover.replace ('cover.jpg','')"
                />
            </div>
        </div>
    </div>
</template>


<style scoped>

</style>