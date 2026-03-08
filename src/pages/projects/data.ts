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
        description: "Experimental typography exploration for the 36 Days of Type challenge.",
        tags: ["Typography", "Graphic Design"],
        year: 2025,
        images: ["cover.jpg", "1.jpg", "2.jpg", "3.jpg"]
    },
    // {
    //     id: 1,
    //     title: "The Adventures of Sherlock Holmes",
    //     cover: "SH0.jpg",
    //     description: "Editorial design project inspired by Conan Doyle's classic stories.",
    //     tags: ["Editorial Design", "Illustration"],
    //     year: 2025,
    //     images: ["SH0.jpg", "SH1.jpg", "SH2.jpg", "SH3.jpg"]
    // },
]