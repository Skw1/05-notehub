export type NoteTag = 'Todo' | 'Work' | 'Personal' | 'Meeting' | 'Shopping';

export interface Note {
  id: string;
  title: string;
  content: string;
  tag: NoteTag;
}

export type NoteId = Note['id'];
export type NotePost = Omit<Note, 'id'>;
