<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { projects } from './data';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router'

const router = useRouter()

const inPagina = 3 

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
    <div class="flex flex-col justify-center min-h-screen w-full max-w-7xl mx-auto py-20 gap-6 px-5 md:px-20">
        <div class="flex flex-col gap-3 lg:text-left w-full">
            <h1 class="font-bold text-2xl lg:text-5xl mb-4 text-[#1733B9]">
                Projects
            </h1>

            <p>A selection of design, illustration and creative projects.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-3 gap-8">
            <Card 
                class="cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300 group overflow-hidden p-0"
                v-for="project in listaProjects" :key="project.id"
            >

                <CardContent 
                class="flex flex-col p-0"
                @click="router.push(`/projects/${ project.id }`)"
                >
                    <img 
                    :src="project.cover"
                    alt=""
                    class="w-full h-50 object-cover block"
                    >
                    <div class="px-4 py-4">
                        <h2 class="font-medium text-lg lg:text-base text-[#1733B9] mb-1 truncate">{{ project.title }}</h2>
                        
                        <div class="flex flex-wrap gap-1">
                            <span
                                v-for="tag in project.tags"
                                :key="tag"
                                class="text-xs bg-[#ECECEC] px-2 py-0.5 rounded-full"
                            >
                                {{ tag }}
                            </span>
                        </div>
                    </div>
                </CardContent>                
            </Card>
        </div>

        <div class="flex items-center justify-center gap-2">
            <button
                @click="iredAdPaginam(nuncPagina - 1)"
                :disabled="nuncPagina === 1"
                :class="['px-4 py-2 rounded-md font-medium transition-colors',
                    nuncPagina === 1
                        ? 'bg-[#ECECEC] text-[#8c8c8c] cursor-not-allowed'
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
                        : 'bg-[#ECECEC] hover:bg-[#1732b9af] hover:text-white' 
                ]"
            >
                {{ pagina }}
            </button>

            <button
                    @click="iredAdPaginam(nuncPagina + 1)"
                :disabled="nuncPagina === totalPaginae"
                :class="['px-4 py-2 rounded-md font-medium transition-colors',
                    nuncPagina === totalPaginae
                        ? 'bg-[#ECECEC] text-[#8c8c8c] cursor-not-allowed'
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