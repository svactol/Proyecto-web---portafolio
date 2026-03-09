export interface Project {
    id: number
    title: string
    cover: string
    description: string
    tags: string[]
    year: number
    images: string[]    
}

export const projects: Project[] = [
    {
        id: 0,
        title: "36 Days of Type",
        cover: "/images/projects/36dot/cover.jpg",
        description: "Experimental typography exploration for the 36 Days of Type challenge. This project was done as part of a Typography class assignment.",
        tags: ["Typography", "Graphic Design"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    {
        id: 1,
        title: "Salud mental en diseñadores",
        cover: "/images/projects/article/cover.jpg",
        description: "Layout and design of the article 'Salud mental en diseñadores: retos y estrategias para el bienestar' by Elena Martínez-Soriano, completed as part of a Typography class.",
        tags: ["Editorial Design", "Typography"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    {
        id: 2,
        title: "The Adventures of Sherlock Holmes",
        cover: "/images/projects/holmes/cover.jpg",
        description: "Editorial design project of Ilustración, lenguajes y técnicas inspired by Conan Doyle's classic stories.",
        tags: ["Editorial Design", "Illustration"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    {
        id: 3,
        title: "Mi Juego Vitamina",
        cover: "/images/projects/vitamin/cover.jpg",
        description: "Board game project focused on promoting mental health, completed as part of the Proyecto Transversal with Claudia Bernabé Añón, Fanny Lau Chen, Marina López Villegas, and Bahar Saricaoglu",
        tags: ["Game Design", "Graphic Design"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    {
        id: 4,
        title: "Childhood Collection",
        cover: "/images/projects/childhood/cover.jpg",
        description: "Volumetric design project creating decorative and functional objects inspired by DOIY Design. Completed in 2025 with Fanny Lau Chen, Lucía Li Miralles, and María José Pineda in Volumen.",
        tags: ["Sculpture", "Modelling"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    {
        id: 5,
        title: "Femme Fatale",
        cover: "/images/projects/femmefatale/cover.jpg",
        description: "Portrait and still life photography session for the subject 'Fundamentos de la Imagen Digital'. Collaborative work with Claudia Bernabé Añón and Marina López Villegas.",
        tags: ["Photography"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
]