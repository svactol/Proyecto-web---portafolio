import { createRouter, createWebHashHistory } from "vue-router";
import Layout from "@/pages/Layout.vue";
import Home from "@/pages/home/Home.vue";
import Projects from "@/pages/projects/Projects.vue";
import About from "@/pages/about/About.vue";
import Contact from "@/pages/contact/Contact.vue";


export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        { 
          path: '',
          name: 'home',
          component: Home
        },
        { 
          path: 'projects', 
          name: 'projects', 
          component: Projects 
        },
        { 
          path: 'about', 
          name: 'about', 
          component: About 
        },
        { 
          path: 'contact', 
          name: 'contact', 
          component: Contact 
        }
      ]
    },
    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})