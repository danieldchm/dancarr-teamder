import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const { sessionId } = await req.json();
  const session = db.getSession(sessionId);
  if (!session) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  db.updateSession(sessionId, { status: 'matchmaking' });

  // Simulate AI processing delay
  await new Promise(res => setTimeout(res, 4000));

  // "AI Matchmaking" algorithm (Mock: shuffle and chunk)
  const students = [...session.students].sort(() => 0.5 - Math.random());
  const groups: any[][] = [];
  const size = Number(session.groupSize) || 4;
  
  for (let i = 0; i < students.length; i += size) {
    groups.push(students.slice(i, i + size));
  }

  db.updateSession(sessionId, { status: 'done', groups });

  return NextResponse.json({ success: true });
}
