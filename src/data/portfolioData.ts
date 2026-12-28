export interface ProjectMeta {
  role: string;
  type: string;
  platform: string;
}

export interface PrototypeLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  theme: 'emerald' | 'teal' | 'green';
  featured?: boolean;
  fullWidth?: boolean;
  year: string;
  coverImage: string;
  gallery: string[];
  galleryCaptions?: string[];
  prototypeUrl?: string;
  prototypeLinks?: PrototypeLink[];
  liveDemoUrl?: string;
  videoUrl?: string;
  videoType?: 'file' | 'embed';
  meta: ProjectMeta;
  overview: string;
  challenge: string;
  solution: string;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description?: string;
  bullets?: string[];
  accent: 'violet' | 'emerald';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

export interface TechCategory {
  id: string;
  title: string;
  description?: string;
  icon: 'code' | 'globe' | 'ai' | 'tools';
  accent: 'fuchsia' | 'blue' | 'pink' | 'emerald';
  items: string[];
}

export const PORTFOLIO = {
  name: 'Luis Febrian',
  initials: 'LF',
  role: 'Interactive Design & Front-End Prototyping',
  availabilityBadge: 'Open for Feb 2027 Internship',
  navAvailability: 'Available',
  heroHeadlineBefore: 'I Design ',
  heroHeadlineAccent: 'Interactive',
  heroHeadlineAfter: ' Media & UI/UX Experiences.',
  heroDescription:
    'Computer Science student specializing in Interactive Multimedia at BINUS University, with hands-on experience in UI/UX design and interactive media development using Figma, Unity, and Vuforia. Backed by prior internship experience in a corporate digital media team, combining strong visual consistency with structured problem-solving.',
  profileImage: '/assets/aistudio/Gemini_Generated_Image_08cc0e2f06373b3e_c06814c4.jpeg',
  resumeUrl: '/assets/aistudio/Curriculum_Vitae_Luis_Febrian__1__4f0f04d4.pdf',
  email: 'luisfebrian27@gmail.com',
  year: '2026',
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/luisfebrian_?bqrl=MXJjNHE3bGF0czFlag%3D%3D&utm_source=qr',
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/6282211113262',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/luisfebrian',
    },
  ],
  contactSocials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/luisfebrian',
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/6282211113262',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/luisfebrian_?bqrl=MXJjNHE3bGF0czFlag%3D%3D&utm_source=qr',
    },
  ],
  projects: [
    {
      id: 'faunadex',
      title: 'FaunaDex',
      subtitle:
        'Marker-based Augmented Reality educational app with 3D animal models, animations, and voiceover audio.',
      tags: ['AR / 3D', 'UNITY'],
      theme: 'emerald',
      featured: true,
      year: '2024',
      coverImage: '/assets/aistudio/faunadexcardmockup_65e429ba.jpeg',
      gallery: [
        '/assets/aistudio/faunadexcardmockup_65e429ba.jpeg',
        '/assets/aistudio/1_67c6495c.png',
        '/assets/aistudio/2_07dcccae.png',
      ],
      videoUrl: '/assets/aistudio/vidfaunadex_b9304b54.mov',
      videoType: 'file',
      meta: {
        role: 'Interactive Media Developer',
        type: 'AR Educational App',
        platform: 'Android (Unity & Vuforia)',
      },
      overview:
        'FaunaDex is a marker-based Augmented Reality learning app that brings printed animal cards to life with animated 3D models, interactive controls, and educational voiceover narration.',
      challenge:
        'Keeping 3D models visually engaging while maintaining stable marker tracking and smooth frame rates on mobile devices required careful asset optimization and clear UI guidance.',
      solution:
        'Built an intuitive Unity + Vuforia pipeline combining lightweight animated 3D animal assets, responsive camera tracking prompts, and synchronized voiceover playback for effortless exploration.',
      stack: ['Unity', 'Vuforia', 'C#', '3D Animation', 'Audio Voiceover'],
    },
    {
      id: 'bandby',
      title: 'BandBy',
      subtitle: 'Smartband wearable concept and companion app UI/UX design.',
      tags: ['UI/UX', 'FIGMA'],
      theme: 'teal',
      year: '2024',
      coverImage: '/assets/aistudio/bandby1_21d15abc.jpg',
      gallery: [
        '/assets/aistudio/bandby1_21d15abc.jpg',
        '/assets/aistudio/bandbyui_ccc0ed20.jpg',
        '/assets/aistudio/bandbylogo_6b49e924.jpg',
        '/assets/aistudio/bandbylogoapp_a968202c.jpg',
      ],
      prototypeUrl:
        'https://www.figma.com/proto/JKgZBPGVpnJ4fJ0ZAOdhjH/Bandby?node-id=1-1158&t=tCyU69VLhgw7VCSk-1&starting-point-node-id=1%3A1158',
      prototypeLinks: [
        {
          label: 'Smartphone Prototype',
          url: 'https://www.figma.com/proto/JKgZBPGVpnJ4fJ0ZAOdhjH/Bandby?node-id=1-1158&t=tCyU69VLhgw7VCSk-1&starting-point-node-id=1%3A1158',
        },
        {
          label: 'Smartband Prototype',
          url: 'https://www.figma.com/proto/CWPYI6vXvrNJqwyAYiwKIr/ui-smartwatch-bandby?node-id=28-175&t=5bFZXLFhbjf5cSP1-1&starting-point-node-id=28%3A46',
        },
      ],
      meta: {
        role: 'UI/UX Designer',
        type: 'Wearable & App Concept',
        platform: 'Smartband & Mobile UI',
      },
      overview:
        'BandBy is a smartband wearable concept paired with a companion mobile app interface, designed to organize daily activity metrics, sleep insights, and wellness goals into a calm, readable experience.',
      challenge:
        'Wearable screens offer minimal display space while companion apps often overwhelm users with cluttered charts and fragmented navigation, making daily health check-ins feel tedious.',
      solution:
        'Created a modular component library in Figma covering both glanceable smartband UI states and structured mobile companion screens with clear typographic hierarchy and interactive flows.',
      stack: ['Figma', 'Wearable UI', 'Design System', 'Interactive Prototyping'],
    },
    {
      id: 'betterme',
      title: 'BetterMe',
      subtitle: 'Web UI/UX concept redesign and interactive flow.',
      tags: ['UI/UX CONCEPT', 'FIGMA'],
      theme: 'green',
      year: '2024',
      coverImage: '/assets/aistudio/11_f3bf85cf.png',
      gallery: [
        '/assets/aistudio/11_f3bf85cf.png',
        '/assets/aistudio/10_622e5d6d.png',
        '/assets/aistudio/7_ee3d839c.png',
        '/assets/aistudio/2_5a158437.png',
        '/assets/aistudio/12_d21e6d29.png',
      ],
      galleryCaptions: [
        'Statistics & wellness metrics dashboard',
        'Daily schedule & routine cards',
        'Sleep quality chart & tracker',
        'Better Assistant chat interface',
        'Subscription & payment history',
      ],
      prototypeUrl:
        'https://www.figma.com/proto/rJZxZx3x4v6SWRsVJvYtIm/Better-Me?node-id=1-2&t=4Otm1Dz5Jiy8SzMY-1',
      prototypeLinks: [
        {
          label: 'Prototype',
          url: 'https://www.figma.com/proto/rJZxZx3x4v6SWRsVJvYtIm/Better-Me?node-id=1-2&t=4Otm1Dz5Jiy8SzMY-1',
        },
      ],
      meta: {
        role: 'UI/UX Designer',
        type: 'Web Concept Redesign',
        platform: 'Desktop Web',
      },
      overview:
        'BetterMe is a web/desktop UI/UX concept redesign focused on streamlining onboarding, habit tracking, and everyday self-improvement navigation across wide-screen layouts with consistent visual polish.',
      challenge:
        'Balancing rich personalization options and dashboard insights with minimal cognitive load on desktop web viewports during setup and recurring daily check-ins.',
      solution:
        'Re-architected the core user journey in Figma with cleaner desktop layouts, structured grid spacing, and clickable web prototype transitions to validate flow clarity.',
      stack: ['Figma', 'Web UI/UX', 'User Flows', 'Interactive Prototyping'],
    },
    {
      id: 'freshlyze',
      title: 'Freshlyze',
      subtitle: 'AI web app for fruit and vegetable freshness detection powered by Google API.',
      tags: ['AI WEB', 'GOOGLE API'],
      theme: 'emerald',
      fullWidth: true,
      year: '2024',
      coverImage: '/assets/aistudio/freshlyze_c44fcd7f.png',
      gallery: [
        '/assets/aistudio/freshlyze_c44fcd7f.png',
        '/assets/aistudio/freshlyze1_54748730.png',
      ],
      galleryCaptions: [
        'UI landing & image upload view',
        'AI freshness detection result & storage guidance',
      ],
      liveDemoUrl: 'https://freshlyze.vercel.app',
      meta: {
        role: 'Developer',
        type: 'AI Web App',
        platform: 'Web App',
      },
      overview:
        'Freshlyze is an AI-powered web application that helps users evaluate fruit and vegetable freshness in seconds. Users can upload or capture a photo and receive visual quality indicators, shelf-life estimates, storage tips, and nutrition highlights.',
      challenge:
        'Translating complex visual freshness assessment into a fast, approachable interface that delivers clear, actionable guidance rather than raw confidence scores.',
      solution:
        'Integrated Google API for image analysis behind a clean drag-and-drop upload experience, presenting results with a clear freshness percentage gauge, ripeness status, visual breakdown, and practical kitchen recommendations.',
      stack: ['Google API', 'AI Vision', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    },
  ] as ProjectItem[],
  experiences: [
    {
      id: 'exp-1',
      role: 'Social Media Officer (Internship)',
      company: 'PT. MNC Portal Indonesia, Jakarta Pusat',
      period: 'Jan 2023 – May 2023',
      bullets: [
        'Designed visual assets and Instagram posts aligned with brand guidelines, campaign objectives, and publishing schedules.',
        'Planned and scheduled social media content consistently to support audience engagement across digital channels.',
      ],
      accent: 'violet',
    },
  ] as ExperienceItem[],
  education: [
    {
      id: 'edu-1',
      institution: 'BINUS University',
      degree: 'Undergraduate, Computer Science',
      period: 'Jan 2024 – Jan 2028',
      description: 'Streaming: Interactive Multimedia',
    },
    {
      id: 'edu-2',
      institution: 'Global Multimedia Creative School',
      degree: 'Vocational High School Diploma, Digital Communication and Media/Multimedia',
      period: 'Jan 2021 – Jan 2024',
    },
  ] as EducationItem[],
  techStack: [
    {
      id: 'languages',
      title: 'Languages',
      icon: 'code',
      accent: 'fuchsia',
      items: ['TypeScript', 'Python', 'JavaScript', 'C++'],
    },
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: 'globe',
      accent: 'blue',
      items: ['Next.js / React', 'Tailwind CSS', 'Modern CSS'],
    },
    {
      id: 'tools',
      title: 'Tools',
      icon: 'tools',
      accent: 'emerald',
      items: ['Git & GitHub', 'Figma', 'Unity', 'Vuforia', 'Vercel', 'Google Gemini API'],
    },
  ] as TechCategory[],
};
