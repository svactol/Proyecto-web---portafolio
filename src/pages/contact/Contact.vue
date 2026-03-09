<script setup lang="ts">
import { ref } from 'vue';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import type { DateValue } from 'reka-ui';
import { Textarea } from '@/components/ui/textarea';

const dies = ref<DateValue>()
</script>


<template>
    <div class="flex flex-col lg:flex-row lg:gap-16 lg:justify-center md:items-center w-full min-h-screen md:mx-auto py-20 gap-8 px-5 md:px-20">
        <figure class="flex justify-center min-w-min order-1 sm:order-1 md:order-1 lg:order-1 h-100 lg:h-125">
            <img 
                class="object-contain h-full w-auto rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                src="/images/contact/contact.png"
                alt=""
            >
        </figure>

        <div class="flex flex-col gap-3 order-1 lg:text-left w-full lg:w-1/2">
            <h1 class="font-bold text-2xl lg:text-5xl mb-2 text-[#1733B9]">
                Contact me
            </h1>

            <p class="mb-3">
                If you have a design project, collaboration idea, or any questions,
                feel free to reach out. Fill out the form and I’ll get back to you soon ;)
            </p>

            <form class="space-y-4 bg-white p-8 rounded-lg shadow-lg">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-2">
                        <Label for="nombre">Full name</Label>
                        <Input id="nombre" required class="text-[#1733B9]"/>
                    </div>
                    <div class="space-y-2">
                        <Label for="email">Email</Label>
                        <Input id="email" type="email" required class="text-[#1733B9]"/>
                    </div>
                </div>
            
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="space-y-2">
                        <Label>Proyect type</Label>
                        <Select required>
                            <SelectTrigger class="border-[#ECECEC] bg-white text-[#1733B9]">
                                <SelectValue placeholder="Select a project type"/>
                            </SelectTrigger>

                            <SelectContent class="bg-white">
                                <SelectItem value="branding">
                                    Photography
                                </SelectItem>
                                <SelectItem value="web">
                                    Web design
                                </SelectItem>
                                <SelectItem value="ilustracion">
                                    Ilustration
                                </SelectItem>
                                <SelectItem value="otros">
                                    Others
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div class="space-y-2">
                        <Label>Preferred contact date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button 
                                    variant="tertiarius" 
                                    class="text-left" 
                                    :class="dies ? 'text-[#1733B9]' : 'text-[#737373]'"
                                >
                                    <span v-if="dies">
                                        {{ dies.day }}/{{ dies.month }}/{{ dies.year }}
                                    </span>
                                    <span v-else>Select a date</span>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent>
                                <Calendar v-model="dies"/>
                            </PopoverContent>
                        </Popover>
                    </div> 
                </div>

                    <div class="space-y-2">
                        <Label for="message">Message</Label>
                        <Textarea
                            id="message"
                            rows="1"
                            class="w-full border border-[#ECECEC] rounded-md p-2 text-sm shadow-xs text-[#1733B9] placeholder:text-[#737373]"
                            placeholder="Tell me about your project or question..."
                        ></Textarea>
                    </div>
                
                <Button 
                    type="submit"
                    class="w-full bg-[#1733B9] hover:bg-[#1732b9af] text-white text-md mt-4"
                    >
                    Send message
                </Button>
            </form>
        </div>
    </div>
</template>


<style scoped>

</style>