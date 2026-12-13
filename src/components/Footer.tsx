import Link from 'next/link';

interface FooterProps {
  condensed?: boolean;
}

export default function Footer({ condensed = false }: FooterProps) {
  if (condensed) {
    return (
      <footer className="site-footer" style={{ padding: '32px 48px' }}>
        <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
          <span>© 2026 Alétheia CACVA · Todos los derechos reservados</span>
          <div className="footer-social">
            <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
            <a href="https://aletheialared.com" target="_blank" rel="noopener noreferrer" aria-label="Web">🌐</a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <img src="/images/logo.svg" alt="Alétheia" style={{ height: 28, filter: 'brightness(0) invert(1)', marginBottom: 4 }} />
          <p className="footer-desc">Centro de Aprendizaje Colaborativo Virtual &ldquo;Alétheia&rdquo; (CACVA). Educación cristiana accesible para todo el mundo.</p>
          <p className="footer-verse">&ldquo;Conocerán la verdad, y la verdad los hará libres.&rdquo; — Juan 8:32</p>
        </div>
        <div className="footer-col">
          <h5>Programas</h5>
          <Link href="/cursos?area=emprendimientos"><span className="f-dot" style={{ background: 'var(--neg)' }} /> Emprendimientos</Link>
          <Link href="/cursos?area=teologia"><span className="f-dot" style={{ background: 'var(--teo)' }} /> Teología</Link>
          <Link href="/cursos?area=educacion"><span className="f-dot" style={{ background: 'var(--edu)' }} /> Educación</Link>
          <Link href="/cursos?area=personal"><span className="f-dot" style={{ background: 'var(--per)' }} /> Personal</Link>
        </div>
        <div className="footer-col">
          <h5>Recursos</h5>
          <Link href="/recursos/blog">Blog</Link>
          <Link href="/recursos/boletines">Boletines</Link>
          <Link href="/recursos/libreria">Librería Virtual</Link>
          <Link href="/recursos/descargables">Descargables</Link>
        </div>
        <div className="footer-col">
          <h5>Institución</h5>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/comunidad">Comunidad</Link>
          <Link href="/contacto">Contáctanos</Link>
          <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Alétheia CACVA · Todos los derechos reservados</span>
        <div className="footer-social">
          <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
          <a href="https://aletheialared.com" target="_blank" rel="noopener noreferrer" aria-label="Web">🌐</a>
        </div>
      </div>
    </footer>
  );
}
