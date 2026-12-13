import Link from 'next/link';
import Footer from '@/components/Footer';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { getTestimonials } from '@/lib/sanity';
import { urlFor } from '@/sanity/client';

const paths = [
  { cls: 'neg', label: 'ALÉ EMPRENDIMIENTOS', title: 'Emprender con propósito', desc: 'Finanzas, liderazgo, marketing y estrategia para tu empresa.', ico: '/icons/ale-emprendimientos.svg', href: '/cursos?area=emprendimientos' },
  { cls: 'teo', label: 'ALÉ TEOLOGÍA', title: 'Fundamentos que permanecen', desc: 'Biblia, cosmovisión cristiana, doctrina y liderazgo eclesiástico.', ico: '/icons/ale-teologia.svg', href: '/cursos?area=teologia' },
  { cls: 'edu', label: 'ALÉ EDUCACIÓN', title: 'Enseñar para transformar', desc: 'Pedagogía, diseño de programas y formación de formadores.', ico: '/icons/ale-educacion.svg', href: '/cursos?area=educacion' },
  { cls: 'per', label: 'ALÉ PERSONAL', title: 'Convertirte en quien fuiste', desc: 'Hábitos, identidad, vocación y desarrollo integral de vida.', ico: '/icons/ale-personal.svg', href: '/cursos?area=personal' },
];

const stats = [
  { n: '500+', l: 'Socios de aprendizaje' },
  { n: '9/10', l: 'Satisfacción promedio' },
  { n: '96%', l: 'Tasa de completación' },
  { n: '+10', l: 'Países' },
];

const udierPills = [
  'Aprendizaje por competencias',
  'Rutas personalizadas',
  'Mentores expertos',
  'Comunidad colaborativa',
];

const udierSteps = [
  { letter: 'U', name: 'Ubícate', desc: 'Comprende tu punto de partida y tus fortalezas actuales.' },
  { letter: 'D', name: 'Descubre', desc: 'Explora contenidos relevantes a tu vocación y propósito.' },
  { letter: 'I', name: 'Identifica', desc: 'Organiza los elementos y pasos que darán forma a tu ruta de aprendizaje.' },
  { letter: 'E', name: 'Evalúa', desc: 'Mide tu progreso con retroalimentación formativa.' },
  { letter: 'R', name: 'Replica', desc: 'Aplica lo aprendido y multiplica el impacto en tu entorno.' },
];

const testimonials = [
  { area: 'Emprendimientos', color: 'var(--neg)', quote: 'Mi esposo y yo recibimos la formación de emprendimiento productivo y desde entonces hemos aplicado todos los conocimientos. Logramos un crecimiento constante. No se arrepentirán de inscribirse.', name: 'Maria Chacín', place: 'Saymar Design · Maracay, Venezuela', img: '/images/testimonial-1.webp' },
  { area: 'Emprendimientos', color: 'var(--neg)', quote: 'Para cualquier persona que desee emprender a fin de multiplicar su inversión, este curso es un fundamento necesario. Encontrarás dirección y guía para la producción de tu empresa.', name: 'Freddy Oliveros', place: 'Ocala, Florida, USA', img: '/images/testimonial-2.webp' },
  { area: 'Emprendimientos', color: 'var(--neg)', quote: 'Gracias a este curso pude ampliar mi visión del negocio y obtener herramientas eficaces para marketing y ventas. La relación con los clientes ideales se volvió natural y muy valiosa.', name: 'Carlos Romero', place: 'A/R A Renovar · Argentina', img: '/images/testimonial-3.webp' },
];

export const revalidate = 60;

