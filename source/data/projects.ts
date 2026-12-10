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
    techStack: ['React', 'TypeScript', 'Auth0', 'Vitest'],
    repoUrl: 'https://github.com/Koanga-2026/PetPals',
  },
  {
    id: 'KinTree',
    title:
      'KinTree - Management app for before/after school care providers, including holiday programmes',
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
