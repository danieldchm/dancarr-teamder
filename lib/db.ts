import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'data.json');

export interface Student {
  id: string;
  name: string;
  photoUrl: string;
  linkedin: string;
  bio: string;
  hardSkills: string[];
  softSkills: string[];
  availability: 'Online' | 'Presencial' | 'Ambos';
  groupId?: number;
}

export interface Session {
  id: string;
  name: string;
  description: string;
  groupSize: number;
  referenceMaterial: string;
  students: Student[];
  status: 'waiting' | 'matchmaking' | 'done';
  groups: Student[][];
}

interface DbData {
  sessions: Record<string, Session>;
}

const defaultData: DbData = { sessions: {} };

function readDb(): DbData {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
      return defaultData;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return defaultData;
  }
}

function writeDb(data: DbData) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (e) {}
}

export const db = {
  getSession(id: string): Session | undefined {
    return readDb().sessions[id];
  },
  createSession(session: Omit<Session, 'id' | 'students' | 'status' | 'groups'>): Session {
    const data = readDb();
    const id = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newSession: Session = { ...session, id, students: [], status: 'waiting', groups: [] };
    data.sessions[id] = newSession;
    writeDb(data);
    return newSession;
  },
  addStudent(sessionId: string, student: Student) {
    const data = readDb();
    if (data.sessions[sessionId]) {
      data.sessions[sessionId].students = data.sessions[sessionId].students.filter(s => s.id !== student.id);
      data.sessions[sessionId].students.push(student);
      writeDb(data);
    }
  },
  updateSession(sessionId: string, updates: Partial<Session>) {
    const data = readDb();
    if (data.sessions[sessionId]) {
      data.sessions[sessionId] = { ...data.sessions[sessionId], ...updates };
      writeDb(data);
    }
  }
};
