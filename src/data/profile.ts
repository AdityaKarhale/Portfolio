export type SocialLinkId = 'github' | 'linkedin' | 'email'

export interface SocialLink {
  id: SocialLinkId
  label: string
  href: string
}

export interface ProfileData {
  name: string
  initials: string
  subtitle: string
  githubUsername: string
  githubUrl: string
  hero: {
    greeting: string
    roles: string[]
    bio: string
  }
  currentlyBuilding: string[]
  stickyNoteDefault: string
  resumeUrl: string
  resumeFilename: string
  links: SocialLink[]
}

export const profile: ProfileData = {
  name: 'Aditya Karhale',
  initials: 'A',
  subtitle: 'Software Engineer (Trainee) | Computer Science Student',
  githubUsername: 'AdityaKarhale',
  githubUrl: 'https://github.com/AdityaKarhale',
  hero: {
    greeting: "Hi, I'm",
    roles: [
      'Software Engineer Trainee',
      'Backend & Database Developer',
      'Full-Stack Builder',
    ],
    bio: 'Computer Science student building scalable backend systems and reliable relational databases.',
  },
  currentlyBuilding: [
    'Advanced SQL & Query Optimization',
    'SSRS',
    'Crystal Reports',
    'JUnit Testing',
  ],
  stickyNoteDefault: 'Double-click to edit. Welcome to my portfolio!',
  resumeUrl: '/Aditya_Karhale_Resume.pdf',
  resumeFilename: 'Aditya_Karhale_Resume.pdf',
  links: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/AdityaKarhale',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/aditya-karhale-9992b7292',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:aditya.jnec@gmail.com',
    },
  ],
}
