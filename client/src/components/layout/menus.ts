// Opciones de las barras de navegación
import { ShieldCheck, BarChart3, BookOpen, CalendarDays, Globe, List, MonitorPlay, Radio, Scale, Trophy, UserPlus, Users } from 'lucide-react';
import type { ItemMenu } from './tiposMenu';
import type { GrupoMenu } from './MenuMovil';

export const MENU_CONCURSO_ADMIN: ItemMenu[] = [
  { texto: 'Participantes', descripcion: 'Inscritos de cualquier concurso', icono: Users, a: '/admin/participantes' },
  { texto: 'Jueces', descripcion: 'Semblanzas y códigos de acceso', icono: Scale, a: '/admin/jueces' },
];

export const MENU_VIVO_ADMIN: ItemMenu[] = [
  { texto: 'Control en vivo', descripcion: 'Rondas, turnos y calificaciones', icono: Radio, a: '/admin/control' },
  { texto: 'Resultados', descripcion: 'Clasificación, calificaciones y bitácora', icono: BarChart3, a: '/admin/resultados' },
  { texto: 'Revelar ganadores', descripcion: 'Sobres de los 3 primeros lugares', icono: Trophy, a: '/admin/ganadores' },
  { texto: 'Pantalla de proyección', descripcion: 'Se abre en otra ventana', icono: MonitorPlay, a: '/proyeccion', externo: true },
];

export const GRUPOS_ADMIN: GrupoMenu[] = [
  { titulo: 'Concurso', items: [...MENU_CONCURSO_ADMIN, { texto: 'Palabras', descripcion: 'Banco por nivel de dificultad', icono: BookOpen, a: '/admin/palabras' }] },
  { titulo: 'En vivo', items: MENU_VIVO_ADMIN },
  { titulo: 'Sitio', items: [{ texto: 'Administradores', icono: ShieldCheck, a: '/admin/administradores' }, { texto: 'Ver sitio público', icono: Globe, a: '/' }] },
];

/** Menú público: las secciones bajan dentro de la página principal */
export const menuConcursos = (irA: (id: string) => void): ItemMenu[] => [
  { texto: 'Concurso en curso', descripcion: 'Sigue la transmisión en vivo', icono: Radio, alClic: () => irA('concurso-en-curso') },
  { texto: 'Nuestro jurado', descripcion: 'Jueces y semblanzas', icono: Scale, alClic: () => irA('jurado') },
  { texto: 'Próximos concursos', descripcion: 'Fechas y sedes', icono: CalendarDays, alClic: () => irA('proximos-concursos') },
  { texto: 'Concursos anteriores', descripcion: 'Ganadores y escuelas', icono: Trophy, alClic: () => irA('concursos-pasados') },
  { texto: 'Todos los concursos', descripcion: 'Calendario completo', icono: List, a: '/concursos' },
  { texto: 'Inscribirme', descripcion: 'Registro de participantes', icono: UserPlus, a: '/registro' },
];


/** Opciones extra del menú de usuario del administrador */
export const EXTRAS_ADMIN: ItemMenu[] = [
  { texto: 'Administradores', icono: ShieldCheck, a: '/admin/administradores' },
  { texto: 'Ver sitio público', icono: Globe, a: '/' },
  { texto: 'Abrir proyección', icono: MonitorPlay, a: '/proyeccion', externo: true },
];
