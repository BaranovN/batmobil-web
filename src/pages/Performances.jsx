import React, { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

export default function Performances() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/performances`)
      .then(r => r.json())
      .then((data) => setItems(data || []))
      .catch((err) => {
        console.error('Failed to load performances', err);
        setItems([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const fmt = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch {
      return iso;
    }
  };

  if (loading) return <div style={{ color: 'var(--muted)' }}>Загрузка...</div>;

  return (
    <section className="gallery container" aria-label="Выступления">
      <h2 className="section-title">Выступления — архив</h2>

      <div className="grid gallery-grid" style={{ marginBottom: "2.4rem" }}>
        {items.map((it) => {
          const imageUrl = it.image ? (API_BASE + it.image) : null;
          return (
            <article key={it.id} className="card" tabIndex="0" aria-label={`${it.title} — ${it.date}`}>
              <div className="card-thumb" aria-hidden="true" style={{ height: 140 }}>
                {imageUrl ? (
                  <img src={imageUrl} alt={it.title} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} />
                ) : (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                    <span style={{ color: "rgba(255,255,255,0.12)" }}>{fmt(it.date)}</span>
                  </div>
                )}
              </div>

              <h3 className="card-title" style={{ marginTop: 8 }}>{it.title}</h3>
              <p className="card-meta" style={{ color: "var(--muted)" }}>{it.place} — <span style={{ opacity: 0.85 }}>Прошло</span></p>
            </article>
          );
        })}
      </div>
    </section>
  );
}