'use client';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="bg-sky-600 dark:bg-slate-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => router.push('/')}>
          Meu App
        </h1>
        <nav>
          <button onClick={() => router.push('/')} className="mr-4 hover:underline">Home</button>
          {user ? (
            <>
              <span className="mr-4">Olá, {user.username}</span>
              <button onClick={() => { logout(); router.push('/login'); }} className="mr-4 hover:underline">Sair</button>
            </>
          ) : (
            <button onClick={() => router.push('/login')} className="mr-4 hover:underline">Entrar</button>
          )}
          <button onClick={toggleTheme} className="hover:underline">{isDark ? 'Claro' : 'Escuro'}</button>
        </nav>
      </div>
    </header>
  );
}
