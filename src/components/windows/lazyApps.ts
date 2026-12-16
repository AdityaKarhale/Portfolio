import { lazy } from 'react'
import type { AppId } from '../../data/portfolio'

const loaders = {
  about: () => import('./About').then((m) => ({ default: m.About })),
  skills: () => import('./Skills').then((m) => ({ default: m.Skills })),
  projects: () => import('./Projects').then((m) => ({ default: m.Projects })),
  education: () => import('./Education').then((m) => ({ default: m.Education })),
  contact: () => import('./Contact').then((m) => ({ default: m.Contact })),
  resume: () => import('./Resume').then((m) => ({ default: m.Resume })),
}

export const LazyAbout = lazy(loaders.about)
export const LazySkills = lazy(loaders.skills)
export const LazyProjects = lazy(loaders.projects)
export const LazyEducation = lazy(loaders.education)
export const LazyContact = lazy(loaders.contact)
export const LazyResume = lazy(loaders.resume)

export function preloadAppWindow(appId: AppId): void {
  void loaders[appId]()
}
