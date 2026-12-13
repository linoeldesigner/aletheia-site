'use client';
import { useState } from 'react';

const areaColors: Record<string, { bg: string; dk: string; lt: string; label: string }> = {
  emprendimientos: { bg: 'var(--neg)', dk: 'var(--neg-dk)', lt: 'var(--neg-lt)', label: 'Emprendimientos' },
  teologia: { bg: 'var(--teo)', dk: 'var(--teo-dk)', lt: 'var(--teo-lt)', label: 'Teología' },
  educacion: { bg: 'var(--edu)', dk: 'var(--edu-dk)', lt: 'var(--edu-lt)', label: 'Educación' },
  personal: { bg: 'var(--per)', dk: 'var(--per-dk)', lt: 'var(--per-lt)', label: 'Personal' },
};

const filters = [
  { key: 'all', label: 'Todos', cls: '' },
  { key: 'emprendimientos', label: 'Emprendimientos', cls: 'neg' },
  { key: 'teologia', label: 'Teología', cls: 'teo' },
  { key: 'educacion', label: 'Educación', cls: 'edu' },
  { key: 'personal', label: 'Personal', cls: 'per' },
];

export interface Course {
  title: string;
  desc: string;
  area: string;
  price: string;
  isFree: boolean;
  duration: string;
  lessons?: number;
  coverUrl?: string;
  externalUrl?: string;
  active: boolean;
}

export default function CoursesClient({ courses }: { courses: Course[] }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const filtered = activeFilter === 'all' ? courses : courses.filter((c) => c.area === activeFilter);

  return (
    <>
      <div className="course-filter">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`cf-btn ${f.cls} ${activeFilter === f.key ? 'on' : ''}`}
            onClick={() => setActiveFilter(f.key)}
          >
            {f.cls && <span className="dd-dot" style={{ background: `var(--${f.cls})` }} />}
            {f.label}
          </button>
        ))}
      </div>

      <div className="course-grid">
        {filtered.map((c, i) => {
          const ac = areaColors[c.area] || areaColors.emprendimientos;

          if (!c.active) {
            return (
              <div key={i} className="c-card soon rev">
                <div className="soon-ph">
                  <span className="soon-tag">🔒 Próximamente</span>
                </div>
                <div className="c-body">
                  <div className="c-badges" style={{ position: 'relative', marginBottom: 12 }}>
                    <span className="c-area-badge" style={{ background: ac.bg }}>{ac.label}</span>
                  </div>
                  <h3 className="c-title">{c.title}</h3>
                  <p className="c-desc">{c.desc}</p>
                  <div className="c-meta">
                    {c.duration && <span>⏱ {c.duration}</span>}
                    {c.lessons != null && <span>📚 {c.lessons} lecciones</span>}
                  </div>
                </div>
              </div>
            );
          }

          const btnCls = c.area === 'emprendimientos' ? 'cb-neg' : c.area === 'teologia' ? 'cb-teo' : c.area === 'educacion' ? 'cb-edu' : 'cb-per';

          return (
            <div key={i} className="c-card rev">
              <div className="c-img">
                {c.coverUrl ? (
                  <img src={c.coverUrl} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${ac.lt}, ${ac.bg}20)` }} />
                )}
                <div className="c-badges">
                  <span className="c-area-badge" style={{ background: ac.bg }}>{ac.label}</span>
                  <span className={`c-price ${c.isFree ? 'p-free' : 'p-paid'}`}>{c.price}</span>
                </div>
              </div>
              <div className="c-body">
                <h3 className="c-title">{c.title}</h3>
                <p className="c-desc">{c.desc}</p>
                <div className="c-meta">
                  {c.duration && <span>⏱ {c.duration}</span>}
                  {c.lessons != null && <span>📚 {c.lessons} lecciones</span>}
                </div>
                {c.externalUrl ? (
                  <a href={c.externalUrl} target="_blank" rel="noopener noreferrer" className={`c-btn ${btnCls}`} style={{ display: 'block', textAlign: 'center' }}>
                    Inscribirme →
                  </a>
                ) : (
                  <button className={`c-btn ${btnCls}`}>Inscribirme →</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
