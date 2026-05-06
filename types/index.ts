export type UserRole = 'player' | 'list_helper' | 'list_moderator' | 'list_leader'

export interface Demon {
  id: string
  name: string
  position: number
  publisher: string
  verifier: string
  video_url: string
  thumbnail_url?: string
  level_id?: string
  points: number
  difficulty: string
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  username: string
  display_name: string
  country?: string
  discord_id?: string
  avatar_url?: string
  points: number
  is_banned: boolean
  role: UserRole
  created_at: string
}

export interface Record {
  id: string
  demon_id: string
  user_id: string
  video_url: string
  percentage: number
  status: 'pending' | 'approved' | 'rejected'
  mod_note?: string
  reviewed_by?: string
  submitted_at: string
  reviewed_at?: string
  demons?: Demon
  profiles?: Profile
}

export interface Clan {
  id: string
  name: string
  tag: string
  description?: string
  owner_id: string
  banner_url?: string
  points: number
  created_at: string
}

export const ROLE_LEVEL: Record<UserRole, number> = {
  player: 0,
  list_helper: 1,
  list_moderator: 2,
  list_leader: 3,
}

export const ROLE_LABEL: Record<UserRole, string> = {
  player: 'Player',
  list_helper: 'List Helper',
  list_moderator: 'List Moderator',
  list_leader: 'List Leader',
}

export const ROLE_COLOR: Record<UserRole, string> = {
  player: 'text-zinc-400',
  list_helper: 'text-green-400',
  list_moderator: 'text-blue-400',
  list_leader: 'text-yellow-400',
}

export function hasRole(userRole: UserRole, required: UserRole): boolean {
  return ROLE_LEVEL[userRole] >= ROLE_LEVEL[required]
}