export interface Instructor {
  id: number;
  nombre: string;
  cedula: string;
  email: string;
  telefono: string;
  area: string;
  fechaIngreso: string;
  estado: 'Activo' | 'Inactivo';
  banco?: string;
  tipoCuenta?: string;
  numeroCuenta?: string;
  totalInformes: number;
  tasaAprobacion: number;
}

export interface Informe {
  id: string;
  instructorId: number;
  mes: string;
  estado: 'Aprobado' | 'En Revision' | 'Requiere Correcciones' | 'Pendiente de Entrega';
  fechaEntrega: string;
  fechaRevision?: string;
  revisadoPor?: string;
  observacion?: string;
  diasEspera?: number;
}

export interface Notificacion {
  id: number;
  tipo: 'correccion' | 'aprobado' | 'recordatorio' | 'sistema';
  titulo: string;
  descripcion: string;
  fecha: string;
  fechaExacta?: string;
  leida: boolean;
  informeId?: string;
}

export const mockInstructores: Instructor[] = [
  { 
    id: 1, 
    nombre: "María Fernanda López Ruiz", 
    cedula: "1023456789",
    email: "maria.lopez@sena.edu.co", 
    telefono: "+57 310 234 5678",
    area: "Desarrollo de Software", 
    fechaIngreso: "15 Mar 2022",
    estado: "Activo", 
    banco: "Davivienda", 
    tipoCuenta: "Ahorros",
    numeroCuenta: "****5678", 
    totalInformes: 34, 
    tasaAprobacion: 94 
  },
  { 
    id: 2, 
    nombre: "Carlos Andrés Martínez", 
    cedula: "1098765432",
    email: "carlos.martinez@sena.edu.co", 
    telefono: "+57 315 876 5432",
    area: "Robótica", 
    fechaIngreso: "20 Ene 2023", 
    estado: "Activo",
    totalInformes: 18, 
    tasaAprobacion: 89 
  },
  { 
    id: 3, 
    nombre: "Ana María Rodríguez", 
    cedula: "1087654321",
    email: "ana.rodriguez@sena.edu.co", 
    telefono: "+57 320 123 4567",
    area: "Desarrollo de Software", 
    fechaIngreso: "10 Jun 2021",
    estado: "Activo", 
    totalInformes: 22, 
    tasaAprobacion: 86 
  },
  { 
    id: 4, 
    nombre: "Pedro Gómez Torres", 
    cedula: "1076543210",
    email: "pedro.gomez@sena.edu.co", 
    telefono: "+57 312 987 6543",
    area: "Agropecuario", 
    fechaIngreso: "05 Sep 2020", 
    estado: "Inactivo",
    totalInformes: 31, 
    tasaAprobacion: 92 
  },
];

export const mockInformes: Informe[] = [
  { 
    id: "INF-2025-01", 
    instructorId: 1, 
    mes: "Enero 2025", 
    estado: "Aprobado",
    fechaEntrega: "30 Ene 2025", 
    fechaRevision: "31 Ene 2025",
    revisadoPor: "Juan Pérez",
    observacion: "Informe completo y bien documentado. Excelente trabajo." 
  },
  { 
    id: "INF-2024-12", 
    instructorId: 1, 
    mes: "Diciembre 2024", 
    estado: "Aprobado",
    fechaEntrega: "22 Dic 2024", 
    fechaRevision: "23 Dic 2024",
    revisadoPor: "Juan Pérez",
    observacion: "Buen trabajo. Todas las actividades bien documentadas." 
  },
  { 
    id: "INF-2024-11", 
    instructorId: 1, 
    mes: "Noviembre 2024",
    estado: "Requiere Correcciones",
    fechaEntrega: "18 Nov 2024", 
    fechaRevision: "25 Nov 2024",
    revisadoPor: "Coord. Juan Pérez",
    observacion: "Por favor incluir más detalles sobre las actividades de la semana 3. Faltan evidencias fotográficas de los talleres prácticos realizados." 
  },
  { 
    id: "INF-2024-10", 
    instructorId: 1, 
    mes: "Octubre 2024", 
    estado: "Aprobado",
    fechaEntrega: "27 Oct 2024", 
    revisadoPor: "Juan Pérez" 
  },
  { 
    id: "INF-2825-02-047", 
    instructorId: 2, 
    mes: "Febrero 2025",
    estado: "En Revision", 
    fechaEntrega: "08 Feb 2025", 
    diasEspera: 3 
  },
  { 
    id: "INF-2825-02-046", 
    instructorId: 3, 
    mes: "Febrero 2025",
    estado: "En Revision", 
    fechaEntrega: "07 Feb 2025", 
    diasEspera: 4 
  },
];

export const mockNotificaciones: Notificacion[] = [
  { 
    id: 1, 
    tipo: "correccion",
    titulo: "Correcciones Solicitadas - Noviembre 2024",
    descripcion: "El coordinador ha solicitado correcciones en tu informe de Noviembre 2024. Por favor incluir más detalles sobre las actividades de la semana 3 y añadir evidencias fotográficas.",
    fecha: "Hace 2 días", 
    fechaExacta: "03 Feb 2025, 10:30 AM",
    leida: false, 
    informeId: "INF-2024-11" 
  },
  { 
    id: 2, 
    tipo: "aprobado",
    titulo: "Informe Aprobado - Enero 2025",
    descripcion: "Tu informe de Enero 2025 ha sido aprobado por el coordinador. Excelente trabajo.",
    fecha: "Hace 5 días", 
    fechaExacta: "31 Ene 2025, 2:15 PM",
    leida: false, 
    informeId: "INF-2025-01" 
  },
  { 
    id: 3, 
    tipo: "recordatorio",
    titulo: "Recordatorio - Próximo Informe",
    descripcion: "Te recordamos que el informe de Febrero 2025 vence el 15 de febrero. Quedan 10 días para la entrega.",
    fecha: "Hace 1 semana", 
    fechaExacta: "29 Ene 2025, 9:00 AM",
    leida: true 
  },
  { 
    id: 4, 
    tipo: "aprobado",
    titulo: "Informe Aprobado - Diciembre 2024",
    descripcion: "Tu informe de Diciembre 2024 fue aprobado.",
    fecha: "Hace 2 meses", 
    leida: true 
  },
  { 
    id: 5, 
    tipo: "sistema",
    titulo: "Bienvenido al sistema",
    descripcion: "Tu cuenta ha sido activada exitosamente.",
    fecha: "Hace 3 meses", 
    leida: true 
  },
];
