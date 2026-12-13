import Footer from '@/components/Footer';
import NewsletterForm from '@/components/NewsletterForm';
import { getTestimonials } from '@/lib/sanity';
import { urlFor } from '@/sanity/client';

const areaColors: Record<string, string> = {
  emprendimientos: 'var(--neg)',
  teologia: 'var(--teo)',
  educacion: 'var(--edu)',
  personal: 'var(--per)',
};

const areaLabels: Record<string, string> = {
  emprendimientos: 'Emprendimientos',
  teologia: 'Teología',
  educacion: 'Educación',
  personal: 'Desarrollo Personal',
};

const testimonialsFallback = [
  { color: 'var(--neg)', areaLabel: 'Emprendimientos', quote: 'Gracias a Alétheia pude estructurar mi emprendimiento con propósito. La metodología UDIER me dio claridad para avanzar paso a paso. Hoy tengo un negocio que honra a Dios y sirve a mi comunidad.', name: 'María González', place: 'Colombia', avatarUrl: '/images/testimonial-1.webp', rating: 5 },
  { color: 'var(--teo)', areaLabel: 'Teología', quote: 'Los cursos de teología me abrieron una perspectiva completamente nueva. Es una formación rigurosa pero accesible y llena de gracia. Cada lección me acercó más a entender el corazón de Dios.', name: 'Carlos Mendoza', place: 'México', avatarUrl: '/images/testimonial-2.webp', rating: 5 },
  { color: 'var(--per)', areaLabel: 'Desarrollo Personal', quote: 'El acompañamiento personalizado marca la diferencia. No es solo un curso, es una comunidad que te impulsa a crecer integralmente. Las herramientas que recibí transformaron mi liderazgo.', name: 'Ana Lucia Rojas', place: 'Perú', avatarUrl: '/images/testimonial-3.webp', rating: 5 },
];

export const revalidate = 60;

export default async function ComunidadPage() {
  const cms = await getTestimonials();
  const testimonials = (cms as any[]).length > 0
    ? (cms as any[]).map((t) => ({
        color: t.area ? (areaColors[t.area] || 'var(--brand)') : 'var(--brand)',
        areaLabel: t.area ? (areaLabels[t.area] || t.area) : '',
        quote: t.quote,
        name: t.name,
        place: t.location || '',
        avatarUrl: t.avatar ? urlFor(t.avatar).width(96).height(96).url() : '',
        rating: t.rating || 5,
      }))
    : testimonialsFallback;

  return (
    <>
      <div className="pg-header">
        <div className="pg-header-inner">
          <h1>Comunidad</h1>
          <p>Testimonios, conexiones y recursos de nuestra red de aprendizaje.</p>
        </div>
      </div>

      <div className="pg-content">
        {/* Testimonials */}
        <div className="rev" style={{ marginBottom: 32 }}>
          <span className="sec-tag">Testimonios</span>
          <h2 className="sec-h">Historias que inspiran</h2>
          <p className="sec-sub">Conoce el impacto de Alétheia en la vida de nuestros socios de aprendizaje.</p>
        </div>

        <div className="testi-full-grid">
          {testimonials.map((t, i) => {
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);
            return (
              <div key={i} className="t-card rev">
                {t.areaLabel && <div className="t-area"><span className="t-dot" style={{ background: t.color }} />{t.areaLabel}</div>}
                <div className="t-stars">{stars}</div>
                <p className="t-q">&ldquo;{t.quote}&rdquo;</p>
                <div className="t-auth">
                  {t.avatarUrl ? (
                    <div className="t-av"><img src={t.avatarUrl} alt={t.name} /></div>
                  ) : (
                    <div className="t-av" style={{ background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>{t.name.charAt(0)}</div>
                  )}
                  <div><div className="t-nm">{t.name}</div><div className="t-pl">{t.place}</div></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* YouTube */}
        <div className="yt-section rev">
          <h3>Síguenos en YouTube</h3>
          <p>Contenido semanal sobre emprendimiento, teología y desarrollo personal.</p>
          <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer" className="yt-btn">▶ @aletheiareddeemprendimiento</a>
        </div>

        {/* Newsletter */}
        <div className="rev" style={{ textAlign: 'center', margin: '64px auto', maxWidth: 480 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--dark)', marginBottom: 10 }}>Únete a nuestra newsletter</h3>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>Recibe contenido exclusivo, actualizaciones y recursos directamente en tu bandeja de entrada.</p>
          <NewsletterForm />
        </div>
      </div>

      <Footer condensed />
    </>
  );
}
