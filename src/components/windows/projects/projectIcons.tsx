import { FolderGit2, Library, Share2, ShoppingBag, Tv } from 'lucide-react'

interface ProjectIconProps {
  projectId: string
  className?: string
}

export function ProjectIcon({ projectId, className = 'h-4 w-4' }: ProjectIconProps) {
  switch (projectId) {
    case 'online-bookstore':
      return <ShoppingBag className={className} aria-hidden="true" />
    case 'weshare':
      return <Share2 className={className} aria-hidden="true" />
    case 'library-management':
      return <Library className={className} aria-hidden="true" />
    case 'media-remote-controller':
      return <Tv className={className} aria-hidden="true" />
    default:
      return <FolderGit2 className={className} aria-hidden="true" />
  }
}
