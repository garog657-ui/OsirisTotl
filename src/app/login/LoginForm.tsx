"use client";

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';

export default function LoginForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  const [key, setKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${basePath}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
        credentials: 'same-origin',
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Неверный ключ');
        return;
      }

      const safe =
        callbackUrl.startsWith('/') &&
        !callbackUrl.startsWith('//') &&
        callbackUrl !== '/login'
          ? callbackUrl
          : '/';

      window.location.assign(`${basePath}${safe}`);
    } catch {
      setError('Ошибка соединения');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: '15vh auto', padding: 24 }}>
      <h1>Вход в панель</h1>
      <form onSubmit={onSubmit}>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Ключ доступа"
          autoFocus
          style={{ width: '100%', padding: 12, marginBottom: 12 }}
        />
        <button type="submit" disabled={loading} style={{ width: '100%', padding: 12 }}>
          {loading ? 'Проверка...' : 'Войти'}
        </button>
        {error && <p style={{ color: 'red', marginTop: 12 }}>{error}</p>}
      </form>
    </div>
  );
}
