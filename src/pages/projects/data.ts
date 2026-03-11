export interface Project {
    id: number
    title: string
    cover: string
    year: number
    description: string
    team?: string[]
    tags: string[]
    images: string[]    
}

export const projects: Project[] = [
    {
        id: 0,
        title: "36 Days of Type",
        cover: "/images/projects/36dot/cover.jpg",
        year: 2025,
        description: "An experimental typography exploration for the '36 Days of Type' challenge, completed as part of Typography course.",
        tags: ["Typography", "Graphic Design"],
        images: ["cover", "1", "2", "3"]
    },
    {
        id: 1,
        title: "Salud mental en diseñadores",
        cover: "/images/projects/article/cover.jpg",
        year: 2025,
        description: "Layout and design of the article 'Salud mental en diseñadores: retos y estrategias para el bienestar' by Elena Martínez-Soriano, completed as part of Typography course.",
        tags: ["Editorial Design", "Typography"],
        images: ["cover", "1", "2", "3"]
    },
    {
        id: 2,
        title: "The Adventures of Sherlock Holmes",
        cover: "/images/projects/holmes/cover.jpg",
        year: 2025,
        description: "Editorial and illustration project inspired by Conan Doyle's classic stories, completed for the Illustration, Languages, and Techniques course.",
        tags: ["Editorial Design", "Illustration"],
        images: ["cover", "1", "2", "3", "4"]
    },
    {
        id: 3,
        title: "Mi Juego Vitamina",
        cover: "/images/projects/vitamin/cover.jpg",
        year: 2025,
        description: "Board game design project focused on promoting mental health, developed as part of the Transversal Project.",
        team: ["Claudia Bernabé Añón", "Fanny Lau Chen", "Marina López Villegas", "Bahar Saricaoglu"],
        tags: ["Game Design", "Graphic Design"],
        images: ["cover", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"]
    },
    {
        id: 4,
        title: "Childhood Collection",
        cover: "/images/projects/childhood/cover.jpg",
        year: 2025,
        description: "Volumetric design project creating decorative and functional objects inspired by DOIY Design, completed in 2025 as part of the Volume course.",
        team: ["Fanny Lau Chen", "Lucía Li Miralles", "María José Pineda"],
        tags: ["Sculpture", "Modelling"],
        images: ["cover", "1", "2", "3", "4", "5", "6", "7"]
    },
    {
        id: 5,
        title: "Femme Fatale",
        cover: "/images/projects/femmefatale/cover.jpg",
        year: 2025,
        description: "Portrait and still-life photography session for the course Fundamentals of Digital Imaging.",
        team: ["Claudia Bernabé Añón", "Marina López Villegas"],
        tags: ["Photography"],
        images: ["cover", "1", "2", "3", "4", "5", "6"]
    },
]