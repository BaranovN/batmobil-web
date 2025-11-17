import React, { useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim()) {
      alert('Напишите сообщение.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Сервер вернул ${res.status} ${text}`);
      }
      const data = await res.json().catch(() => ({}));
      alert('Сообщение отправлено успешно.');
      setName(''); setEmail(''); setMessage('');
    } catch (err) {
      console.error('Ошибка при отправке контакта:', err);
      alert('Ошибка отправки: ' + (err.message || 'неизвестная ошибка'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="contact-form" aria-label="Форма обратной связи">
      <label className="field">
        Имя
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Ваше имя" />
      </label>

      <label className="field">
        Email (необязательно)
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
      </label>

      <label className="field">
        Сообщение
        <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Текст сообщения" />
      </label>

      <button
        type="submit"
        className="btn"
        disabled={loading}
        aria-disabled={loading}
        aria-busy={loading}
      >
        {loading ? 'Отправка...' : 'Отправить'}
      </button>
    </form>
  );
}