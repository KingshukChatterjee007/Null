import { getDB } from './index';


const generateId = () => {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const createNote = async (noteData = {}) => {
  const db = await getDB();
  const note = {
    id: generateId(),
    title: 'Untitled Note',
    content: '',
    folderId: 'root',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    synced: false,
    ...noteData,
  };
  await db.put('notes', note);
  return note;
};

export const getAllNotes = async () => {
  const db = await getDB();
  return db.getAll('notes');
};

export const getNoteById = async (id) => {
  const db = await getDB();
  return db.get('notes', id);
};

export const updateNote = async (id, updates) => {
  const db = await getDB();
  const note = await db.get('notes', id);
  if (!note) throw new Error('Note not found');

  const updatedNote = {
    ...note,
    ...updates,
    updatedAt: new Date().toISOString(),
    synced: false,
  };
  await db.put('notes', updatedNote);
  return updatedNote;
};

export const deleteNote = async (id) => {
  const db = await getDB();
  await db.delete('notes', id);
};

export const getNotesByFolder = async (folderId) => {
  const db = await getDB();
  return db.getAllFromIndex('notes', 'folderId', folderId);
};
