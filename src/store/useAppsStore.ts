import {
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  User,
  type LucideIcon,
} from 'lucide-react'
import { create } from 'zustand'
import type { AppId } from '../data/portfolio'
import { useWindowsStore } from './windows'

export interface AppDefinition {
  id: AppId
  title: string
  icon: LucideIcon
}

export interface OpenAppPayload {
  projectId?: string
}

export const APPS: AppDefinition[] = [
  { id: 'about', title: 'About Me', icon: User },
  { id: 'skills', title: 'Skills', icon: Code2 },
  { id: 'projects', title: 'Projects', icon: FolderGit2 },
  { id: 'education', title: 'Education', icon: GraduationCap },
  { id: 'contact', title: 'Contact', icon: Mail },
  { id: 'resume', title: 'Resume', icon: FileText },
]

export function getAppDefinition(id: AppId): AppDefinition {
  return APPS.find((app) => app.id === id) ?? APPS[0]
}

interface AppsState {
  apps: AppDefinition[]
  openApp: (id: AppId, payload?: OpenAppPayload) => void
}

export const useAppsStore = create<AppsState>(() => ({
  apps: APPS,
  openApp: (id, payload) => {
    useWindowsStore.getState().openApp(id, payload)
  },
}))
