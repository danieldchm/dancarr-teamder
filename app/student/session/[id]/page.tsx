"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/ui/Loader';

export default function StudentDashboard() {
  const params = useParams();
  const id = params?.id as string;
  const [session, setSession] = useState<any>(null);
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && id) {
      const savedStudent = localStorage.getItem(`teamder_student_${id}`);
      if (savedStudent) setStudent(JSON.parse(savedStudent));
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    const fetchSession = async () => {
      const res = await fetch(`/api/session/${id}`);
      if (res.ok) {
        setSession(await res.json());
      }
    };
    fetchSession();
    const interval = setInterval(fetchSession, 3000);
    return () => clearInterval(interval);
  }, [id]);

  if (!session || !student) return <main className="container flex-center"><Loader text="Aguardando conexão..." /></main>;

  if (session.status === 'done') {
    const myGroupIndex = session.groups.findIndex((g: any[]) => g.some((s: any) => s.id === student.id));
    const myGroup = myGroupIndex !== -1 ? session.groups[myGroupIndex] : [];

    return (
      <main className="container" style={{ padding: '4rem 2rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>Seu Grupo Formado: {session.name}</h2>
        <div className="flex-center">
          <Card style={{ maxWidth: 600, width: '100%' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Grupo {myGroupIndex + 1}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
              {myGroup.map((s: any) => (
                <li key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: s.id === student.id ? 'rgba(255, 75, 75, 0.1)' : 'transparent', padding: '0.75rem', borderRadius: 8, border: s.id === student.id ? '1px solid var(--primary)' : '1px solid var(--border-color)' }}>
                  <img src={s.photoUrl} alt={s.name} style={{ width: 50, height: 50, borderRadius: '50%', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, color: '#fff', margin: 0, fontSize: '1.1rem' }}>{s.name} {s.id === student.id && <span style={{color: 'var(--primary)', fontSize: '0.9rem'}}>(Você)</span>}</p>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Disponibilidade: {s.availability}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="container flex-center" style={{ flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', gap: '2rem', width: '100%', maxWidth: 1000, flexWrap: 'wrap' }}>
        
        <Card style={{ flex: '1 1 300px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
            <img src={student.photoUrl} alt="Profile" style={{ width: 120, height: 120, borderRadius: '50%', border: '3px solid var(--primary)' }} />
            <div>
              <h3>{student.name}</h3>
              <p style={{ fontSize: '0.95rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>{student.bio}</p>
            </div>
            
            <div style={{ width: '100%', textAlign: 'left', marginTop: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Hard Skills Extraídas</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {student.hardSkills.map((skill: string) => (
                  <span key={skill} style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: 16, fontSize: '0.85rem' }}>{skill}</span>
                ))}
              </div>
            </div>

            <div style={{ width: '100%', textAlign: 'left', marginTop: '1rem' }}>
              <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: '0.5rem' }}>Soft Skills (IA Analysis)</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {student.softSkills.map((skill: string) => (
                  <span key={skill} style={{ background: 'rgba(255, 75, 75, 0.15)', color: 'var(--primary)', padding: '0.25rem 0.75rem', borderRadius: 16, fontSize: '0.85rem', border: '1px solid rgba(255,75,75,0.3)' }}>{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card style={{ flex: '2 1 400px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
          {session.status === 'matchmaking' ? (
            <Loader text="O professor iniciou o Matchmaking! A IA está combinando os perfis..." />
          ) : (
            <div>
              <div className="pulse-glow" style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,75,75,0.1)', border: '2px solid var(--primary)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '2.5rem' }}>☕</span>
              </div>
              <h3>Aguardando o Professor</h3>
              <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>Seu perfil foi analisado com sucesso. Aguarde o professor iniciar a formação dos grupos ideais para <strong>{session.name}</strong>.</p>
            </div>
          )}
        </Card>

      </div>
    </main>
  );
}
