export interface Project {
    id: string;
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    image: string;
    video?: string;
}

export const projects: Project[] = [
    {
        id: "hopmob",
        title: "Hop Mob",
        description: "Quick party rounds in your browser. Hop across a crumbling island and outlast your friends.",
        buttonText: "Play Now",
        buttonLink: "https://hopmob.io",
        image: "/showcase-2.png",
        video: "/hopmob.mp4"
    },
    /* 
    {
        id: "stealth",
        title: "Unnamed Project",
        description: "A collaboration between two brothers. Stay tuned.",
        buttonText: "Stay Tuned",
        buttonLink: "https://www.instagram.com/alok.builds",
        image: "/showcase-1.png"
    }, 
    */
    {
        id: "ai-build",
        title: "Two Hour AI Bootcamp",
        // title: "Build Your First AI Project In 2 Hours",
        description: "Skip the tutorials. We'll build a useful workflow together.",
        buttonText: "Start Building",
        buttonLink: "mailto:hello@nicheneeds.com?subject=I want to build an AI project",
        image: "/showcase-3.png"
    },
    {
        id: "automate",
        title: "Senior UX Audit",
        description: "Optimize your existing conversion funnel or product workflow.",
        buttonText: "Get Audit",
        buttonLink: "mailto:hello@nicheneeds.com?subject=I want a UX audit",
        image: "/showcase-4.png"
    }
];
