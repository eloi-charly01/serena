import * as SQLite from "expo-sqlite";

export interface MoodEntry {
  id?: number;
  moodLabel: string;
  date: string; // ISO string YYYY-MM-DD
}

export interface DiscoverItem {
  id?: number;
  title: string;
  description: string;
  emoji: string;
}

export interface JournalEntry {
  id?: number;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface AnalyticsEventRecord {
  id?: number;
  eventName: string;
  feature: string;
  entityId: string | null;
  value: number | null;
  payloadJson: string | null;
  eventAt: string;
}

const DATABASE_NAME = "serena.db";

export const initDatabase = async () => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS mood_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      moodLabel TEXT NOT NULL,
      date TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS discover_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      emoji TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS journal_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS analytics_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      eventName TEXT NOT NULL,
      feature TEXT NOT NULL,
      entityId TEXT,
      value REAL,
      payloadJson TEXT,
      eventAt TEXT NOT NULL
    );
  `);

  return db;
};

export const saveMood = async (moodLabel: string) => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const date = new Date().toISOString().split("T")[0];

  await db.runAsync(
    "INSERT OR REPLACE INTO mood_history (moodLabel, date) VALUES (?, ?)",
    [moodLabel, date],
  );
};

export const getTodayMood = async (): Promise<string | null> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const date = new Date().toISOString().split("T")[0];
  const result: any = await db.getFirstAsync(
    "SELECT moodLabel FROM mood_history WHERE date = ?",
    [date],
  );
  return result ? result.moodLabel : null;
};

export const seedDiscoverItems = async (items: DiscoverItem[]) => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const count: any = await db.getFirstAsync(
    "SELECT COUNT(*) as count FROM discover_items",
  );

  if (count.count === 0) {
    for (const item of items) {
      await db.runAsync(
        "INSERT INTO discover_items (title, description, emoji) VALUES (?, ?, ?)",
        [item.title, item.description, item.emoji],
      );
    }
  }
};

export const getDiscoverItems = async (): Promise<DiscoverItem[]> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  return await db.getAllAsync("SELECT * FROM discover_items");
};

export const saveJournalEntry = async (
  content: string,
): Promise<JournalEntry> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const timestamp = new Date().toISOString();
  const result = await db.runAsync(
    "INSERT INTO journal_entries (content, createdAt, updatedAt) VALUES (?, ?, ?)",
    [content, timestamp, timestamp],
  );

  return {
    id: Number(result.lastInsertRowId),
    content,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};

export const getJournalEntries = async (
  limit = 10,
): Promise<JournalEntry[]> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  return await db.getAllAsync(
    "SELECT * FROM journal_entries ORDER BY createdAt DESC LIMIT ?",
    [limit],
  );
};

export const saveAnalyticsEvent = async (
  event: Omit<AnalyticsEventRecord, "id" | "eventAt"> & { eventAt?: string },
): Promise<AnalyticsEventRecord> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  const eventAt = event.eventAt ?? new Date().toISOString();
  const result = await db.runAsync(
    `INSERT INTO analytics_events (
      eventName,
      feature,
      entityId,
      value,
      payloadJson,
      eventAt
    ) VALUES (?, ?, ?, ?, ?, ?)`,
    [
      event.eventName,
      event.feature,
      event.entityId,
      event.value,
      event.payloadJson,
      eventAt,
    ],
  );

  return {
    id: Number(result.lastInsertRowId),
    eventName: event.eventName,
    feature: event.feature,
    entityId: event.entityId,
    value: event.value,
    payloadJson: event.payloadJson,
    eventAt,
  };
};

export const getAnalyticsEventsSince = async (
  sinceIsoDate: string,
): Promise<AnalyticsEventRecord[]> => {
  const db = await SQLite.openDatabaseAsync(DATABASE_NAME);
  return await db.getAllAsync(
    "SELECT * FROM analytics_events WHERE eventAt >= ? ORDER BY eventAt ASC",
    [sinceIsoDate],
  );
};
