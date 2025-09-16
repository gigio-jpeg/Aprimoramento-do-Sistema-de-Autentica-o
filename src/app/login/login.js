'use client';
import React, { useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

export default function LoginPage(){
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const formData = new FormData(e.target);
    const username = formData.get('loginuser')?.trim();
    const password = formData.get('password')?.trim();
    const remember = formData.get('remember') === 'on';

    // Basic validation (replace with real API call if available)
    await new Promise(r => setTimeout(r, 400)); // fake delay
    if (username === 'admin' && password === 'admin123') {
      const token = 'demo-token-' + Date.now();
      login({ username, token, remember });
      setError('');
      router.push('/default');
    } else {
      setError('Credenciais inválidas. Tente novamente.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900">
      <div className="w-full max-w-md p-6 bg-gray-50 dark:bg-slate-800 rounded shadow">
        <h2 className="text-2xl mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Usuário</label>
            <input name="loginuser" required className="w-full p-2 rounded border" />
          </div>
          <div>
            <label className="block mb-1">Senha</label>
            <input type="password" name="password" required className="w-full p-2 rounded border" />
          </div>
          <div className="flex items-center">
            <input type="checkbox" id="remember" name="remember" className="mr-2" />
            <label htmlFor="remember">Lembrar-me</label>
          </div>
          {error && <div className="text-red-600">{error}</div>}
          <div>
            <button className="w-full py-2 px-4 bg-sky-600 text-white rounded">{loading ? 'Entrando...' : 'Entrar'}</button>
          </div>
        </form>
        <p className="mt-4 text-sm text-gray-500">Teste: admin / admin123</p>
      </div>
    </div>
  );
}
