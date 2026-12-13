import Footer from '@/components/Footer';
import CoursesClient, { type Course } from '@/components/CoursesClient';
import { getCourses } from '@/lib/sanity';

const coursesFallback: Course[] = [
  { title: '¡Emprende Ya! Aprovecha tus Fortalezas', desc: 'Una formación con el método comprobado UDIER para que construyas tu empresa de manera segura y rentable, articulando tu propósito de vida con la razón de ser de tu emprendimiento.', area: 'emprendimientos', price: 'De pago', isFree: false, duration: '', lessons: 16, active: true },
  { title: 'Liderazgo Eclesiástico y Transformación Digital: IA para una Exégesis Científicamente Responsable', desc: 'Cómo integrar la inteligencia artificial al quehacer teológico de forma responsable. Un curso para líderes que quieren navegar el siglo XXI con fidelidad bíblica.', area: 'teologia', price: 'De pago', isFree: false, duration: '', lessons: 16, active: true },
  { title: 'Piloto Automático Off: El Manual para Vivir 100% como Discípulo de Jesucristo', desc: 'Un reto directo a quienes viven espiritualmente en modo automático. Las herramientas prácticas para un compromiso radical y completo como seguidor de Cristo. ¡Es gratis, aprovéchalo!', area: 'personal', price: 'Gratis', isFree: true, duration: '', lessons: 15, active: true },
  { title: 'Diseño de Planes y Programas de Formación', desc: 'Aprende a estructurar programas de formación efectivos integrando la fe cristiana con metodologías del siglo XXI.', area: 'educacion', price: '', isFree: false, duration: '', active: false },
  { title: 'La Fe Cristiana y la Tecnología Siglo XXI', desc: 'Cosmovisión bíblica para navegar el mundo digital, las redes sociales y los desafíos tecnológicos desde una perspectiva cristiana.', area: 'teologia', price: '', isFree: false, duration: '', active: false },
  { title: 'Nuevos cursos de Alé Educación', desc: 'Estamos preparando programas de formación para educadores y facilitadores que desean enseñar con excelencia y propósito.', area: 'educacion', price: '', isFree: false, duration: '', active: false },
  { title: 'Árbol de Vida: Tu Mapa de Competencias', desc: 'Descubre y desarrolla las competencias con las que Dios te dotó. Un journey de autoconocimiento profundo y aplicación práctica.', area: 'personal', price: '', isFree: false, duration: '', active: false },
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
          <h1>Elige tu área de aprendizaje</h1>
          <p>Cuatro caminos, un mismo norte. Selecciona el área que más resuena con tu vocación.</p>
        </div>
      </div>

      <div className="pg-content">
        <CoursesClient courses={courses} />
      </div>

      <Footer condensed />
    </>
  );
}
