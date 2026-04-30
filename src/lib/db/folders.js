import { getDB } from './index';

const generateId = () => {
  if (typeof window !== 'undefined' && window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const createFolder = async (name, parentId = 'root') => {
  const db = await getDB();
  const folder = {
    id: generateId(),
    name,
    parentId,
    createdAt: new Date().toISOString(),
  };
  await db.put('folders', folder);
  return folder;
};

export const getAllFolders = async () => {
  const db = await getDB();
  return db.getAll('folders');
};

export const getFoldersByParent = async (parentId) => {
  const db = await getDB();
  return db.getAllFromIndex('folders', 'parentId', parentId);
};

export const deleteFolder = async (id) => {
  const db = await getDB();
  // Note: Recursive deletion should be handled in the UI or a helper
  await db.delete('folders', id);
};

export const updateFolder = async (id, updates) => {
  const db = await getDB();
  const folder = await db.get('folders', id);
  if (!folder) throw new Error('Folder not found');

  const updatedFolder = {
    ...folder,
    ...updates,
  };
  await db.put('folders', updatedFolder);
  return updatedFolder;
};
