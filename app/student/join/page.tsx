"use client";

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

function JoinForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSessionId = searchParams?.get('sessionId') || '';
  
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      sessionId: formData.get('sessionId'),
      linkedin: formData.get('linkedin'),
      availability: formData.get('availability'),
    };
    
    const res = await fetch('/api/student', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (res.ok) {
      const result = await res.json();
      localStorage.setItem(`teamder_student_${data.sessionId}`, JSON.stringify(result.student));
      router.push(`/student/session/${data.sessionId}`);
    } else {
      alert("Sessão não encontrada!");
      setLoading(false);
    }
  };

  return (
    <Card style={{ maxWidth: 500, width: '100%' }}>
      <h2>Entrar na Atividade</h2>
      <p style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Preencha seus dados para que a IA monte o grupo ideal.</p>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Input label="Código da Sessão" name="sessionId" defaultValue={initialSessionId} required />
        <Input label="Seu Perfil do LinkedIn" name="linkedin" type="url" required placeholder="https://linkedin.com/in/..." />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Sua Disponibilidade</label>
          <select name="availability" required style={{ 
            background: 'rgba(0,0,0,0.2)', 
            border: '1px solid var(--border-color)', 
            color: 'var(--text-main)', 
            padding: '0.75rem', 
            borderRadius: 8,
            fontFamily: 'inherit',
            fontSize: '1rem'
          }}>
            <option value="Online">Apenas Online</option>
            <option value="Presencial">Apenas Presencial</option>
            <option value="Ambos">Ambos (Flexível)</option>
          </select>
        </div>

        <Button type="submit" disabled={loading} fullWidth>
          {loading ? 'Analisando Perfil...' : 'Entrar na Sala'}
        </Button>
      </form>
    </Card>
  );
}

export default function JoinSession() {
  return (
    <main className="container flex-center">
      <Suspense fallback={<div>Carregando...</div>}>
        <JoinForm />
      </Suspense>
    </main>
  );
}
