'use client';
import Footer from '@/components/Footer';
import { WHATSAPP_URL } from '@/lib/whatsapp';

export default function ContactoPage() {
  return (
    <>
      <div className="pg-header">
        <div className="pg-header-inner">
          <h1>Contáctanos</h1>
          <p>¿Tienes preguntas sobre nuestros cursos? ¿Quieres apoyar el ministerio? Estamos aquí para ayudarte.</p>
        </div>
      </div>

      <div className="pg-content">
        <div className="contacto-grid">
          {/* Form */}
          <div className="cform-wrap rev">
            <h3>Envíanos un mensaje</h3>
            <p className="sub">Nuestro equipo responde en menos de 24 horas.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="fg-row">
                <div className="fg"><label>Nombre</label><input type="text" placeholder="Tu nombre" /></div>
                <div className="fg"><label>Apellido</label><input type="text" placeholder="Tu apellido" /></div>
              </div>
              <div className="fg-row">
                <div className="fg"><label>Correo electrónico</label><input type="email" placeholder="tu@email.com" /></div>
                <div className="fg"><label>Teléfono (con código de país)</label><input type="tel" placeholder="+1 (555) 000-0000" /></div>
              </div>
              <div className="fg">
                <label>¿Qué área te interesa?</label>
                <select defaultValue="">
                  <option value="" disabled>Selecciona una opción</option>
                  <option>Alé Emprendimientos</option>
                  <option>Alé Teología</option>
                  <option>Alé Educación</option>
                  <option>Alé Personal</option>
                  <option>Información general</option>
                  <option>Donaciones / Patrocinio</option>
                </select>
              </div>
              <div className="fg"><label>Mensaje</label><textarea placeholder="¿En qué podemos ayudarte?" /></div>
              <button className="sub-btn" type="submit">Enviar mensaje →</button>
            </form>
          </div>

          {/* Sidebar */}
          <div>
            {/* Donation */}
            <div className="don-card rev">
              <h3>💙 Apoya el ministerio</h3>
              <p>Si deseas contribuir con este ministerio cristiano de formación educativa online, cada contribución marca una diferencia. ¡Gracias!</p>
              <div className="don-amts">
                <button className="don-amt on">$4.99</button>
                <button className="don-amt">$9.99</button>
                <button className="don-amt">$19.99</button>
                <button className="don-amt">Otro</button>
              </div>
              <button className="don-btn">Donar ahora →</button>
            </div>

            {/* WhatsApp */}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', background: '#25D366', marginBottom: 20 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.517 5.26l-.999 3.648 3.971-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              Escríbenos por WhatsApp
            </a>

            {/* Social */}
            <div className="social-list rev">
              <a href="https://www.youtube.com/@aletheiareddeemprendimiento" target="_blank" rel="noopener noreferrer" className="soc-link">
                <div className="soc-ico" style={{ background: '#FEE2E2', color: '#DC2626' }}>▶</div>
                <div>
                  <div className="soc-lbl">YouTube</div>
                  <div className="soc-handle">@aletheiareddeemprendimiento</div>
                </div>
              </a>
              <a href="https://aletheialared.com" target="_blank" rel="noopener noreferrer" className="soc-link">
                <div className="soc-ico" style={{ background: 'rgba(3,170,240,.1)', color: 'var(--brand)' }}>🌐</div>
                <div>
                  <div className="soc-lbl">Sitio Web</div>
                  <div className="soc-handle">aletheialared.com</div>
                </div>
              </a>
            </div>

            {/* FAQ */}
            <div className="rev" style={{ marginTop: 20 }}>
              <h4 style={{ fontSize: 16, fontWeight: 800, color: 'var(--dark)', marginBottom: 16 }}>Preguntas frecuentes</h4>
              <details style={{ marginBottom: 12, background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px' }}>
                <summary style={{ fontWeight: 700, fontSize: 14, color: 'var(--dark)', cursor: 'pointer' }}>¿Las sesiones son en línea o presencial?</summary>
                <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10, lineHeight: 1.65 }}>Ofrecemos opciones tanto en línea como presencial, grupales o personalizadas, adaptadas a diferentes horarios.</p>
              </details>
              <details style={{ marginBottom: 12, background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px' }}>
                <summary style={{ fontWeight: 700, fontSize: 14, color: 'var(--dark)', cursor: 'pointer' }}>¿Puedo personalizar mi horario?</summary>
                <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10, lineHeight: 1.65 }}>¡Sí! Ofrecemos horarios flexibles que se integran perfectamente a tu rutina y disponibilidad.</p>
              </details>
              <details style={{ marginBottom: 12, background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 20px' }}>
                <summary style={{ fontWeight: 700, fontSize: 14, color: 'var(--dark)', cursor: 'pointer' }}>¿Cómo se seleccionan los mentores?</summary>
                <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10, lineHeight: 1.65 }}>Nuestros mentores son seleccionados por su experiencia, trayectoria profesional y pasión por el desarrollo integral cristiano.</p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <Footer condensed />
    </>
  );
}
