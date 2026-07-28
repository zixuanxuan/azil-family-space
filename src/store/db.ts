import Dexie, { Table } from 'dexie'

export interface Memo {
  id: string; title: string; content: string; role: string; tags: string[]; createdAt: number; updatedAt: number
}

export interface Task {
  id: string; role: string; text: string; done: boolean; category: string; createdAt: number
}

export interface FeedingRecord {
  id: string; date: string; meal: string; foods: string[]; reaction: string; note: string
}

export interface GrowthRecord {
  id: string; date: string; weight: number; height: number; milestone: string
}

export interface CheckIn {
  id: string; role: string; date: string; activity: string; duration: number; note: string
}

class FamilyDB extends Dexie {
  memos!: Table<Memo, string>
  tasks!: Table<Task, string>
  feedingRecords!: Table<FeedingRecord, string>
  growthRecords!: Table<GrowthRecord, string>
  checkIns!: Table<CheckIn, string>

  constructor() {
    super('azi-family-space')
    this.version(1).stores({
      memos: 'id, role, createdAt',
      tasks: 'id, role, category, done',
      feedingRecords: 'id, date',
      growthRecords: 'id, date',
      checkIns: 'id, role, date'
    })
  }
}

export const db = new FamilyDB()
