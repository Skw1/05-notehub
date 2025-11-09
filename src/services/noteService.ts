import axios from 'axios';
import type { Note, NotePost, NoteId } from '../types/note';

interface NotesHttpResponse {
  notes: Note[];
  totalPages: number;
}

const BASE_URL = 'https://notehub-public.goit.study/api/notes';
const AUTH_HEADER = {
  Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
};

export const fetchNotes = async (
  query: string,
  page: number
): Promise<NotesHttpResponse> => {
  const { data } = await axios.get<NotesHttpResponse>(BASE_URL, {
    params: { search: query, page, perPage: 12 },
    headers: AUTH_HEADER,
  });
  return data;
};

export const createNote = async (note: NotePost): Promise<Note> => {
  const { data } = await axios.post<Note>(BASE_URL, note, {
    headers: AUTH_HEADER,
  });
  return data;
};

export const deleteNote = async (id: NoteId): Promise<Note> => {
  const { data } = await axios.delete<Note>(`${BASE_URL}/${id}`, {
    headers: AUTH_HEADER,
  });
  return data;
};
