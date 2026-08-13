export type Locale = 'en' | 'fr'

export type AppId =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'terminal'
  | 'cv'
  | 'contact'
  | 'settings'

export type WindowBounds = { x: number; y: number; width: number; height: number }
export type Viewport = { width: number; height: number }

export type Experience = {
  role: string
  company: string
  location: string
  dates: string
  bullets: string[]
  technologies: string[]
}

export type Project = {
  name: string
  type: string
  summary: string
  bullets: string[]
  technologies: string[]
  category: 'featured' | 'cloud' | 'fullStack'
  metrics: { label: string; value: string }[]
}

export type LocalizedContent = {
  navigation: Record<AppId, string>
  shell: {
    activities: string
    available: string
    language: string
    open: string
    close: string
    minimize: string
    maximize: string
    restore: string
    skip: string
    systemReady: string
    desktopHint: string
  }
  about: {
    eyebrow: string
    title: string
    titleAccent: string
    summary: string
    exploreProjects: string
    downloadCv: string
    facts: { value: string; label: string }[]
    terminalLines: string[]
  }
  experience: {
    title: string
    subtitle: string
    current: string
    items: Experience[]
  }
  projects: {
    title: string
    subtitle: string
    filters: Record<'featured' | 'all' | 'cloud' | 'fullStack', string>
    featuredLabel: string
    items: Project[]
  }
  skills: {
    title: string
    subtitle: string
    categories: { name: string; command: string; skills: string[] }[]
  }
  terminal: {
    title: string
    subtitle: string
    prompt: string
    placeholder: string
    help: string
    unknown: string
    outputs: Record<'whoami' | 'about' | 'skills' | 'experience' | 'projects' | 'contact' | 'availability' | 'clear', string[]>
  }
  cv: { title: string; subtitle: string; open: string; download: string; fallback: string }
  contact: {
    title: string
    subtitle: string
    email: string
    phone: string
    location: string
    linkedin: string
    emailAction: string
    callAction: string
    linkedinAction: string
  }
  settings: {
    title: string
    subtitle: string
    language: string
    reducedMotion: string
    replayBoot: string
    on: string
    off: string
  }
}

export type WindowState = {
  appId: AppId
  bounds: WindowBounds
  restoredBounds: WindowBounds
  isMinimized: boolean
  isMaximized: boolean
  zIndex: number
}

export type DesktopState = {
  windows: WindowState[]
  focusedApp: AppId | null
  bootComplete: boolean
  bootSkipped: boolean
  isMobile: boolean
  viewport: Viewport
  nextZIndex: number
}

export type DesktopAction =
  | { type: 'open-app'; appId: AppId }
  | { type: 'focus-app'; appId: AppId }
  | { type: 'close-app'; appId: AppId }
  | { type: 'minimize-app'; appId: AppId }
  | { type: 'toggle-maximize'; appId: AppId }
  | { type: 'move-app'; appId: AppId; x: number; y: number }
  | { type: 'resize-app'; appId: AppId; width: number; height: number }
  | { type: 'boot-complete' }
  | { type: 'skip-boot' }
  | { type: 'set-viewport'; viewport: Viewport; isMobile: boolean }
