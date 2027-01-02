import Storage from 'expo-sqlite/kv-store';
import { Language } from './texts';

// one diary entry
export type Entry = {
  id: number;    // time + number
  pain?: number; // 0, 1, 2 or 3
  med?: string;
  symptom?: number; // index in texts symptoms
  custom?: string; // own symptom
  note?: string;
  noTime?: boolean; // added later for a past day
};

export type NewEntry = Omit<Entry, 'id' | 'noTime'>;

export type Data = {
  entries: Entry[];
  meds: string[];
  mySymptoms: string[];
  background: string;
  textColor: string;
  language: Language;
  textScale: number; // 1, 1.25 or 1.5
};

export const startData: Data = {
  entries: [],
  meds: [],
  mySymptoms: [],
  background: '#262b28',
  textColor: '#ddd8c6',
  language: 'ru',
  textScale: 1,
};

export async function load(): Promise<Data> {
  const saved = await Storage.getItem('hush');
  if (saved === null) {
    return startData;
  }
  // take new settings from startData
  return { ...startData, ...JSON.parse(saved) };
}

export async function save(data: Data) {
  await Storage.setItem('hush', JSON.stringify(data));
}
