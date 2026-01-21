import type { AuthUser, NoteShow, User } from '~/repositories/resources'

export function noteUser(id: number, fullName: string): User {
  return { id, fullName, label: fullName } as User
}

export function authUser(id: number): AuthUser {
  return { id, fullName: 'Auth User' } as AuthUser
}

export function noteShow(overrides: Partial<NoteShow> = {}): NoteShow {
  return {
    id: 10,
    userId: 1,
    notableId: 3,
    content: 'Call the candidate back.',
    remindAt: null,
    remindedAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    user: noteUser(1, 'Jane Author'),
    mentionedUsers: [],
    ...overrides,
  }
}
