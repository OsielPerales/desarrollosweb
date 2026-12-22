export const classroom = 'https://iaprende-1415d.web.app/login';
export const workshop = 'https://studio--cnc-master-app.us-central1.hosted.app/login';

export const products = [
  { id: 'iaprende', name: 'iAprende', category: 'Formación', interest: 'academia',
    text: 'Practica con casos de tu puesto, entrega ejercicios y consulta tus evaluaciones en el aula.',
    url: classroom, action: 'Entrar al aula', more: '/academia', detail: 'Ver programas' },
  { id: 'cnc-master', name: 'CNC Master', category: 'Producción', interest: 'software',
    text: 'Convierte cotizaciones en pedidos y sigue cada trabajo desde el taller hasta la entrega.',
    url: workshop, action: 'Acceso del equipo', detail: 'Solicitar demostración' },
  { id: 'agent-factory', name: 'Agent Factory', category: 'Automatización', interest: 'ia',
    text: 'Coordina agentes de IA para clasificar solicitudes, detectar datos faltantes y preparar tareas para revisión.',
    status: 'Piloto', detail: 'Proponer un proceso' },
  { id: 'acp-studio', name: 'ACP Studio', category: 'Producción', interest: 'software',
    text: 'Visualiza exhibidores y mostradores de panel compuesto de aluminio en 3D y estima el material por hoja.',
    status: 'Piloto', detail: 'Consultar un diseño' },
  { id: 'sierra-01', name: 'Sierra-01', category: 'Automatización', interest: 'cnc',
    text: 'Desarrollamos un sistema para aprovechar mejor los listones y las tiras de MDF a partir de una lista de cortes.',
    status: 'En desarrollo', detail: 'Consultar el proyecto' },
  { id: 'cyd', name: 'Corte y Diseño CNC', category: 'Producción', interest: 'cnc',
    text: 'Fabricamos mobiliario, señalética y exhibidores personalizados en Monclova. Cuéntanos qué necesitas y en qué medidas.',
    status: 'Servicio', detail: 'Cotizar fabricación' },
];
