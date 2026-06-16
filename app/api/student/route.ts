import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json();
  const { sessionId, linkedin, availability } = body;
  
  const session = db.getSession(sessionId);
  if (!session) return NextResponse.json({ error: 'Session not found' }, { status: 404 });

  const mockNames = ['Ana Silva', 'Carlos Santos', 'Bruna Oliveira', 'Daniel Costa', 'Elena Mendes', 'Felipe Santos'];
  const name = mockNames[Math.floor(Math.random() * mockNames.length)];
  const id = Math.random().toString(36).substring(2, 9);
  
  const student = {
    id,
    name,
    linkedin,
    photoUrl: `https://i.pravatar.cc/150?u=${id}`,
    bio: `Profissional apaixonado por negócios e inovação. Sempre buscando entregar os melhores resultados na FIAP.`,
    hardSkills: ['Estratégia', 'Marketing', 'Finanças', 'Gestão Ágil', 'Dados'].sort(() => 0.5 - Math.random()).slice(0, 3),
    softSkills: ['Liderança', 'Comunicação', 'Resiliência', 'Negociação'].sort(() => 0.5 - Math.random()).slice(0, 2),
    availability,
  };

  db.addStudent(sessionId, student);

  return NextResponse.json({ student });
}
