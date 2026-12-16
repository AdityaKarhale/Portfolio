export type AppId =
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'contact'
  | 'resume'

export interface ProjectShortcut {
  id: string
  shortName: string
}

export const PROJECT_SHORTCUTS: ProjectShortcut[] = [
  { id: 'online-bookstore', shortName: 'Online Bookstore' },
  { id: 'weshare', shortName: 'WeShare' },
  { id: 'library-management', shortName: 'Library Management' },
  { id: 'media-remote-controller', shortName: 'Media Remote Controller' },
]

export const TOP_BAR_APPS: { id: AppId; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
  { id: 'resume', label: 'Resume' },
]

export const MOBILE_DOCK_APP_IDS: AppId[] = ['projects', 'about', 'contact', 'resume']
