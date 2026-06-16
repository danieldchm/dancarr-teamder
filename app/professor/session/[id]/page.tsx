"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/ui/Loader';
import { Users, Copy, CheckCircle } from 'lucide-react';
import QRCode from 'react-qr-code';

export default function SessionDashboard() {
  const params = useParams();
  const id = params?.id as string;
  const [session, setSession] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [matchmaking, setMatchmaking] = useState(false);
  const [hostUrl, setHostUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setHostUrl(window.location.origin);
    }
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

  const startMatchmaking = async () => {
    setMatchmaking(true);
    await fetch('/api/matchmaking', {
      method: 'POST',
      body: JSON.stringify({ sessionId: id }),
      headers: { 'Content-Type': 'application/json' }
    });
  };

  const copyLink = () => {
    const link = `${hostUrl}/student/join?sessionId=${id}`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!session) return <main className="container flex-center"><Loader text="Carregando Sessão..." /></main>;

  if (session.status === 'matchmaking' || matchmaking) {
    return (
      <main className="container flex-center">
        <Card style={{ textAlign: 'center', maxWidth: 500 }}>
          <Loader text="A IA está analisando os perfis e formando os grupos ideais..." />
        </Card>
      </main>
    );
  }

  if (session.status === 'done') {
    return (
      <main className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Matchmaking Concluído!</h2>
          <p>Estes são os grupos formados para: <strong>{session.name}</strong></p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {session.groups.map((group: any, i: number) => (
            <Card key={i}>
              <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', color: 'var(--primary)' }}>Grupo {i + 1}</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                {group.map((student: any) => (
                  <li key={student.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={student.photoUrl} alt={student.name} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} />
                    <div>
                      <p style={{ fontWeight: 600, color: '#fff', margin: 0 }}>{student.name}</p>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.availability}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </main>
    );
  }

  const joinUrl = `${hostUrl}/student/join?sessionId=${id}`;

  return (
    <main className="container flex-center" style={{ flexDirection: 'column', gap: '2rem' }}>
      <Card style={{ maxWidth: 800, width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ color: 'var(--primary)' }}>Painel da Sessão: {session.name}</h2>
          <Button variant="secondary" onClick={copyLink}>
            {copied ? <CheckCircle size={18} /> : <Copy size={18} />}
            {copied ? 'Copiado!' : 'Copiar Link'}
          </Button>
        </div>
        <p>Compartilhe o QR Code ou o Link com os alunos para eles entrarem na sessão.</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }}>
          {/* QR Code Section */}
          <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: '1rem', borderRadius: 16 }}>
            {hostUrl && <QRCode value={joinUrl} size={180} />}
            <p style={{ color: '#000', marginTop: '1rem', fontWeight: 600, letterSpacing: 2 }}>{id}</p>
          </div>

          {/* Students Section */}
          <div style={{ flex: '2 1 300px', padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: 12 }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Users size={20} /> Alunos aguardando ({session.students.length})
            </h3>
            {session.students.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Nenhum aluno escaneou o QR Code ainda...</p>
            ) : (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                {session.students.map((s: any) => (
                  <div key={s.id} className="animate-fade-in" style={{ background: 'var(--secondary)', padding: '0.5rem 1rem', borderRadius: 20, display: 'flex', alignItems: 'center', gap: '0.5rem', border: '1px solid var(--glass-border)' }}>
                    <img src={s.photoUrl} alt={s.name} style={{ width: 28, height: 28, borderRadius: '50%' }} />
                    <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>{s.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Button onClick={startMatchmaking} fullWidth disabled={session.students.length < 2}>
            Iniciar IA Matchmaking
          </Button>
          {session.students.length < 2 && <p style={{ textAlign: 'center', fontSize: '0.8rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>Aguarde pelo menos 2 alunos para iniciar.</p>}
        </div>
      </Card>
    </main>
  );
}
