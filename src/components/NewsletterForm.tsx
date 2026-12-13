'use client';

export default function NewsletterForm() {
  return (
    <form style={{ display: 'flex', gap: 10 }} onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="tu@email.com"
        style={{ flex: 1, padding: '12px 16px', borderRadius: 12, border: '1.5px solid var(--border)', background: 'var(--light)', fontFamily: 'inherit', fontSize: 14, outline: 'none' }}
      />
      <button className="btn-primary" type="submit">Suscribirme</button>
    </form>
  );
}
