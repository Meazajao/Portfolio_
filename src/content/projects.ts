export type Project = {
    title: string;
    description: string;
    tools: string[];
    image: string;
    live: string;
    repo: string;
  };
  
  
  export const projects: Project[] = [
    {
      title: "Fastighet System",
      description:
        "A fullstack property management system with authentication, real-time communication, role-based access, and database integration. Built to streamline issue reporting and property administration.",
      tools: [
        "Next.js",
        "React",
        "TypeScript",
        "Supabase",
        "PostgreSQL",
        "Prisma",
        "Socket.io",
        "Tailwind CSS",
      ],
      image: "/images/projects/fastighet.png",
      live: "https://fastighet-system.vercel.app/login",
      repo: "https://github.com/Meazajao/fastighet-system",
    },
    {
      title: "E-anmälan",
      description:
        "A fullstack application with authentication, admin flow and database integration. Built to manage registrations securely and efficiently.",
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
      live: "https://eanmalan-1.onrender.com/",
      repo: "https://github.com/Meazajao/eanmalan",
    },
  
    {
      title: "Neila",
      description:
        "A modern Next.js website focused on structure, routing and clean UI design using TypeScript and Tailwind.",
      tools: ["Next.js", "TypeScript", "Tailwind"],
      image: "/images/projects/neila.png",
      live: "https://neila-three.vercel.app/",
      repo: "https://github.com/jasminedns/neila",
    },
  
    {
      title: "Drink Picker",
      description:
        "A React application that helps users discover drinks quickly with dynamic state management and interactive filtering.",
      tools: ["React", "TypeScript"],
      image: "/images/projects/drink-picker.png",
      live: "https://drink-picker.vercel.app/",
      repo: "https://github.com/Meazajao/Drink-picker",
    },
  
    {
      title: "Steam Wrecked",
      description:
        "A creative React project demonstrating component logic, layout structure and modern deployment workflow.",
      tools: ["React", "JavaScript"],
      image: "/images/projects/steam-wrecked.png",
      live: "https://steam-wrecked.vercel.app/",
      repo: "",
    },
  
    {
      title: "Australia Zoo",
      description:
        "A responsive landing page built with HTML, CSS and JavaScript, focusing on layout, imagery and clean structure.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "/images/projects/australia-zoo.png",
      live: "https://australia-zoo-five.vercel.app/",
      repo: "",
    },

    {
      title: "E-handel (laboration)",
      description:
        "A JavaScript-based e-commerce lab project focusing on cart logic and basic frontend architecture.",
      tools: ["JavaScript", "HTML", "CSS"],
      image: "/images/projects/ehandel.png",
      live: "https://laboration-e-handel.vercel.app/",
      repo: "https://github.com/SmexyT-rex/Laboration-E-handel",
    },
  
    {
      title: "Pärl Pryl",
      description:
        "A vanilla JavaScript project focused on layout, structure and basic DOM interaction.",
      tools: ["HTML", "CSS", "JavaScript"],
      image: "/images/projects/parl-pryl.png",
      live: "https://p-rl-pryl.vercel.app/",
      repo: "https://github.com/Meazajao/P-rl-Pryl",
    },
    {
      title: "Shopping List",
      description:
        "A simple but structured React application with TypeScript, demonstrating state handling and clean UI logic.",
      tools: ["React", "TypeScript"],
      image: "/images/projects/shopping-list.png",
      live: "https://shopping-list-app-six-eta.vercel.app/",
      repo: "https://github.com/Meazajao/Shopping-list-app",
    },
  
    {
      title: "Memory Game",
      description:
        "A browser-based memory game built with vanilla JavaScript demonstrating logic handling and interactivity.",
      tools: ["JavaScript", "HTML", "CSS"],
      image: "/images/projects/memory-game.png",
      live: "https://memory-game-virid-one.vercel.app/",
      repo: "https://github.com/Meazajao/Memory-Game",
    },
  ];
  