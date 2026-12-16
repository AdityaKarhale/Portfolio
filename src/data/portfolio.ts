export type AppId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'contact'
  | 'resume'

export interface PortfolioProfile {
  name: string
  role: string
  tagline: string
  resumeUrl: string
}

export interface PortfolioData {
  profile: PortfolioProfile
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Aditya Karhale',
    role: 'Software Engineer',
    tagline: 'B.Tech Computer Science Student',
    resumeUrl: '/Aditya_Karhale_Resume.pdf',
  },
}
