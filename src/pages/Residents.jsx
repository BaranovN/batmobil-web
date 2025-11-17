import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function Residents() {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/residents`)
      .then((r) => r.json())
      .then((data) => setResidents(data || []))
      .catch((err) => {
        console.error('Failed to load residents', err);
        setResidents([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ color: 'var(--muted)' }}>Загрузка...</div>;

  return (
    <section className="about container" aria-label="Резиденты">
      <h2 className="section-title">Резиденты</h2>

      <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>
        Команда и постоянные участники. Нажмите на карточку, чтобы перейти на страницу участника.
      </p>

      <div className="residents-grid" role="list">
        {residents.map((r) => {
          const initials = (r.name || '').split(' ').map(n => n[0]).slice(0,2).join('');
          const photoUrl = r.photo ? (API_BASE + r.photo) : null; // r.photo хранится как "/uploads/..."
          return (
            <article
              key={r.id}
              className="resident-card card"
              role="listitem"
              aria-label={r.name}
            >
              {/* Link ведёт на /residents/:id — можно стилизовать через CSS */}
              <Link to={`/residents/${r.id}`} className="resident-link" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', gap: 12, alignItems: 'center' }}>
                <div className="resident-photo" aria-hidden="true">
                  {photoUrl ? (
                    <img src={photoUrl} alt={r.name} className="resident-photo-img" />
                  ) : (
                    <span className="resident-initials">{initials}</span>
                  )}
                </div>
                <div className="resident-meta">
                  <div className="resident-name">{r.name}</div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}