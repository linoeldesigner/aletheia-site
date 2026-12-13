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
  { color: 'var(--neg)', areaLabel: 'Emprendimientos', quote: 'Mi esposo y yo recibimos la formación de emprendimiento productivo y desde entonces hemos aplicado todos los conocimientos. Logramos un crecimiento constante. No se arrepentirán de inscribirse.', name: 'Maria Chacín', place: 'Saymar Design · Maracay, Venezuela', avatarUrl: '/images/testimonial-1.webp', rating: 5 },
  { color: 'var(--neg)', areaLabel: 'Emprendimientos', quote: 'Para cualquier persona que desee emprender a fin de multiplicar su inversión, este curso es un fundamento necesario. Encontrarás dirección y guía para la producción de tu empresa.', name: 'Freddy Oliveros', place: 'Ocala, Florida, USA', avatarUrl: '/images/testimonial-2.webp', rating: 5 },
  { color: 'var(--neg)', areaLabel: 'Emprendimientos', quote: 'Gracias a este curso pude ampliar mi visión del negocio y obtener herramientas eficaces para marketing y ventas. La relación con los clientes ideales se volvió natural y muy valiosa.', name: 'Carlos Romero', place: 'A/R A Renovar · Argentina', avatarUrl: '/images/testimonial-3.webp', rating: 5 },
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
          <h1>Historias que inspiran</h1>
          <p>Socios de aprendizaje de todo el mundo comparten cómo CACVA transformó su vida.</p>
        </div>
      </div>

      <div className="pg-content">
        {/* Testimonials */}
        <div className="rev" style={{ marginBottom: 32 }}>
          <span className="sec-tag">Testimonios</span>
          <h2 className="sec-h">Lo que dicen nuestros socios de aprendizaje</h2>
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
          <h3>📺 Intercambio de Saberes en YouTube</h3>
          <p>Suscríbete a nuestro canal para acceder a contenido educativo gratuito, reflexiones bíblicas y recursos para tu crecimiento.</p>
          <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer" className="yt-btn">▶ Ver canal en YouTube</a>
        </div>

        {/* Newsletter */}
        <div className="rev" style={{ textAlign: 'center', margin: '64px auto', maxWidth: 480 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: 'var(--dark)', marginBottom: 10 }}>¡Únete a nuestra comunidad!</h3>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24 }}>Recibe los últimos cursos, boletines y recursos de aprendizaje directo en tu correo.</p>
          <NewsletterForm />
        </div>
      </div>

      <Footer condensed />
    </>
  );
}
