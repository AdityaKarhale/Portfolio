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

interface AppsState {
  apps: AppDefinition[]
  runningApps: AppId[]
  openApp: (id: AppId, payload?: OpenAppPayload) => void
}

export const useAppsStore = create<AppsState>(() => ({
  apps: APPS,
  runningApps: [],
  openApp: (id, payload) => {
    if (payload) {
      console.log(id, payload)
    } else {
      console.log(id)
    }
  },
}))
