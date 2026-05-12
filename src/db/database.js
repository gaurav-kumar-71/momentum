import { openDB } from 'idb';

const DB_NAME = 'momentum_v1';
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('habits')) {
        const habitStore = db.createObjectStore('habits', { keyPath: 'id' });
        habitStore.createIndex('category', 'category');
      }
      if (!db.objectStoreNames.contains('completions')) {
        const completionStore = db.createObjectStore('completions', { keyPath: 'id' });
        completionStore.createIndex('habitId', 'habitId');
        completionStore.createIndex('date', 'date');
      }
    },
  });
}

// Habits
export async function getHabits() {
  const db = await initDB();
  return db.getAll('habits');
}

export async function saveHabit(habit) {
  const db = await initDB();
  return db.put('habits', habit);
}

export async function deleteHabitDB(id) {
  const db = await initDB();
  return db.delete('habits', id);
}

// Completions
export async function getCompletions() {
  const db = await initDB();
  return db.getAll('completions');
}

export async function saveCompletion(completion) {
  const db = await initDB();
  return db.put('completions', completion);
}

export async function deleteCompletionDB(id) {
  const db = await initDB();
  return db.delete('completions', id);
}

// Data Management
export async function exportAllData() {
  const db = await initDB();
  const habits = await db.getAll('habits');
  const completions = await db.getAll('completions');
  return JSON.stringify({ habits, completions });
}

export async function importAllData(jsonData) {
  const { habits, completions } = JSON.parse(jsonData);
  const db = await initDB();
  const tx = db.transaction(['habits', 'completions'], 'readwrite');
  
  await tx.objectStore('habits').clear();
  await tx.objectStore('completions').clear();
  
  for (const h of habits) tx.objectStore('habits').put(h);
  for (const c of completions) tx.objectStore('completions').put(c);
  
  await tx.done;
}

export async function clearAllData() {
  const db = await initDB();
  const tx = db.transaction(['habits', 'completions'], 'readwrite');
  await tx.objectStore('habits').clear();
  await tx.objectStore('completions').clear();
  await tx.done;
}
