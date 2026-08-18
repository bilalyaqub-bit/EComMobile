// Minimal IndexedDB wrapper for storing user-imported reference image collections.
// No external deps - keeps the app fully client-side and offline-capable.

const DB_NAME = 'drawgym';
const DB_VERSION = 1;
const STORE_COLLECTIONS = 'collections';
const STORE_IMAGES = 'images';

let dbPromise = null;

function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_COLLECTIONS)) {
        db.createObjectStore(STORE_COLLECTIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_IMAGES)) {
        const store = db.createObjectStore(STORE_IMAGES, { keyPath: 'id' });
        store.createIndex('collectionId', 'collectionId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}

async function tx(storeNames, mode) {
  const db = await openDb();
  return db.transaction(storeNames, mode);
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export async function listCollections() {
  const t = await tx([STORE_COLLECTIONS], 'readonly');
  return new Promise((resolve, reject) => {
    const req = t.objectStore(STORE_COLLECTIONS).getAll();
    req.onsuccess = () => resolve(req.result.sort((a, b) => b.createdAt - a.createdAt));
    req.onerror = () => reject(req.error);
  });
}

export async function getCollection(id) {
  const t = await tx([STORE_COLLECTIONS], 'readonly');
  return new Promise((resolve, reject) => {
    const req = t.objectStore(STORE_COLLECTIONS).get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function createCollection({ name, files }) {
  const id = uid();
  const collection = {
    id,
    name: name || 'Untitled set',
    imageCount: files.length,
    createdAt: Date.now()
  };

  const t = await tx([STORE_COLLECTIONS, STORE_IMAGES], 'readwrite');
  t.objectStore(STORE_COLLECTIONS).put(collection);
  const imageStore = t.objectStore(STORE_IMAGES);
  files.forEach((file, index) => {
    imageStore.put({
      id: uid(),
      collectionId: id,
      order: index,
      blob: file,
      type: file.type
    });
  });

  await new Promise((resolve, reject) => {
    t.oncomplete = resolve;
    t.onerror = () => reject(t.error);
  });

  return collection;
}

export async function deleteCollection(id) {
  const images = await listImages(id);
  const t = await tx([STORE_COLLECTIONS, STORE_IMAGES], 'readwrite');
  t.objectStore(STORE_COLLECTIONS).delete(id);
  const imageStore = t.objectStore(STORE_IMAGES);
  images.forEach((img) => imageStore.delete(img.id));
  return new Promise((resolve, reject) => {
    t.oncomplete = resolve;
    t.onerror = () => reject(t.error);
  });
}

export async function listImages(collectionId) {
  const t = await tx([STORE_IMAGES], 'readonly');
  return new Promise((resolve, reject) => {
    const index = t.objectStore(STORE_IMAGES).index('collectionId');
    const req = index.getAll(IDBKeyRange.only(collectionId));
    req.onsuccess = () => resolve(req.result.sort((a, b) => a.order - b.order));
    req.onerror = () => reject(req.error);
  });
}
