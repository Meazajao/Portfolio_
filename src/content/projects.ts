export type Project = {
    title: string;
    tools: string[];
    image: string;
    live: string;
    repo: string;
  };
  
  export const projects: Project[] = [
    {
      title: "E-anmälan",
      tools: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "Prisma",
        "PostgreSQL",
        "JWT",
      ],
      image: "/images/projects/eanmalan.png",
      live: "https://eanmalan.onrender.com", 
      repo: "https://github.com/Meazajao/eanmalan",
    },
    {
      title: "Pärl Pryl",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "/images/projects/parl-pryl.png",
      live: "https://p-rl-pryl.vercel.app/",
      repo: "https://github.com/Meazajao/P-rl-Pryl",
    },
    {
      title: "Drink Picker",
      tools: ["React", "TypeScript"],
      image: "/images/projects/drink-picker.png",
      live: "https://drink-picker.vercel.app/",
      repo: "https://github.com/Meazajao/Drink-picker",
    },
    {
      title: "Shopping List",
      tools: ["React", "TypeScript"],
      image: "/images/projects/shopping-list.png",
      live: "https://shopping-list-app-six-eta.vercel.app/",
      repo: "https://github.com/Meazajao/Shopping-list-app",
    },
    {
      title: "Memory Game",
      tools: ["JavaScript", "HTML", "CSS"],
      image: "/images/projects/memory-game.png",
      live: "https://memory-game-virid-one.vercel.app/",
      repo: "https://github.com/Meazajao/Memory-Game",
    },
    {
      title: "E-handel (laboration)",
      tools: ["JavaScript", "HTML", "CSS"],
      image: "/images/projects/ehandel.png",
      live: "https://laboration-e-handel.vercel.app/",
      repo: "https://github.com/SmexyT-rex/Laboration-E-handel",
    },
    {
      title: "Neila",
      tools: ["Next.js", "TypeScript", "Tailwind"],
      image: "/images/projects/neila.png",
      live: "https://neila-three.vercel.app/",
      repo: "https://github.com/jasminedns/neila",
    },
  ];
  