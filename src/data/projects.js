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
    featured: false,
    sortOrder: 10,
    year: "2026",
    team: "Two developers",
    pullRequests: "9 merged",
    galleryImages: [
      "/project-covers/adetc-services.webp",
      "/project-covers/adetc-blog.webp"
    ],
    solved: [
      { problem: "The site wouldn't build when the database settings were missing.", fix: "Made the database connection optional during the build, so the site builds either way." },
      { problem: "The project videos were too heavy to keep with the code.", fix: "Moved them out and streamed them from links instead." }
    ],
    timeline: [
      { date: "Aug 2026", text: "First version, blog articles, project pages and the contact form" },
      { date: "Oct 2026", text: "Television and digital commercial pages, a new showreel and phone layouts" },
      { date: "Nov 2026", text: "Corporate video page" },
      { date: "Dec 2026", text: "Documentary page" }
    ],
    responsibilities: [
      "Built the service, project and blog pages, and polished the site for phones",
      "Added pages for television, digital, corporate and documentary films",
      "Connected the contact form to Supabase"
    ],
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
    githubUrl: "https://github.com/sndatarkar/alpha-adventure",
    featured: false,
    sortOrder: 11,
    year: "2026",
    team: "Team project",
    pullRequests: "17 merged",
    galleryImages: [
      "/project-covers/alpha-trip.webp"
    ],
    solved: [
      { problem: "The payment provider replaced the system our checkout was built on.", fix: "Rewrote the PhonePe checkout for the new version. The server always confirms a payment before a booking counts as paid." },
      { problem: "The new trek page showed details the team had no way to edit.", fix: "Extended the trek editor to cover highlights, photos, FAQs and daily distances." },
      { problem: "Renaming a room option, or removing its price, could stop someone mid-booking.", fix: "Made the checkout keep working through both changes." }
    ],
    timeline: [
      { date: "Sep 2026", text: "Gallery uploads and photo details" },
      { date: "Oct 2026", text: "Trek page redesign, trek and blog editors, new PhonePe checkout and trek stories" },
      { date: "Nov 2026", text: "Clearer payment step, day-by-day itineraries and a packing checklist" },
      { date: "Dec 2026", text: "Room sharing, advance payments and Travel Coins" }
    ],
    responsibilities: [
      "Built the checkout: room sharing, payments and Travel Coins, with the admin tools behind it",
      "Reworked the trek detail page",
      "Built the trek and blog editors the team uses",
      "Added trek stories, a packing checklist and one clear way to show form errors"
    ],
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
    role: "Product Designer",
    year: "2026",
    responsibilities: [
      "Designed and built the working prototype: schedule, booking filters, tasks and revenue views"
    ],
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
    category: "Education Website",
    description: "The site organizes counselling services around the decisions students and families need to make. It connects service pages and educational resources with a consultation booking flow.",
    shortSummary: "An education consulting website for career discovery, college planning, and study-abroad guidance.",
    coverImage: "/project-covers/edulocus.jpg",
    liveUrl: "https://edulocus.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Edulocus",
    featured: false,
    sortOrder: 13,
    year: "2026",
    galleryImages: [
      "/project-covers/edulocus-study-abroad.webp",
      "/project-covers/edulocus-services.webp"
    ],
    timeline: [
      { date: "Aug 2026", text: "First version" },
      { date: "Aug 2026", text: "Full redesign: navigation, services, study-abroad pages and a shared design system" }
    ],
    responsibilities: [
      "Designed and built the whole site, including its design system and responsive layout"
    ],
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
    githubUrl: "https://github.com/sndatarkar/linestory-studio",
    featured: false,
    sortOrder: 14,
    year: "2026",
    team: "Team project",
    galleryImages: [
      "/project-covers/linestory-project.webp",
      "/project-covers/linestory-practice.webp"
    ],
    responsibilities: [
      "Added three project pages and the client logos"
    ],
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
    year: "2026",
    timeline: [
      { date: "Sep 2026", text: "Pages for architects and dental clinics" },
      { date: "Sep 2026", text: "Pages for astrologers and salons" }
    ],
    responsibilities: [
      "Built every page: architects, dental clinics, salons and astrology"
    ],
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
    githubUrl: "https://github.com/sndatarkar/rajmudra",
    featured: false,
    sortOrder: 16,
    year: "2026",
    team: "Team project",
    galleryImages: [
      "/project-covers/timewheel-case-studies.webp",
      "/project-covers/timewheel-pricing.webp"
    ],
    solved: [
      { problem: "Job applicants had no way to attach a CV.", fix: "Added an upload that checks each file's real type, stores it privately and emails it to the team, even if the database is down." },
      { problem: "The Coffee and Toffee page used glows and gradients that fought its playful style.", fix: "Rebuilt it with flat sticker shapes and one caramel accent, then checked 19 color pairs for readable contrast." }
    ],
    timeline: [
      { date: "Sep 2026", text: "Service pages, case studies and the design system" },
      { date: "Oct 2026", text: "Product pages, careers and CV upload" }
    ],
    responsibilities: [
      "Built the service, product and case study pages, and set up the design system for the studio's service pages",
      "Built the careers section with CV upload"
    ],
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
  },
  {
    id: 10,
    title: "Meeticulous",
    slug: "meeticulous",
    category: "Booking Platform",
    description: "Meeticulous is a booking and payments platform for independent professionals in India, such as coaches, clinics and consultants. Hosts share one link, and clients pick a time and pay. It also sells courses, products and memberships, and has a community. I'm its product designer, working with a larger team.",
    shortSummary: "A booking and payments platform for coaches, clinics and other independent professionals in India.",
    coverImage: "/project-covers/meeticulous.webp",
    liveUrl: "https://meeticulous.com/",
    githubUrl: "https://github.com/sndatarkar/meeticulous",
    featured: false,
    sortOrder: 17,
    role: "Product Designer",
    year: "2026",
    team: "Team project",
    pullRequests: "23 merged",
    galleryImages: [
      "/project-covers/meeticulous-about.webp",
      "/project-covers/meeticulous-booking-pages.webp",
      "/project-covers/meeticulous-payments.webp"
    ],
    solved: [
      { problem: "The card for a members-only post said little more than \"locked\".", fix: "It now shows what's inside, the price and how many members there are, without giving the post away." },
      { problem: "Hosts, guests and checkout each had a different account menu.", fix: "Replaced them with one shared menu." },
      { problem: "One comparison section was maroon on navy, and hard to read.", fix: "Changed the colors, which raised the contrast from about 1.8:1 to 7.3:1." },
      { problem: "Background jobs downloaded every record each time they ran.", fix: "Changed them to read only what is new since the last run, with one full check a day." }
    ],
    timeline: [
      { date: "Oct 2026", text: "Homepage, About page and brand fonts" },
      { date: "Nov 2026", text: "Careers, Pricing, feature pages and pages for each profession" },
      { date: "Dec 2026", text: "Service search, reviews, navigation, community and comparison pages" }
    ],
    responsibilities: [
      "Redesigned the homepage and the About, Careers and Pricing pages",
      "Brought the brand's fonts into the whole site",
      "Gave the feature pages and the pages for each profession a fresh look",
      "Designed and built the page for finding services, with richer course and product pages",
      "Redesigned the navigation across the site, dashboard and community",
      "Designed and built reviews, reply threads and a card for members-only posts",
      "Redesigned comparison pages, one with a looping film of the real checkout"
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Node.js",
      "Supabase"
    ],
    features: [
      "Booking pages with online payment",
      "Courses, digital products and memberships",
      "Search across services, hosts and courses",
      "A community with posts, topics and search"
    ]
  },
  {
    id: 11,
    title: "Company OS",
    slug: "company-os",
    category: "Admin Prototype",
    description: "A working prototype of the tool a small company could run on. Sales, finance, people, projects, support and inventory each have their own workspace, and search reaches all of them. It uses made-up data and saves changes in the browser, so anyone can try it safely.",
    shortSummary: "A working prototype of one admin tool for a whole company, from sales to stock.",
    coverImage: "/project-covers/company-os.svg",
    githubUrl: "https://github.com/Aasthanikhare29/Company-OS",
    featured: false,
    sortOrder: 18,
    year: "2026",
    solved: [
      { problem: "The prototype had no server, but changes still had to survive a refresh.", fix: "Saved the records in the browser with a version number, and checked them before loading." }
    ],
    responsibilities: [
      "Built the interface and working flows for six departments",
      "Wrote tests for the business rules, permissions and saved data"
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript"
    ],
    features: [
      "Overview with revenue, approvals and project progress",
      "Sales pipeline, invoices, leave requests and support tickets",
      "Stock levels with receipts and issues",
      "Search across everything, with a keyboard shortcut",
      "CSV exports"
    ]
  },
  {
    id: 12,
    title: "Ashlar Academy",
    slug: "ashlar-academy",
    category: "Learning Platform",
    description: "A course website for architects and civil engineers. Visitors can compare programs, meet the mentors, see student work and events, and go from a course page through the cart to checkout.",
    shortSummary: "A course website that teaches architects and engineers how drawings become buildings.",
    coverImage: "/project-covers/ashlar-academy.webp",
    liveUrl: "https://ashlar-academy.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Ashlar-academy",
    featured: false,
    sortOrder: 19,
    year: "2026",
    galleryImages: [
      "/project-covers/ashlar-academy-programs.webp",
      "/project-covers/ashlar-academy-course.webp"
    ],
    responsibilities: [
      "Built the site, from the course pages and mentor profiles to the cart and checkout screens"
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion"
    ],
    features: [
      "Programs filtered by course or masterclass",
      "Course pages with lessons, instructor and reviews",
      "Mentors, events, student work and certifications",
      "Cart, checkout and a student dashboard",
      "Light and dark themes"
    ]
  },
  {
    id: 13,
    title: "Ashlar Studio",
    slug: "ashlar-studio",
    category: "Architecture Website",
    description: "The website of an architecture and interior design studio in Nagpur. It presents the studio's services, projects and case studies, and lets visitors book a consultation.",
    shortSummary: "A website for an architecture and interior design studio in Nagpur.",
    coverImage: "/project-covers/ashlar-studio.webp",
    liveUrl: "https://ashlar-studio.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Ashlar-Studio",
    featured: false,
    sortOrder: 20,
    year: "2026",
    team: "Team project",
    galleryImages: [
      "/project-covers/ashlar-studio-projects.webp",
      "/project-covers/ashlar-studio-services.webp"
    ],
    responsibilities: [
      "Built the first version of the site and its pages",
      "Reworked the About and team pages"
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "CSS"
    ],
    features: [
      "Projects filtered by category",
      "Nine services, each with its own page",
      "Case studies, gallery and blog",
      "Consultation booking"
    ]
  },
  {
    id: 14,
    title: "WeCos",
    slug: "wecos",
    category: "Startup Community",
    description: "A home for early-stage founders in India. It brings together a startup directory, founder profiles, coffee clubs in five cities, free resources and studios that help with technology, marketing, hiring, accounts and legal work.",
    shortSummary: "A community site where founders in India find startups, events, resources and help.",
    coverImage: "/project-covers/wecos.webp",
    liveUrl: "https://wecos-online-gamma.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/wecos-online",
    featured: false,
    sortOrder: 21,
    year: "2026",
    team: "Team project",
    galleryImages: [
      "/project-covers/wecos-startups.webp"
    ],
    responsibilities: [
      "Added dark mode and the pricing plans section",
      "Fixed the layouts on phones, and reworked the tabs, cards and team section"
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Framer Motion"
    ],
    features: [
      "Startup directory with search and filters",
      "Coffee club pages for five cities",
      "Studio pages for five kinds of support",
      "Sign-in, profiles and a member feed"
    ]
  },
  {
    id: 15,
    title: "Coffee and Toffee",
    slug: "coffee-and-toffee",
    category: "Prototype",
    description: "A prototype for supporting creators with small payments, called coffees and toffees. A supporter picks an amount, leaves a note and sees the creator's updates. The creator gets a simple admin page. No real payments are taken.",
    shortSummary: "A prototype where fans support a creator with a small coffee or toffee.",
    coverImage: "/project-covers/coffee-and-toffee.webp",
    liveUrl: "https://coffee-and-toffee.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/coffee-and-toffee",
    featured: false,
    sortOrder: 22,
    year: "2026",
    galleryImages: [
      "/project-covers/coffee-and-toffee-updates.webp",
      "/project-covers/coffee-and-toffee-admin.webp"
    ],
    responsibilities: [
      "Built the prototype: creator profile, updates, supporters and admin pages",
      "Added dark mode and motion"
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "Framer Motion"
    ],
    features: [
      "Coffee and toffee amounts to choose from",
      "Updates feed and supporters list",
      "Admin page for posting updates",
      "Light and dark themes"
    ]
  },
  {
    id: 16,
    title: "Arc Furnitech",
    slug: "arc-furnitech",
    category: "Product Catalog",
    description: "A catalog website for an office furniture maker in Vidarbha. It groups chairs and stools into collections, with a page for each.",
    shortSummary: "A catalog website for an office furniture maker.",
    coverImage: "/project-covers/arc-furnitech.webp",
    githubUrl: "https://github.com/mohinisulakhe72-cell/Arc-furnitech",
    featured: false,
    sortOrder: 23,
    year: "2026",
    team: "Team project",
    galleryImages: [
      "/project-covers/arc-furnitech-products.webp",
      "/project-covers/arc-furnitech-chairs.webp"
    ],
    responsibilities: [
      "Redesigned the home page and updated the product page",
      "Built the chair pages and added the product photos"
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    features: [
      "Collections for executive, manager and workspace chairs",
      "Cafeteria furniture and bar stools",
      "About and contact pages"
    ]
  },
  {
    id: 17,
    title: "This Portfolio",
    slug: "portfolio",
    category: "Portfolio",
    description: "The site you're on. It looks like a code editor, and little characters live in it: they blink, follow your pointer and react when you hover over them. Dark and light themes share one set of colors, and all the motion stops if your device asks for less.",
    shortSummary: "The site you're on: a code editor with little characters living in it.",
    coverImage: "/project-covers/portfolio.webp",
    liveUrl: "https://aastha-nikhare.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Aastha-Nikhare",
    featured: false,
    sortOrder: 24,
    year: "2026",
    galleryImages: [
      "/project-covers/portfolio-skills.webp"
    ],
    solved: [
      { problem: "The characters' eyes stopped following the pointer after each reaction.", fix: "Kept each drawing in place between updates, and added a test so it stays fixed." }
    ],
    responsibilities: [
      "Designed the look, the components and the content"
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "Framer Motion"
    ],
    features: [
      "Little characters that react to you",
      "Cards whose characters leap from one to the next",
      "A keyboard of skills that shows where each was used",
      "A components page with editable examples"
    ]
  }
];

export default projects;
