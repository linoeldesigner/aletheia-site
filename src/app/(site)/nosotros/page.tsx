import Link from 'next/link';
import Footer from '@/components/Footer';
import { getTeam } from '@/lib/sanity';

const udierFull = [
  { letter: 'U', name: 'Ubícate', desc: 'Comprende tu punto de partida, fortalezas y áreas de crecimiento.' },
  { letter: 'D', name: 'Descubre', desc: 'Explora contenidos y recursos relevantes a tu vocación y propósito de vida.' },
  { letter: 'I', name: 'Identifica', desc: 'Organiza los elementos y pasos que darán forma a tu ruta de aprendizaje.' },
  { letter: 'E', name: 'Evalúa', desc: 'Mide tu progreso con herramientas de evaluación formativa personalizada.' },
  { letter: 'R', name: 'Replica', desc: 'Aplica lo aprendido y multiplica el impacto en tu comunidad y entorno.' },
];

const teamFallback = [
  { name: 'José Ramón Alvarez', role: 'Facilitador', img: '/images/team-member-1.webp', creds: ['Dr. Ciencias de la Educación', 'Magíster en Gerencia Educativa', 'Lic. en Teología Sistemática', 'Coach de Negocios — metodología EGM'] },
  { name: 'Mariela Luna de Alvarez', role: 'Facilitadora', img: '/images/team-member-2.webp', creds: ['Magíster en Orientación de la Conducta', 'Lic. en Educación en Cs. Sociales', 'Certificada en Cuidados de Niños y Familia — Miami Dade College'] },
  { name: 'Juan Carlos Infante', role: 'Facilitador', img: '/images/team-member-3.webp', creds: ['Dr. en Teología', 'Magíster en Divinidades — Consejería Profesional', 'Lic. en Teología'] },
  { name: 'Hedemarrie Dussan', role: 'Facilitadora', img: '/images/about-hero.webp', creds: ['Dra. en Liderazgo Cristiano', 'Maestría en Educación — Tecnología Educativa', 'Lic. en Recursos Humanos; Comunicación Interpersonal y Grupal'] },
];

const diffs = [
  { ico: '🕒', title: 'Aprendizaje Flexible', desc: 'Aprende a tu propio ritmo, en cualquier momento y desde cualquier dispositivo, compatibilizándolo con tu trabajo y vida personal.' },
  { ico: '👨‍🏫', title: 'Facilitadores Expertos', desc: 'Mentores altamente calificados que aportan experiencia y pasión en cada sesión, garantizando un aprendizaje efectivo y personalizado.' },
  { ico: '🎬', title: 'Recursos Multimedia', desc: 'Videos, simulaciones interactivas, pódcasts y material dinámico adaptado a diferentes estilos de aprendizaje.' },
  { ico: '🤝', title: 'Comunidad Colaborativa', desc: 'Herramientas digitales que fomentan la interacción entre socios a través de foros, chats y proyectos colaborativos en línea.' },
  { ico: '💰', title: 'Costos Reducidos', desc: 'Educación de calidad a menor costo que la formación tradicional, eliminando gastos de transporte, alojamiento y materiales impresos.' },
  { ico: '📊', title: 'Evaluación Formativa', desc: 'Herramientas de seguimiento del progreso que brindan retroalimentación instantánea y facilitan un aprendizaje más personalizado.' },
];

export const revalidate = 60;

export default async function NosotrosPage() {
  const cmsTeam = await getTeam();
  const team = (cmsTeam as any[]).length > 0
    ? (cmsTeam as any[]).map((m) => ({
        name: m.name,
        role: m.role || '',
        img: m.photoUrl || '/images/about-hero.webp',
        creds: Array.isArray(m.credentials) ? m.credentials : [],
      }))
    : teamFallback;

  return (
    <>
      <div className="pg-header">
        <div className="pg-header-inner">
          <h1>Somos CACVA — Centro Alétheia</h1>
          <p>Una iniciativa educativa cristiana para empoderar a personas en todo el globo a través de formación colaborativa de excelencia.</p>
        </div>
      </div>

      <div className="pg-content">
        {/* Mission */}
        <div className="nosotros-grid rev">
          <div className="nosotros-img">
            <img src="/images/about-hero.webp" alt="Equipo Alétheia" />
          </div>
          <div>
            <span className="sec-tag">Nuestra misión</span>
            <h2 className="sec-h">Empoderar socios de aprendizaje</h2>
            <div className="mission-block" style={{ marginBottom: 24 }}>
              &ldquo;Empoderar a los socios de aprendizaje para que desarrollen una comprensión profunda y vivida de su fe cristiana y pongan en práctica su vocación, talentos y Llamado Ministerial utilizando un espacio virtual que conecta a personas con intereses compartidos, recursos y aprendizaje colaborativo mutuo.&rdquo;
            </div>
            <p className="sec-sub">Nuestros facilitadores están dedicados a impulsar el éxito académico, profesional y espiritual de cada socio de aprendizaje. Creamos planes y rutas de aprendizaje colaborativos personalizados basados en el currículo Árbol de Vida y el método UDIER.</p>
          </div>
        </div>

        {/* UDIER Full */}
        <div className="udier-full-wrap rev">
          <span className="sec-tag">Nuestra metodología</span>
          <h2 className="sec-h">El Método UDIER</h2>
          <p className="sec-sub">Cinco pasos que transforman el aprendizaje en competencias reales y aplicables.</p>
          <div className="udier-full-grid">
            {udierFull.map((s) => (
              <div key={s.letter} className="u-big-card">
                <div className="u-big-letter">{s.letter}</div>
                <h4>{s.name}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="team-section">
          <div className="rev">
            <span className="sec-tag">Nuestro equipo</span>
            <h2 className="sec-h">Los facilitadores detrás de Alétheia</h2>
            <p className="sec-sub">Expertos con formación académica y vocación de servicio, comprometidos con tu crecimiento integral.</p>
          </div>
          <div className="team-grid">
            {team.map((m) => (
              <div key={m.name} className="team-card rev">
                <div className="team-photo">
                  <img src={m.img} alt={m.name} />
                </div>
                <div className="team-info">
                  <div className="team-name">{m.name}</div>
                  <div className="team-role-tag">✦ {m.role}</div>
                  <div className="team-creds">
                    {m.creds.map((c: string, i: number) => (
                      <div key={i} className="team-cred">{c}</div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Differentiators */}
        <div className="rev">
          <span className="sec-tag">¿Por qué elegirnos?</span>
          <h2 className="sec-h">Cualidades que nos hacen diferentes</h2>
        </div>
        <div className="diff-grid" style={{ marginBottom: 80 }}>
          {diffs.map((d) => (
            <div key={d.title} className="diff-card rev">
              <div className="diff-ico">{d.ico}</div>
              <h4>{d.title}</h4>
              <p>{d.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <section className="home-cta rev" style={{ margin: '0 0 0' }}>
          <h2>Tu viaje de aprendizaje <span>empieza hoy</span></h2>
          <p>¿Listo para comenzar? Da el primer paso hacia una formación con propósito.</p>
          <div className="cta-btns">
            <Link href="/cursos" className="btn-primary">Explorar cursos →</Link>
            <Link href="/contacto" className="btn-ghost">Contactar un facilitador</Link>
          </div>
        </section>
      </div>

      <Footer condensed />
    </>
  );
}
