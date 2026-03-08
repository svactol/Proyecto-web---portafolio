<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { projects } from './data';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter()

const inPagina = 2 

const nuncPagina = ref(1)

const totalPaginae = Math.ceil(projects.length/inPagina)

const listaProjects = computed(() => {
    const inicio = (nuncPagina.value-1)*inPagina
    const fin = inicio + inPagina
    return projects.slice(inicio, fin)
})

const iredAdPaginam = (pagina: number) => {
    if(pagina >= 1 && pagina <= totalPaginae){
        nuncPagina.value = pagina
    }
}

const paginaNumeri: number[] = [ ...Array(totalPaginae)].map((_, i) => i + 1)

</script>


<template>
    <div class="flex flex-col w-full md:mx-auto py-20 gap-8 px-5 md:px-20">
        <di class="flex flex-col gap-4 lg:text-left w-full lg:w-1/2">
            <h1 class="font-bold text-2xl lg:text-5xl mb-3 text-[#1733B9]">
                Projects
            </h1>

            <p>A selection of design, illustration and creative projects.</p>
        </di>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-2">
            <Card 
                class="cursor-pointer hover:shadow-xl transition-all duration-300 group overflow-hidden p-0"
                v-for="project in listaProjects" :key="project.id"
            >

                <CardContent 
                class="flex flex-col p-0"
                @click="router.push(`/projects/${ project.id }`)"
                >
                    <img 
                    :src="project.cover"
                    alt=""
                    class="w-full h-60 object-cover block"
                    >
                    <div class="px-4 py-4">
                        <h2 class="font-medium text-lg text-[#1733B9]">{{ project.title }}</h2>
                        <p class="text-sm">{{ project.year }}</p>
                    </div>
                </CardContent>                
            </Card>
        </div>

        <div class="flex items-center justify-center gap-2 mt-2">
            <button
                @click="iredAdPaginam(nuncPagina - 1)"
                :disabled="nuncPagina === 1"
                :class="['px-4 py-2 rounded-md font-medium transition-colors',
                    nuncPagina === 1
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-[#1733B9] text-white hover:bg-[#1732b9af]'
                ]"
            >
                Previous
            </button>

            <button
                v-for="pagina in paginaNumeri"
                @click="iredAdPaginam(pagina)"
                :class="['w-10 h-10 rounded-md font-medium transition-colors', 
                    nuncPagina === pagina 
                        ? 'bg-[#1733B9] text-white' 
                        : 'bg-gray-100 hover:bg-[#1733B9] hover:text-white' 
                ]"
            >
                {{ pagina }}
            </button>

            <button
                    @click="iredAdPaginam(nuncPagina + 1)"
                :disabled="nuncPagina === totalPaginae"
                :class="['px-4 py-2 rounded-md font-medium transition-colors',
                    nuncPagina === totalPaginae
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-[#1733B9] text-white hover:bg-[#1732b9af]'
                ]"
            >
                Next
            </button>
        </div>
    </div>

    
</template>


<style scoped>

</style>