export default async function HomePage() {
  const rawTestimonials = await getTestimonials();
  // Resolve avatar URLs on the server so we pass only plain data (no functions) to the client component
  const cmsTestimonials = (rawTestimonials as any[]).map((t) => ({
    _id: t._id,
    name: t.name,
    location: t.location,
    area: t.area,
    quote: t.quote,
    rating: t.rating,
    avatarUrl: t.avatar ? urlFor(t.avatar).width(80).height(80).url() : null,
  }));
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <span className="hero-ey">Red de Aprendizaje Cristiana · Internacional</span>
        <h1>Crecer en lo que <em>realmente importa</em>.</h1>
        <p className="hero-sub">Formación práctica en emprendimientos, teología, educación y desarrollo personal. Para personas que quieren más que información.</p>
        <p className="hero-q">¿Qué área despertó tu interés hoy?</p>
        <div className="path-sel">
          {paths.map((p) => (
            <Link key={p.cls} href={p.href} className={`path-card ${p.cls}`}>
              <div className="path-ico"><img src={p.ico} alt={p.label} style={{ width: 48, height: 48, borderRadius: 10 }} /></div>
              <div className="path-lbl">{p.label}</div>
              <div className="path-ttl">{p.title}</div>
              <div className="path-dsc">{p.desc}</div>
              <div className="path-arr">Explorar cursos →</div>
            </Link>
          ))}
        </div>
        <div className="scroll-cue">
          <span>Descubrir más</span>
          <div className="scroll-dot" />
        </div>
      </section>

      {/* Stats */}
      <div className="stats">
        {stats.map((s, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <div className="stat">
              <span className="stat-n">{s.n}</span>
              <span className="stat-l">{s.l}</span>
            </div>
            {i < stats.length - 1 && <div className="stat-div" />}
          </span>
        ))}
      </div>

      {/* UDIER Teaser */}
      <section className="udier-wrap">
        <div className="udier-grid">
          <div className="rev">
            <span className="sec-tag">Nuestra metodología</span>
            <h2 className="sec-h">El método UDIER y el Árbol de Vida</h2>
            <p className="sec-sub">Aprendizaje colaborativo basado en competencias. No memorizas — transformas. Rutas personalizadas que se adaptan a tu vocación y ritmo de vida.</p>
            <div className="udier-pills">
              {udierPills.map((p) => (
                <span key={p} className="u-pill"><span className="u-dot" />{p}</span>
              ))}
            </div>
            <Link href="/nosotros" className="btn-dark">Conocer CACVA en profundidad →</Link>
          </div>
          <div className="udier-box rev">
            <div className="udier-box-ttl">Método UDIER</div>
            {udierSteps.map((s) => (
              <div key={s.letter} className="u-step">
                <div className="u-letter">{s.letter}</div>
                <div>
                  <h5>{s.name}</h5>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testi-home">
        <div className="testi-inner">
          <div className="rev">
            <span className="sec-tag">Historias reales</span>
            <h2 className="sec-h">Lo que dicen nuestros socios de aprendizaje</h2>
          </div>
          {cmsTestimonials.length > 0 ? (
            <TestimonialCarousel testimonials={cmsTestimonials.slice(0, 9)} />
          ) : (
            <div className="testi-grid-3">
              {testimonials.map((t, i) => (
                <div key={i} className="t-card rev">
                  <div className="t-area"><span className="t-dot" style={{ background: t.color }} />{t.area}</div>
                  <div className="t-stars">★★★★★</div>
                  <p className="t-q">&ldquo;{t.quote}&rdquo;</p>
                  <div className="t-auth">
                    <div className="t-av"><img src={t.img} alt={t.name} /></div>
                    <div><div className="t-nm">{t.name}</div><div className="t-pl">{t.place}</div></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta rev">
        <h2>¿Listo para dar el <span>próximo paso</span>?</h2>
        <p>Únete a más de 500 socios de aprendizaje en todo el mundo que ya crecen en lo que realmente importa.</p>
        <div className="cta-btns">
          <Link href="/cursos" className="btn-primary">Explorar cursos →</Link>
          <Link href="/contacto" className="btn-ghost">Contáctanos</Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
