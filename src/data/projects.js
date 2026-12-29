// A copy of the published projects, shown only when the API has never been reached.
// The admin Projects page is where they are edited.
const projects = [
  {
    id: 3,
    title: "AdEtc Studios",
    slug: "adetc-studios",
    category: "Portfolio",
    description: "A marketing and portfolio website for an Ahmedabad film and video production studio. The site brings together service descriptions, production work, pricing, and lead inquiries. The Next.js migration also added route metadata and a Supabase-backed publishing workflow.",
    fullDescription: "AdEtc Studios makes films, commercials and corporate videos in Ahmedabad. Its website has to do two jobs: show the work, and help someone decide which service they need.\n\nI've worked on it since August 2026. It began as a site with a blog, project pages and a contact form, and it has grown a page at a time since then. Each service now has its own page with an overview, the process, common questions and a way to get in touch.",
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
      { problem: "The project videos were too heavy to keep with the code.", fix: "Moved them out and streamed them from links instead." },
      { problem: "Partner logos sat in fixed rows that had to be adjusted whenever one was added.", fix: "Turned them into a moving strip on the home, about and team pages, so new logos just join it." },
      { problem: "Search engines had little to tell one service from another.", fix: "Gave each new service page its own title, description, sitemap entry and structured data for the service, its questions and the studio." }
    ],
    timeline: [
      { date: "Aug 2026", text: "First version with a blog, video features and a contact form" },
      { date: "Aug 2026", text: "Blog articles, an end-to-end production page, project pages and client logos" },
      { date: "Oct 2026", text: "Television and digital commercial pages, a new showreel and phone layouts" },
      { date: "Nov 2026", text: "Corporate video page and new pictures across the services" },
      { date: "Dec 2026", text: "Documentary page" }
    ],
    responsibilities: [
      "Built the service, project and blog pages, and polished the site for phones",
      "Added pages for television, digital, corporate and documentary films",
      "Connected the contact form to Supabase",
      "Designed the blog article page: related posts, an author box and questions that open one at a time",
      "Wrote each service page's search details and structured data"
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
      "Contact and pricing pages",
      "Project tiles with YouTube previews and a full-screen player on phones",
      "Moving strip of partner logos"
    ]
  },
  {
    id: 4,
    title: "Alpha Adventures",
    slug: "alpha-adventures",
    category: "Booking Platform UI",
    description: "A trek and tour website with region-based browsing, detailed itineraries, trip galleries, and a departure calendar. Customers can create accounts and manage bookings, and the project includes operator screens and booking communications.",
    fullDescription: "Alpha Adventures runs treks and backpacking trips across India. Its website is a shop, a guidebook and a booking desk at once: people compare routes, read a day-by-day plan, choose a room and pay.\n\nI work on both sides of it. Visitors see the trek pages, stories and checkout. The team sees the editors I built, where they manage treks, photos, prices, room sharing and blog posts without a developer.",
    shortSummary: "An adventure travel site for discovering treks, trips, and scheduled departures across India.",
    coverImage: "/project-covers/alpha-adventures.jpg",
    liveUrl: "https://alphaadventures.in/",
    githubUrl: "https://github.com/sndatarkar/alpha-adventure",
    featured: false,
    sortOrder: 11,
    year: "2026",
    team: "Team project",
    pullRequests: "18 merged",
    galleryImages: [
      "/project-covers/alpha-trip.webp"
    ],
    solved: [
      { problem: "The payment provider replaced the system our checkout was built on.", fix: "Rewrote the PhonePe checkout for the new version. The server always confirms a payment before a booking counts as paid." },
      { problem: "The new trek page showed details the team had no way to edit.", fix: "Extended the trek editor to cover highlights, photos, FAQs and daily distances." },
      { problem: "Renaming a room option, or removing its price, could stop someone mid-booking.", fix: "Made the checkout keep working through both changes." },
      { problem: "Saving a trek wiped the distance, time and altitude for each of its days.", fix: "Found that the save step rebuilt the days without those details, and made it carry every one across." },
      { problem: "Days before the trek starts, such as travel or rest at altitude, couldn't be numbered.", fix: "Let the team give each day its own number, including Day 0 and earlier, and stopped two days sharing one." },
      { problem: "Changing a trek's base price did nothing once it had room rates.", fix: "Added the room rate to the trek price for each person, and listed the two separately at checkout and on receipts." },
      { problem: "Each form showed its errors differently, and some appeared twice.", fix: "Built one message for the whole site that can be dismissed, and kept the hints beside each field." }
    ],
    timeline: [
      { date: "Sep 2026", text: "Gallery uploads and photo details" },
      { date: "Oct 2026", text: "Trek page redesign with a photo slider, tabs and a cost card" },
      { date: "Oct 2026", text: "Trek and blog editors, new PhonePe checkout and trek stories" },
      { date: "Nov 2026", text: "Clearer payment step, flexible day numbers and a packing checklist" },
      { date: "Dec 2026", text: "Room sharing, advance payments and one style of form error" },
      { date: "Dec 2026", text: "Travel Coins, a tax breakdown at checkout and a new site icon" }
    ],
    responsibilities: [
      "Built the checkout: room sharing, payments and Travel Coins, with the admin tools behind it",
      "Reworked the trek detail page",
      "Built the trek and blog editors the team uses",
      "Added trek stories, a packing checklist and one clear way to show form errors",
      "Built tour pages and gallery cards to match the trek pages",
      "Added tax per trek, with every part of the price listed before payment",
      "Wrote tests that check the page and the server agree on a price"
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
      "Operator tools and booking email notifications",
      "Pay in full, or pay part now and the rest later",
      "Room sharing options the team can name and price",
      "Travel Coins that can be used at checkout and return if a trip is cancelled",
      "Packing checklist with filters for summer, winter and monsoon"
    ]
  },
  {
    id: 5,
    title: "Meeticulous Host Dashboard",
    slug: "meeticulous-host-dashboard",
    category: "Web App",
    description: "A sample workspace that brings schedule, bookings, tasks, client activity, and booking-source insights into one interface. The prototype uses demo data and local interface state to show how a host can search, filter, and act on bookings.",
    fullDescription: "Hosts who run their business from bookings need one screen that answers three questions: what's next, who's coming and how the month is going.\n\nThis prototype puts those answers together. It uses made-up bookings, so filters, tabs and status changes can be tried without touching anyone's real data.",
    shortSummary: "An interactive dashboard prototype for hosts managing appointments and business activity.",
    coverImage: "/project-covers/meeticulous-dashboard.png",
    featured: false,
    sortOrder: 12,
    role: "Product Designer",
    year: "2026",
    problem: "Schedule, bookings, tasks and revenue are usually spread over separate screens.",
    solution: "Brought them into one view, with details that open in place and actions right beside each booking.",
    timeline: [
      { date: "Nov 2026", text: "Working prototype with sample bookings" }
    ],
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
      "Revenue tabs and booking-source insights",
      "Works on sample data, so it's safe to click anything"
    ]
  },
  {
    id: 6,
    title: "Edulocus",
    slug: "edulocus",
    category: "Education Website",
    description: "The site organizes counselling services around the decisions students and families need to make. It connects service pages and educational resources with a consultation booking flow.",
    fullDescription: "Edulocus helps students and parents with career discovery, college planning and studying abroad. That's a lot of choices for one website, and each visitor arrives at a different point.\n\nI organized it around those decisions and not around the company. The site has 20 page types built from 12 shared components, on a small design system of named colors, spacing, corners and timing.",
    shortSummary: "An education consulting website for career discovery, college planning, and study-abroad guidance.",
    coverImage: "/project-covers/edulocus.jpg",
    liveUrl: "https://edulocus.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Edulocus",
    featured: false,
    sortOrder: 13,
    role: "Designer and developer",
    year: "2026",
    team: "Solo project",
    galleryImages: [
      "/project-covers/edulocus-study-abroad.webp",
      "/project-covers/edulocus-services.webp"
    ],
    solved: [
      { problem: "Twenty page types could easily have ended up as twenty different designs.", fix: "Named every value first, then built 12 shared components, so a new page is mostly an arrangement of existing parts." },
      { problem: "Sending every booking link to an outside page took visitors off the site.", fix: "Undid it the same day and kept that link on the contact page only." }
    ],
    timeline: [
      { date: "Aug 2026", text: "First version" },
      { date: "Aug 2026", text: "Full redesign: navigation, services, study-abroad pages and a shared design system" },
      { date: "Aug 2026", text: "Appointment link on the contact page and a tidier footer" }
    ],
    responsibilities: [
      "Designed and built the whole site, including its design system and responsive layout",
      "Set up the colors, type, spacing and motion as named values",
      "Built the shared parts: page headers, service cards, process steps, question lists and forms",
      "Made it work by keyboard, and calmer for people who prefer less motion"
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
      "Service, process, and student success pages",
      "Career, college and parent guides with downloads",
      "Separate forms for contact and for booking a consultant"
    ]
  },
  {
    id: 7,
    title: "Linestory Studio",
    slug: "linestory-studio",
    category: "Architecture Website",
    description: "A studio website that presents architecture, interiors, and consultancy work through a searchable-by-category project collection, image-led detail pages, and a project inquiry form. It uses a custom woven brand motif and scroll motion.",
    fullDescription: "Linestory is an architecture and interiors practice, and its site lets the photographs do the talking. Projects are grouped by category, each with its own page and photo viewer.\n\nThis is a team project and my part is small and specific: I added new work and the people it was made for.",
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
    problem: "Some clients had logos to show and others didn't, which would have left gaps on the clients page.",
    solution: "Added the logos that were provided and kept the rest as neatly set names, so the page still looks complete.",
    timeline: [
      { date: "Nov 2026", text: "Kamlakar Residence, Nare Residence and Fireblaze projects, with client logos" }
    ],
    responsibilities: [
      "Added three project pages and the client logos",
      "Prepared the photos and details for each new project",
      "Kept text names for clients without a logo"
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
    fullDescription: "Book A Sloth takes appointments for all kinds of work, but an architect and a salon owner don't have the same day. These four pages explain one product to four different people.\n\nThey share a structure and each has its own words, colors and drawings. The project later became the starting point for how I approached 36 pages on Meeticulous.",
    shortSummary: "A collection of profession-specific landing pages for appointment and service booking.",
    coverImage: "/project-covers/profession-pages.svg",
    githubUrl: "https://github.com/Aasthanikhare29/Profession-page",
    featured: false,
    sortOrder: 15,
    role: "Designer and developer",
    year: "2026",
    team: "Solo project",
    problem: "One general page couldn't speak to an architect, a dentist, a salon owner and an astrologer at the same time.",
    solution: "Built four pages on a common outline, each with its own services, benefits, prices and questions kept in a separate content file.",
    timeline: [
      { date: "Sep 2026", text: "Pages for architects and dental clinics" },
      { date: "Sep 2026", text: "Pages for astrologers and salons" },
      { date: "Sep 2026", text: "Sticky questions, rotating quotes and new buttons" }
    ],
    responsibilities: [
      "Built every page: architects, dental clinics, salons and astrology",
      "Drew the sloth illustrations as code",
      "Built number counters that show the final value at once when motion is turned down",
      "Added a sitemap and a guide for running the project"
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
      "FAQ accordions and booking calls to action",
      "Hand-drawn sloth illustrations",
      "Counters, quotes and pricing cards with gentle motion"
    ]
  },
  {
    id: 9,
    title: "Timewheel",
    slug: "timewheel",
    category: "Founder Community Platform",
    description: "The site presents Timewheel's product ecosystem and gives visitors routes into product information, articles, resources, and demo inquiries. The project also includes member authentication and editorial tools.",
    fullDescription: "Timewheel Studios designs and builds digital products, and its website presents both sides: the services it sells and the products it runs.\n\nI joined in September 2026 and worked on it for seven weeks. I built the service, product and case study pages, a design system for the service pages, legal pages, and a careers section that takes applications. I also gave the Coffee and Toffee page a new design.",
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
      { problem: "The Coffee and Toffee page used glows and gradients that fought its playful style.", fix: "Rebuilt it with flat sticker shapes and one caramel accent, then checked 19 color pairs for readable contrast." },
      { problem: "One job had to appear in a list, a page, a form, the sitemap and search data.", fix: "Kept every role in one file that all of them read, so a third role took one change." },
      { problem: "Case studies described improvements that visitors had to take on trust.", fix: "Added a slider that lets people drag between the old design and the new one." },
      { problem: "A site-wide rule kept large headings small on the Coffee and Toffee page.", fix: "Set that page's sizes in its own styles, so no other page moved." }
    ],
    timeline: [
      { date: "Sep 2026", text: "Book A Sloth case study and digital marketing pages" },
      { date: "Sep 2026", text: "Case studies, about, contact, legal and website design pages" },
      { date: "Sep 2026", text: "Design system for the service pages" },
      { date: "Oct 2026", text: "Coffee and Toffee redesign, home questions and before and after slider" },
      { date: "Oct 2026", text: "Careers section with CV upload" },
      { date: "Oct 2026", text: "Product pages for ArchFlow, Leader, Marketing Bug and Indian Sports Club" }
    ],
    responsibilities: [
      "Built the service, product and case study pages, and set up the design system for the studio's service pages",
      "Built the careers section with CV upload",
      "Replaced placeholder content on the service pages with real client work and links",
      "Built legal pages with a contents list that follows you",
      "Rebuilt the question lists so they open smoothly, one at a time"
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
      "Demo inquiry and contact flows",
      "Case studies with a before and after slider",
      "Careers pages with job details search engines can read",
      "Shared grid of websites built for clients"
    ]
  },
  {
    id: 10,
    title: "Meeticulous",
    slug: "meeticulous",
    category: "Booking Platform",
    description: "Meeticulous is a booking and payments platform for independent professionals in India, such as coaches, clinics and consultants. Hosts share one link, and clients pick a time and pay. It also sells courses, products and memberships, and has a community. I'm its product designer, working with a larger team.",
    fullDescription: "Meeticulous is a booking and payments platform for independent professionals in India, such as coaches, clinics and consultants. Hosts share one link, and clients pick a time and pay. It also sells courses, products and memberships, and has a community.\n\nI'm its product designer, working with a larger team. I design in the open and then build what I design, so my work runs from the homepage and pricing to search, reviews, reply threads and the pages for 36 professions.",
    shortSummary: "A booking and payments platform for coaches, clinics and other independent professionals in India.",
    coverImage: "/project-covers/meeticulous.webp",
    liveUrl: "https://meeticulous.com/",
    githubUrl: "https://github.com/sndatarkar/meeticulous",
    featured: false,
    sortOrder: 17,
    role: "Product Designer",
    year: "2026",
    team: "Team project",
    pullRequests: "37 merged",
    galleryImages: [
      "/project-covers/meeticulous-about.webp",
      "/project-covers/meeticulous-booking-pages.webp",
      "/project-covers/meeticulous-payments.webp"
    ],
    solved: [
      { problem: "The card for a members-only post said little more than \"locked\".", fix: "It now shows what's inside, the price and how many members there are, without giving the post away." },
      { problem: "Hosts, guests and checkout each had a different account menu.", fix: "Replaced them with one shared menu." },
      { problem: "One comparison section was maroon on navy, and hard to read.", fix: "Changed the colors, which raised the contrast from about 1.8:1 to 7.3:1." },
      { problem: "Background jobs downloaded every record each time they ran.", fix: "Changed them to read only what is new since the last run, with one full check a day." },
      { problem: "Pages for different professions looked alike, and some still had prices typed in by hand.", fix: "Redesigned all 36 with one order of sections and a look for each profession, and read every price from one place." },
      { problem: "Searching for a service changed the results below the edge of the screen, so it looked broken.", fix: "Made the page move to the results after each search." },
      { problem: "Some hosts' Google photos showed up as broken images.", fix: "Stopped sending the address those photo requests were refused for, and show initials if one still fails." },
      { problem: "If a reply failed to send, the words could be lost with the box.", fix: "Kept the draft with the comment, so the box comes back with everything in it." }
    ],
    timeline: [
      { date: "Oct 2026", text: "Homepage, About page and brand fonts" },
      { date: "Nov 2026", text: "Careers and Pricing pages, and a new footer" },
      { date: "Nov 2026", text: "Feature pages with their own colors, and new pictures for each profession" },
      { date: "Dec 2026", text: "Product checkout, service search, richer course and product pages" },
      { date: "Dec 2026", text: "Reviews, memberships, and new navigation across the site and dashboard" },
      { date: "Dec 2026", text: "Reply threads, members-only cards and community search" },
      { date: "Dec 2026", text: "Comparison pages and all 36 profession pages" }
    ],
    responsibilities: [
      "Redesigned the homepage and the About, Careers and Pricing pages",
      "Brought the brand's fonts into the whole site",
      "Gave the feature pages and the pages for each profession a fresh look",
      "Designed and built the page for finding services, with richer course and product pages",
      "Redesigned the navigation across the site, dashboard and community",
      "Designed and built reviews, reply threads and a card for members-only posts",
      "Redesigned comparison pages, one with a looping film of the real checkout",
      "Redesigned all 36 profession pages, and gave each one a card on the solutions page",
      "Built a checkout page for digital products, with email verification",
      "Designed phone navigation for the host dashboard",
      "Drew icons and scenes to match the brand's own set"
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
      "A community with posts, topics and search",
      "Pages for 36 professions, each with its own look",
      "Reviews on services, courses and products",
      "Reply threads that fold, with drafts that survive an error",
      "Members-only posts that show what's inside without giving it away"
    ]
  },
  {
    id: 11,
    title: "Company OS",
    slug: "company-os",
    category: "Admin Prototype",
    description: "A working prototype of the tool a small company could run on. Sales, finance, people, projects, support and inventory each have their own workspace, and search reaches all of them. It uses made-up data and saves changes in the browser, so anyone can try it safely.",
    fullDescription: "Company OS asks what a small company would need if everything lived in one tool. Sales, finance, people, projects, support and inventory each have a workspace, and one search reaches all of them.\n\nIt's a prototype, and it says so. All the people and records are made up, changes are saved in your browser, and Settings can put the samples back. The rules behind it, such as what counts as valid stock or a valid invoice, are kept apart from the screens and tested.",
    shortSummary: "A working prototype of one admin tool for a whole company, from sales to stock.",
    coverImage: "/project-covers/company-os.svg",
    githubUrl: "https://github.com/Aasthanikhare29/Company-OS",
    featured: false,
    sortOrder: 18,
    role: "Designer and developer",
    year: "2026",
    team: "Solo project",
    solved: [
      { problem: "The prototype had no server, but changes still had to survive a refresh.", fix: "Saved the records in the browser with a version number, and checked them before loading." },
      { problem: "Stock could go below zero, or be moved in fractions.", fix: "Checked every movement before saving it, and kept a searchable history of each one." },
      { problem: "Text in an exported file could be read as a spreadsheet formula.", fix: "Made the CSV export neutralize it, and added a test." },
      { problem: "A preview of permissions could be mistaken for real security.", fix: "Labeled it as a design preview." }
    ],
    timeline: [
      { date: "Nov 2026", text: "Six departments, search, reports, exports and tests" }
    ],
    responsibilities: [
      "Built the interface and working flows for six departments",
      "Wrote tests for the business rules, permissions and saved data",
      "Designed the layouts for desktop, tablet and phone",
      "Built search with keyboard navigation, and dialogs that work without a mouse"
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
      "CSV exports",
      "Approvals that can only be decided once",
      "Notes and history on every record",
      "Settings with a one-step reset of the sample data"
    ]
  },
  {
    id: 12,
    title: "Ashlar Academy",
    slug: "ashlar-academy",
    category: "Learning Platform",
    description: "A course website for architects and civil engineers. Visitors can compare programs, meet the mentors, see student work and events, and go from a course page through the cart to checkout.",
    fullDescription: "Ashlar Academy teaches architects and civil engineers how drawings become buildings. The site has to help someone choose a course, trust the people teaching it and sign up.\n\nIt has 25 page types, from programs, mentors and student work to a cart, checkout and dashboard. The checkout screens are a design for that journey and use sample content.",
    shortSummary: "A course website that teaches architects and engineers how drawings become buildings.",
    coverImage: "/project-covers/ashlar-academy.webp",
    liveUrl: "https://ashlar-academy.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Ashlar-academy",
    featured: false,
    sortOrder: 19,
    role: "Designer and developer",
    year: "2026",
    team: "Solo project",
    galleryImages: [
      "/project-covers/ashlar-academy-programs.webp",
      "/project-covers/ashlar-academy-course.webp"
    ],
    problem: "A visitor choosing a course needs to see lessons, mentors, reviews and price together, and shouldn't lose their choices on the way to paying.",
    solution: "Linked each course to its mentor, with lessons, reviews and price on one page, and saved the cart in the browser so it's still there after a refresh.",
    timeline: [
      { date: "Oct 2026", text: "Full site with programs, mentors, events, blog, cart and dashboard" }
    ],
    responsibilities: [
      "Built the site, from the course pages and mentor profiles to the cart and checkout screens",
      "Set the theme before the page appears, so dark mode never flashes white",
      "Kept courses, mentors, events and posts in separate content files"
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
      "Light and dark themes",
      "Cart that survives a refresh",
      "Blog, gallery, certifications and an application page for teachers"
    ]
  },
  {
    id: 13,
    title: "Ashlar Studio",
    slug: "ashlar-studio",
    category: "Architecture Website",
    description: "The website of an architecture and interior design studio in Nagpur. It presents the studio's services, projects and case studies, and lets visitors book a consultation.",
    fullDescription: "Ashlar Studio is an architecture and interior design practice in Nagpur. The website introduces the people and the work, and leads to a consultation.\n\nI built the first version in July 2026, with 19 page types from projects and case studies to careers. Services, projects, team and articles each sit in their own content file, so words can change without touching a layout.",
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
    problem: "The About page had a lot to say about the studio, and showing it all at once made it hard to read.",
    solution: "Added a read more section and reworked the team pages, so the main story comes first and the detail is a click away.",
    timeline: [
      { date: "Jul 2026", text: "First version" },
      { date: "Jul 2026", text: "About page, team profiles and awards" },
      { date: "Jul 2026", text: "Read more section, new service cards and a coming soon page" }
    ],
    responsibilities: [
      "Built the first version of the site and its pages",
      "Reworked the About and team pages",
      "Redesigned the service cards",
      "Added a profile page for each team member"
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
      "Consultation booking",
      "Profile pages for the team",
      "Careers, awards and a consultation form"
    ]
  },
  {
    id: 14,
    title: "WeCos",
    slug: "wecos",
    category: "Startup Community",
    description: "A home for early-stage founders in India. It brings together a startup directory, founder profiles, coffee clubs in five cities, free resources and studios that help with technology, marketing, hiring, accounts and legal work.",
    fullDescription: "WeCos is a home for early founders in India. They can list a startup, meet others at coffee clubs, read resources and find studios that help with the parts of a business they can't do alone.\n\nI worked on it through July 2026, mostly on how it looks and behaves: phone layouts, dark mode, clearer tabs and cards, the About and studio pages, and the pricing section.",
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
    solved: [
      { problem: "Startup pages were wider than a phone's screen.", fix: "Let the columns shrink and long words wrap, in a change of about 30 lines." },
      { problem: "Badges in fixed shades of purple didn't suit a dark background.", fix: "Switched them to the brand's named colors, which work in both themes." },
      { problem: "The main picture on the home page was over 1.2 MB.", fix: "Replaced it with one of 0.28 MB, about 77% smaller." }
    ],
    timeline: [
      { date: "Jul 2026", text: "Phone layouts, tabs, startup labels and team cards" },
      { date: "Jul 2026", text: "Dark mode, blog, founder and studio pages, and clickable cards" },
      { date: "Jul 2026", text: "Pricing plans and a lighter home page" }
    ],
    responsibilities: [
      "Added dark mode and the pricing plans section",
      "Fixed the layouts on phones, and reworked the tabs, cards and team section",
      "Built the blog and article pages",
      "Extended the About, founders and studio pages"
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
      "Sign-in, profiles and a member feed",
      "Light and dark themes",
      "Pricing plans"
    ]
  },
  {
    id: 15,
    title: "Coffee and Toffee",
    slug: "coffee-and-toffee",
    category: "Prototype",
    description: "A prototype for supporting creators with small payments, called coffees and toffees. A supporter picks an amount, leaves a note and sees the creator's updates. The creator gets a simple admin page. No real payments are taken.",
    fullDescription: "Coffee and Toffee is a small idea about saying thank you. You pick an amount, call it a coffee or a toffee, and leave the creator a note.\n\nThe prototype covers both sides: the page a supporter sees, and the admin page where a creator posts updates. It runs on sample data and takes no real payments. Later in the year I also redesigned the product's page on the Timewheel site.",
    shortSummary: "A prototype where fans support a creator with a small coffee or toffee.",
    coverImage: "/project-covers/coffee-and-toffee.webp",
    liveUrl: "https://coffee-and-toffee.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/coffee-and-toffee",
    featured: false,
    sortOrder: 22,
    role: "Designer and developer",
    year: "2026",
    team: "Solo prototype",
    galleryImages: [
      "/project-covers/coffee-and-toffee-updates.webp",
      "/project-covers/coffee-and-toffee-admin.webp"
    ],
    problem: "Sending money to someone online can feel like filling in a bill.",
    solution: "Kept it to an amount, a name and a message, and ended with confetti.",
    timeline: [
      { date: "May 2026", text: "Prototype with profile, updates, supporters and admin pages" },
      { date: "May 2026", text: "Dark mode, motion and a closer match to the design" },
      { date: "Oct 2026", text: "New sticker-style page on the Timewheel site" }
    ],
    responsibilities: [
      "Built the prototype: creator profile, updates, supporters and admin pages",
      "Added dark mode and motion",
      "Kept all the sample content in one file, so it's quick to change",
      "Redesigned its product page later, and checked 19 color pairs for contrast"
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
      "Light and dark themes",
      "Supporter counts and badges on the creator's profile",
      "Confetti when you send support"
    ]
  },
  {
    id: 16,
    title: "Arc Furnitech",
    slug: "arc-furnitech",
    category: "Product Catalog",
    description: "A catalog website for an office furniture maker in Vidarbha. It groups chairs and stools into collections, with a page for each.",
    fullDescription: "Arc Furnitech makes office furniture in Vidarbha. The website is its catalog: buyers look through chairs and stools by type, then get in touch.\n\nIt's a team project in plain HTML, CSS and JavaScript, and one of my first client sites. I worked on the home page, the product page and the chair pages over a week in June 2026.",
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
    problem: "The chair pages needed more products and pictures, and the home page needed a clearer way in.",
    solution: "Added the new chair photos to their collections, then redesigned the home page and updated the product page.",
    timeline: [
      { date: "Jun 2026", text: "Chair pages and new product photos" },
      { date: "Jun 2026", text: "Home page redesign and product page" }
    ],
    responsibilities: [
      "Redesigned the home page and updated the product page",
      "Built the chair pages and added the product photos",
      "Merged my changes with the rest of the team's work"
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
    fullDescription: "The site you're on. It looks like a code editor, and little characters live in it: they blink, follow your pointer and react when you hover over them.\n\nBehind it is an admin area for editing projects, posts, skills and messages, with a Java and PostgreSQL backend. If the backend can't be reached, the site shows a saved copy of the content, so it's never empty. Dark and light themes share one set of named colors, and the motion calms down if your device asks for less.",
    shortSummary: "The site you're on: a code editor with little characters living in it.",
    coverImage: "/project-covers/portfolio.webp",
    liveUrl: "https://aastha-nikhare.vercel.app/",
    githubUrl: "https://github.com/Aasthanikhare29/Aastha-Nikhare",
    featured: false,
    sortOrder: 24,
    role: "Designer and developer",
    year: "2026",
    team: "Solo project",
    galleryImages: [
      "/project-covers/portfolio-skills.webp"
    ],
    solved: [
      { problem: "The characters' eyes stopped following the pointer after each reaction.", fix: "Kept each drawing in place between updates, and added a test so it stays fixed." },
      { problem: "Colors were creeping in that no theme knew about.", fix: "Wrote a check that fails when a color has no name, and runs it on every change." },
      { problem: "Some admin fields looked saved but weren't.", fix: "Made every field reach the database, and added tests that save and read them back." },
      { problem: "Switching theme felt like it belonged to another site.", fix: "Redrew the switch in pixels, and made the page change line by line behind a gold cursor." }
    ],
    timeline: [
      { date: "Jul 2026", text: "First version, phone layouts and launch" },
      { date: "Dec 2026", text: "Redesign as a code editor, with tests and automatic checks" },
      { date: "Dec 2026", text: "Little characters, a working admin area and a new contact page" },
      { date: "Dec 2026", text: "Case study pages, writing about my work and a new theme switch" }
    ],
    responsibilities: [
      "Designed the look, the components and the content",
      "Wrote brand guidelines for color, type, motion and words",
      "Built the admin area and connected it to the backend",
      "Set up tests and a build that run on every change"
    ],
    technologies: [
      "React",
      "JavaScript",
      "Vite",
      "CSS",
      "Framer Motion",
      "Java",
      "Spring Boot",
      "PostgreSQL"
    ],
    features: [
      "Little characters that react to you",
      "Cards whose characters leap from one to the next",
      "A keyboard of skills that shows where each was used",
      "A components page with editable examples",
      "Theme change that rewrites the page line by line",
      "Admin area for projects, posts, skills and messages",
      "Saved content for when the backend is offline"
    ]
  }
];

export default projects;
