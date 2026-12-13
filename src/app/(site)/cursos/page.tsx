import Footer from '@/components/Footer';
import CoursesClient, { type Course } from '@/components/CoursesClient';
import { getCourses } from '@/lib/sanity';

const coursesFallback: Course[] = [
  { title: 'Lanzamiento de Negocios con Propósito', desc: 'Desarrolla tu idea de negocio con fundamentos bíblicos y herramientas prácticas de emprendimiento moderno.', area: 'emprendimientos', price: 'Gratis', isFree: true, duration: '8 semanas', lessons: 12, active: true },
  { title: 'Fundamentos de Teología Bíblica', desc: 'Estudio profundo de las doctrinas esenciales de la fe cristiana con una perspectiva académica y devocional.', area: 'teologia', price: '$29.99', isFree: false, duration: '10 semanas', lessons: 15, active: true },
  { title: 'Liderazgo Transformacional Cristiano', desc: 'Desarrolla las habilidades de liderazgo que necesitas para influir positivamente en tu entorno personal y profesional.', area: 'personal', price: 'Gratis', isFree: true, duration: '6 semanas', lessons: 10, active: true },
  { title: 'Marketing Digital para Ministerios', desc: 'Aprende estrategias digitales efectivas para expandir el alcance de tu ministerio o emprendimiento cristiano.', area: 'emprendimientos', price: '$19.99', isFree: false, duration: '6 semanas', lessons: 8, active: false },
  { title: 'Hermenéutica Avanzada', desc: 'Métodos de interpretación bíblica para una comprensión más profunda y contextualizada de las Escrituras.', area: 'teologia', price: '$34.99', isFree: false, duration: '12 semanas', lessons: 18, active: false },
  { title: 'Pedagogía Cristiana Innovadora', desc: 'Metodologías educativas contemporáneas aplicadas al contexto de la enseñanza cristiana y formación de discípulos.', area: 'educacion', price: '$24.99', isFree: false, duration: '8 semanas', lessons: 12, active: false },
  { title: 'Inteligencia Emocional y Fe', desc: 'Integra los principios de la inteligencia emocional con una cosmovisión cristiana para relaciones más saludables.', area: 'personal', price: 'Gratis', isFree: true, duration: '4 semanas', lessons: 6, active: false },
];

export const revalidate = 60;

export default async function CursosPage() {
  const cms = await getCourses();
  const courses: Course[] = (cms as any[]).length > 0
    ? (cms as any[]).map((c) => ({
        title: c.title,
        desc: c.description || '',
        area: c.area || 'emprendimientos',
        price: c.isFree ? 'Gratis' : (c.price || ''),
        isFree: Boolean(c.isFree),
        duration: c.duration || '',
        lessons: c.lessons,
        coverUrl: c.coverUrl || '',
        externalUrl: c.externalUrl || '',
        active: !c.isComingSoon,
      }))
    : coursesFallback;

  return (
    <>
      <div className="pg-header">
        <div className="pg-header-inner">
          <h1>Cursos</h1>
          <p>Explora nuestra oferta formativa en cuatro áreas de desarrollo integral.</p>
        </div>
      </div>

      <div className="pg-content">
        <CoursesClient courses={courses} />
      </div>

      <Footer condensed />
    </>
  );
}
