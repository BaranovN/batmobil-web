import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function Resident() {
  const { id } = useParams();
  const [resident, setResident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`${API_BASE}/api/residents/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        setResident(data);
        setError(null);
      })
      .catch((err) => {
        console.error('Failed to load resident', err);
        setError('Не удалось загрузить резидента.');
        setResident(null);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ color: 'var(--muted)' }}>Загрузка...</div>;
  if (error) return <div style={{ color: 'crimson' }}>{error}</div>;
  if (!resident) return <div>Резидент не найден.</div>;

  const photoUrl = resident.photo ? (API_BASE + resident.photo) : null;

  return (
    <main className="about container" aria-label={`Резидент ${resident.name}`}>
      <Link to="/residents" style={{ display: 'inline-block', marginBottom: 12 }}>← Назад к резидентам</Link>

      <section style={{ display: 'flex', gap: 24, alignItems: 'flex-start', marginTop: 8 }}>
        <div style={{ minWidth: 160 }}>
          {photoUrl ? (
            <img src={photoUrl} alt={resident.name} style={{ width: 320, maxWidth: '100%', borderRadius: 8 }} />
          ) : (
            <div style={{ width: 160, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--input-bg)', borderRadius: 8 }}>
              <span style={{ color: 'var(--muted)' }}>{(resident.name || '').split(' ').map(n => n[0]).slice(0,2).join('')}</span>
            </div>
          )}
        </div>

        <div>
          <h1 style={{ marginTop: 0 }}>{resident.name}</h1>
          <p style={{ color: 'var(--muted)' }}>Добавлен: {new Date(resident.createdAt).toLocaleString('ru-RU')}</p>

          {/* Место для расширения: биография, контакты, ссылки */}
          <div style={{ marginTop: 16 }}>
            <strong>Информация:</strong>
            <p style={{ marginTop: 8, color: 'var(--muted)' }}>
              Здесь можно добавить дополнительные поля (биографию, соцсети и т.п.). Сейчас в модели доступны name и photo.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}