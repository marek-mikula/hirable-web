import type { Note } from '~/repositories/resources'

export class NotePolicy {
  public update(note: Note): boolean {
    const { user } = useAuth()

    if (!user.value) {
      return false
    }

    return note.userId === user.value.id
  }

  public delete(note: Note): boolean {
    return this.update(note)
  }
}
