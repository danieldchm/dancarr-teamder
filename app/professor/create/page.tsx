"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, TextArea } from '@/components/ui/Input';

export default function CreateSession() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      name: formData.get('name'),
      description: formData.get('description'),
      groupSize: Number(formData.get('groupSize')),
      referenceMaterial: formData.get('referenceMaterial'),
    };
    
    const res = await fetch('/api/session', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });
    const session = await res.json();
    router.push(`/professor/session/${session.id}`);
  };

  return (
    <main className="container flex-center">
      <Card style={{ maxWidth: 600, width: '100%' }}>
        <h2>Criar Sessão de Atividade</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Input label="Nome da Atividade" name="name" required placeholder="Ex: Projeto Integrador" />
          <TextArea label="Descrição" name="description" required placeholder="Descreva os objetivos..." />
          <Input label="Tamanho dos Grupos (Qtd. Alunos)" name="groupSize" type="number" min="2" required placeholder="Ex: 4" />
          <Input label="Material de Referência (Link)" name="referenceMaterial" type="url" placeholder="https://..." />
          <Button type="submit" disabled={loading} fullWidth>
            {loading ? 'Criando...' : 'Criar Sessão'}
          </Button>
        </form>
      </Card>
    </main>
  );
}
