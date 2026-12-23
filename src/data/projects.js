// A copy of the published projects, shown only when the API has never been reached.
// The admin Projects page is where they are edited.
const projects = [
  {
    id: 3,
    title: "AdEtc Studios",
    slug: "adetc-studios",
    category: "Portfolio",
    description: "A marketing and portfolio website for an Ahmedabad film and video production studio. The site brings together service descriptions, production work, pricing, and lead inquiries. The Next.js migration also added route metadata and a Supabase-backed publishing workflow.",
    shortSummary: "A film production studio website with a project reel, service pages, and an editorial blog.",
    coverImage: "/project-covers/adetc-studios.jpg",
    liveUrl: "https://adetcstudios.com/",
    githubUrl: "https://github.com/Aasthanikhare29/adetc",
    featured: false,
    sortOrder: 10,
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "Supabase",
      "TipTap"
    ],
    features: [
      "Production portfolio with service and project pages",
      "Editorial publishing with rich-text content and scheduled posts",
      "Search metadata, structured data, and sitemap generation",
      "Contact and pricing pages"
    ]
  },
  {
    id: 4,
    title: "Alpha Adventures",
    slug: "alpha-adventures",
    category: "Booking Platform UI",
    description: "A trek and tour website with region-based browsing, detailed itineraries, trip galleries, and a departure calendar. Customers can create accounts and manage bookings, and the project includes operator screens and booking communications.",
    shortSummary: "An adventure travel site for discovering treks, trips, and scheduled departures across India.",
    coverImage: "/project-covers/alpha-adventures.jpg",
    liveUrl: "https://alphaadventures.in/",
    githubUrl: "https://github.com/bookasloth/alpha-adventure",
    featured: false,
    sortOrder: 11,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Zod"
    ],
    features: [
      "Trek and backpacking trip discovery with regional categories",
      "Itinerary pages, galleries, and a travel calendar",
      "Customer accounts, booking flows, and a dashboard",
      "Operator tools and booking email notifications"
    ]
  },
  {
    id: 5,
    title: "Meeticulous Host Dashboard",
    slug: "meeticulous-host-dashboard",
    category: "Web App",
    description: "A sample workspace that brings schedule, bookings, tasks, client activity, and booking-source insights into one interface. The prototype uses demo data and local interface state to show how a host can search, filter, and act on bookings.",
    shortSummary: "An interactive dashboard prototype for hosts managing appointments and business activity.",
    coverImage: "/project-covers/meeticulous-dashboard.png",
    featured: false,
    sortOrder: 12,
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "CSS",
      "Lucide"
    ],
    features: [
      "At-a-glance schedule, tasks, and business metrics",
      "Searchable and filterable booking list",
      "Booking details and status actions",
      "Revenue tabs and booking-source insights"
    ]
  },
  {
    id: 6,
    title: "Edulocus",
    slug: "edulocus",
    category: "Other",
    description: "The site organizes counselling services around the decisions students and families need to make. It connects service pages and educational resources with a consultation booking flow.",
    shortSummary: "An education consulting website for career discovery, college planning, and study-abroad guidance.",
    coverImage: "/project-covers/edulocus.jpg",
    liveUrl: "https://edulocus.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Edulocus",
    featured: false,
    sortOrder: 13,
    technologies: [
      "Next.js",
      "React",
      "JavaScript",
      "CSS"
    ],
    features: [
      "Career discovery, college planning, and study-abroad service pages",
      "Student and parent resources, guides, and FAQs",
      "Consultation booking and contact flows",
      "Service, process, and student success pages"
    ]
  },
  {
    id: 7,
    title: "Linestory Studio",
    slug: "linestory-studio",
    category: "Architecture Website",
    description: "A studio website that presents architecture, interiors, and consultancy work through a searchable-by-category project collection, image-led detail pages, and a project inquiry form. It uses a custom woven brand motif and scroll motion.",
    shortSummary: "A portfolio for an architecture and interiors practice, built around project photography.",
    coverImage: "/project-covers/linestory-studio.jpg",
    liveUrl: "https://www.linestorystudio.in/",
    githubUrl: "https://github.com/thekalamwala/linestory-studio",
    featured: false,
    sortOrder: 14,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "GSAP",
      "Lenis"
    ],
    features: [
      "Project gallery with category filters",
      "Project detail pages with photo lightboxes",
      "Brand motion and woven graphic treatments",
      "Studio services, inquiry form, and search metadata"
    ]
  },
  {
    id: 8,
    title: "Profession Pages",
    slug: "profession-pages",
    category: "Booking Platform UI",
    description: "A Book A Sloth marketing project with dedicated pages for architects, dental clinics, salons, and astrology services. Each route presents services and booking benefits in language tailored to its audience.",
    shortSummary: "A collection of profession-specific landing pages for appointment and service booking.",
    coverImage: "/project-covers/profession-pages.svg",
    githubUrl: "https://github.com/Aasthanikhare29/Profession-page",
    featured: false,
    sortOrder: 15,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI"
    ],
    features: [
      "Dedicated architecture, dental, salon, and astrology routes",
      "Service and pricing sections tailored to each profession",
      "Animated sections with reduced-motion support",
      "FAQ accordions and booking calls to action"
    ]
  },
  {
    id: 9,
    title: "Timewheel",
    slug: "timewheel",
    category: "Founder Community Platform",
    description: "The site presents Timewheel's product ecosystem and gives visitors routes into product information, articles, resources, and demo inquiries. The project also includes member authentication and editorial tools.",
    shortSummary: "A product and resource hub for businesses managing bookings, payments, events, and communities.",
    coverImage: "/project-covers/timewheel.png",
    liveUrl: "https://timewheel.co.in/",
    githubUrl: "https://github.com/thekalamwala/timewheel",
    featured: false,
    sortOrder: 16,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "GSAP",
      "TipTap"
    ],
    features: [
      "Product and service pages for the Timewheel ecosystem",
      "Resource and article library with editorial tooling",
      "Member authentication and downloads",
      "Demo inquiry and contact flows"
    ]
  }
];

export default projects;
