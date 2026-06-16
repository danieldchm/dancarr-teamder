"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { GraduationCap, Users } from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const router = useRouter();

  return (
    <main className="container flex-center">
      <div className={styles.hero}>
        <div>
          <h1 className={styles.title}>Teamder</h1>
          <p className={styles.subtitle}>
            O matchmaking inteligente para formar os grupos de trabalho perfeitos nas suas aulas de MBA da FIAP.
          </p>
        </div>

        <div className={styles.cardsContainer}>
          <Card className={styles.actionCard}>
            <GraduationCap size={48} className={styles.icon} />
            <h2>Sou Professor</h2>
            <p>Crie uma sessão para sua atividade e deixe a IA formar os grupos ideais.</p>
            <Button onClick={() => router.push('/professor/create')} fullWidth>
              Criar Sessão
            </Button>
          </Card>

          <Card className={styles.actionCard}>
            <Users size={48} className={styles.icon} />
            <h2>Sou Aluno</h2>
            <p>Tenho um código de sessão e quero entrar em um grupo.</p>
            <Button variant="secondary" onClick={() => router.push('/student/join')} fullWidth>
              Entrar na Sessão
            </Button>
          </Card>
        </div>
      </div>
    </main>
  );
}
