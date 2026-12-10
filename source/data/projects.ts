export interface ProjectImage {
  url: string
  caption?: string
}

export interface ProjectItem {
  id: string
  title: string
  role: string
  period: string
  summary: string
  highlights: string[]
  reflections: string
  techStack: string[]
  repoUrl?: string
  liveUrl?: string
  videoUrl?: string
  videoType?: 'embed' | 'mp4'
  videoCaption?: string
  images?: ProjectImage[]
  featured?: boolean
}

export const portfolioProjects: ProjectItem[] = [
  {
    id: 'waggle',
    title: 'Waggle',
    role: 'Product Owner & Full-Stack Developer',
    period: 'Dec 2026 · Final Group Project',
    summary:
      'A full-stack web app that helps dog owners connect and schedule safe local playdates, built as our Dev Academy Kōanga 2026 final group project.',
    highlights: [
      'Led product vision, user stories and sprint prioritisation as Product Owner while protecting team flow and agile rituals.',
      'Built interactive swipe/match UI with smooth animations using Tailwind CSS.',
      'Supported integrated Supabase authentication, PostgreSQL schema and Row-Level Security (RLS).',
    ],
    reflections:
      'Working to build this app whilst remaining aligned to the vision of user experience really helped me to remain locked-in! As the product owner, i felt i was responsible for sustaining that alignment amongst my team members so i floated between back / front-end support. I led the styling of our page using Tailwind CSS along with Kathleen. I also created the swipe-actions and display cards when searching and matching. This project helped me grow in my learning, particularly with Supabase realtime and Tailwind CSS while creating many opportunities to apply my Dev Academy and Personal Project learnings. A new learning was the motion tech stack - for my swipe actions which took me a bit of time because this was a much needed feature for our app. This was extremely fun learning and i am looking forward to future apps where i can apply this new learning.',
    techStack: [
      'React',
      'TypeScript',
      'Motion',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    repoUrl: 'https://github.com/Koanga-2026/Waggle',
    videoUrl:
      'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/Waggle-presentation.mp4',
    videoType: 'mp4',
    videoCaption:
      'Waggle Team Presentation Dev Academy Kōanga 26 Showcase - Product Owner: David Lepou, Agile Facilitator: Kathleen Nuku, Git Keeper: Travis Nicol',
    featured: true,
  },
  {
    id: 'petpals',
    title: 'PetPals',
    role: 'Full-Stack Developer',
    period: 'Nov 2026',
    summary:
      'A full-stack pet profile and gallery platform allowing users to adopt pets, featuring third-party authentication and protected user actions.',
    highlights: [
      'Integrated Auth0 login/logout flows and protected API endpoints.',
      'Succesfully integrate Auth testing',
    ],
    images: [
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/PetPals1.png',
        caption:
          'PetPals homepage with sign in (Auth0) ability and NavBar to navigate screens, pet images load on to homepage with ability to scroll through different pets',
      },
    ],
    reflections:
      'This was an awesome experience, having our Facilitators step-in and provide live examples of how a dev team works in the real world. They acted as the product owner / Agile Facilitator and Git-Keeper, and we were their dev team. They allocated us in teams of two focussing on different areas of the project. My team mate was Josh, an awesome up and coming dev, and we were responsible for Auth: sign in / out and sign up. This was a real battle, because we had only learned Auth a week prior, so we utilised this as more learning and practice. Another requirement was that we had to conduct Auth testing, which we had never done before. Luckily, our facilitators were available for support and we also had a bonus lecture as a resource. Whilst this was a long battle, we finally got there in the end and managed to successfully create logins using AUth0, and all our written tests passed!',
    techStack: ['React', 'TypeScript', 'Auth0', 'Vitest'],
    repoUrl: 'https://github.com/Koanga-2026/PetPals',
  },
  {
    id: 'tastes-of-the-pasefika',
    title: 'Tastes of the Pasefika',
    role: 'Solo Full-Stack Developer',
    period: 'Nov 2026 · Full-Stack Assessment',
    summary:
      'A hub for traditional Polynesian recipes—my first full-stack web application built solo and a passed full-stack assessment deployed on Render.',
    highlights: [
      'Passed my first full-stack assessment by building the entire stack end-to-end on my own.',
      'Designed the database schema and built Knex migrations and seed data for traditional Polynesian recipes.',
      'Built backend API routes tested with Postman and connected React UI components with React Query hooks (useQuery & useMutation) for full CRUD.',
    ],
    images: [
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/pasefika.png',
        caption:
          'Tase of the Pasefika App - about page talking about me and why i built this app',
      },
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/pasefikarecipes.png',
        caption:
          'The recipe list from across the Pasefika - you can add your own!!',
      },
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/pasefikaRecipeDetail.png',
        caption:
          'A view of a single recipe with the ability to like from your corner of the pacific with the flag buttons and share your memory of the recipe!',
      },
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/pasefikaStories.png',
        caption:
          'A place where you can view all recipe stories so that you can reminisce with your brothers and sisters from across the Pasefika',
      },
    ],
    reflections:
      'This was my first end-to-end full-stack app built completely on my own and passing the assessment gave me a huge boost of confidence. Moving from database migrations and seeds to backend routes, React Query hooks and deploying to Render helped everything click together as a complete system.',
    techStack: [
      'React',
      'TypeScript',
      'React Query',
      'Node.js',
      'Express',
      'Knex',
      'Render',
    ],
    repoUrl: 'https://github.com/dave-lepou/tastes-of-the-pasefika',
    liveUrl: 'https://tastes-of-the-pasefika.onrender.com',
  },
  {
    id: 'KinTree',
    title: 'KinTree',
    role: 'Full Stack Developer',
    period: 'In progress',
    summary:
      'A cross-platform React, React Native & Expo web / mobile app that I am building as a personal project.',
    highlights: [
      'Continued learning and application toward Supabase: Database, Auth and realtime application.',
      'Continued learning toward React Native learning during Bootcamp.',
      'Using app to apply best practices learned during Dev Academy journey. Eventually looking at deploying, shipping and advertising to childcare providers',
    ],
    images: [
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/KinTree3.png',
        caption:
          'KinTree Sign in / Sign up screen using Supabase Auth adding user role types for different levelled permissions',
      },
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/KinTree2.png',
        caption:
          'Admin (user role) dashboard view of current sites and ability to view rosters',
      },
      {
        url: 'https://cwrxiqywmskvzfhcffhl.supabase.co/storage/v1/object/public/Portfolio%20files/KinTree1.png',
        caption:
          'Site roster views, clickable profiles with child information and Authorised pick-up list',
      },
    ],
    reflections:
      'I actually started planning this app early in my Dev Academy journey, during our Foundations phase and with my bootcamp learning, the rough plan and vision eventuated into weeks of structured planning and wireframing. I had conversations with my facilitator David, who guided me through and prompted some considerations around research, in particular, he mentioned laws around storage of sensitive information which eventually led me to supabase! The planning halted and i spent weeks researching supabase and data sovereignty laws to eventually start my build. I am extremely happy with what i have built so far and am looking forward to finishing this build to ship! Watch this space...',
    techStack: [
      'React',
      'React Native',
      'Supabase - Auth, Realtime',
      'Expo',
      'TypeScript',
      'jsPDF',
    ],
  },
]
