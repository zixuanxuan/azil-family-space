import { create } from 'zustand'

export type Role = 'dad' | 'mom' | 'baby'

interface AppState {
  role: Role
  setRole: (role: Role) => void
  activeMenu: string
  setActiveMenu: (menu: string) => void
}

export const useAppStore = create<AppState>((set) => ({
  role: 'dad',
  setRole: (role) => set({ role, activeMenu: '' }),
  activeMenu: '',
  setActiveMenu: (menu) => set({ activeMenu: menu })
}))
