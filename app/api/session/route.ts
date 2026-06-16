import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json();
  const session = db.createSession(body);
  return NextResponse.json(session);
}
