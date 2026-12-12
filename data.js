export const DEMO_CREDENTIALS = {
  email: 'mfmartinezr@uniboyaca.edu.co',
  username: 'mfmartinezr',
  password: 'Mm112222',
  code: '66424156'
};

export const STUDENT_PROFILE = {
  fullName: 'Maria Fernanda Martinez Rivillas',
  email: 'mfmartinezr@uniboyaca.edu.co',
  code: '66424156'
};

export const MENU_OPTIONS = [
  { id: 'plan', label: 'Plan de estudios', headerTag: 'PLAN DE ESTUDIOS' },
  { id: 'asignaturas', label: 'Asignaturas inscritas', headerTag: '' },
  { id: 'notas', label: 'Notas parciales', headerTag: 'NOTAS' },
  { id: 'horario', label: 'Horario de clases', headerTag: 'HORARIO' }
];

export const PLAN_INTRO_TEXT =
  'A continuación encontrará la última nota obtenida en una asignatura, para conocer en detalle el historial de calificaciones debe presentar la solicitud de certificación a la Secretaría General cumpliendo con los procesos institucionales establecidos. Para mayor información comuníquese con secretariageneral@uniboyaca.edu.co';

export const SCHEDULE_INTRO_TEXT =
  'Apreciado(a) estudiante, los cursos orientados en modalidad virtual no tienen horario de clase y es posible que a través de esta opción no sean incluidos en el listado de asignaturas, recuerde que su contenido se encuentra disponible en la plataforma de educación virtual.';

export const LEGAL_NOTE_TEXT =
  'Nota: La información presentada en cada una de las opciones aquí expuestas, NO se constituyen como certificación válida expedida por la Universidad de Boyacá. Todas las certificaciones deben ser canceladas en la oficina de Tesorería y solicitadas en las Oficinas de Registro y Control Académico de la Institución, y únicamente las certificaciones expedidas en papel membrete y firmadas por los funcionarios a cargo de la información son válidos.';

export const PLAN_ESTUDIOS_DATA = [
  {
    period: '202610',
    useWeightedAverage: true,
    status: 'NORMAL',
    subjects: [
      { code: '66508', name: 'INGLÉS II', credits: 2, grade: '3,7' },
      { code: '66514', name: 'ELECTIVA LIBRE I', credits: 2, grade: '4,1' },
      { code: '66498', name: 'PROCEDIMIENTOS MÉDICOS BÁSICOS', credits: 3, grade: '3,8' },
      { code: '66518', name: 'ÉTICA PROFESIONAL', credits: 2, grade: '4,5' },
      { code: '66504', name: 'SALUD AMBIENTAL', credits: 3, grade: '4,1' },
      { code: '66501', name: 'MICROBIOLOGÍA CLÍNICA', credits: 4, grade: '4,0' },
      { code: '66502', name: 'PARASITOLOGÍA GENERAL', credits: 3, grade: '3,9' }
    ]
  },
  {
    period: '202520',
    useWeightedAverage: true,
    status: 'NORMAL',
    subjects: [
      { code: '66483', name: 'PATOLOGÍA GENERAL', credits: 4, grade: '3,8' },
      { code: '66486', name: 'SALUD COMUNITARIA II', credits: 3, grade: '4,0' },
      { code: '66496', name: 'PSICOLOGÍA DEL DESARROLLO', credits: 2, grade: '4,5' },
      { code: '66487', name: 'CONSTITUCIÓN Y FORMACIÓN CIUDADANA', credits: 2, grade: '4,2' },
      { code: '66493', name: 'PROCEDIMIENTOS BÁSICOS DE LABORATORIO', credits: 3, grade: '3,7' },
      { code: '66492', name: 'EMBRIOLOGÍA HUMANA', credits: 3, grade: '4,1' }
    ]
  },
  {
    period: '202510',
    useWeightedAverage: true,
    status: 'NORMAL',
    subjects: [
      { code: '66471', name: 'FISIOLOGÍA HUMANA', credits: 4, grade: '3,9' },
      { code: '66458', name: 'SALUD COMUNITARIA I', credits: 3, grade: '4,2' },
      { code: '66444', name: 'INGLÉS I', credits: 2, grade: '4,3' },
      { code: '66443', name: 'BIOQUÍMICA II', credits: 4, grade: '3,7' },
      { code: '66459', name: 'INMUNOLOGÍA BÁSICA', credits: 3, grade: '4,0' },
      { code: '66431', name: 'BIOESTADÍSTICA', credits: 2, grade: '4,2' }
    ]
  },
  {
    period: '202420',
    average: '3,91',
    status: 'NORMAL',
    subjects: [
      { code: '66420', name: 'FORMACIÓN INTEGRAL II', grade: '3,7' },
      { code: '66423', name: 'HISTOLOGÍA GENERAL', grade: '3,3' },
      { code: '66405', name: 'EXPRESIÓN ORAL Y ESCRITA', grade: '4,6' },
      { code: '66411', name: 'BIOQUÍMICA I', grade: '3,6' },
      { code: '66418', name: 'HUMANIDADES', grade: '4,7' },
      { code: '66410', name: 'MORFOLOGÍA HUMANA', grade: '3,5' }
    ]
  },
  {
    period: '202410',
    average: '4',
    status: 'NORMAL',
    subjects: [
      { code: '66430', name: 'INFORMÁTICA BÁSICA', grade: '3,9' },
      { code: '66406', name: 'DEPORTE FORMATIVO', grade: '4,1' },
      { code: '66409', name: 'FÍSICA GENERAL', grade: '3,8' },
      { code: '66407', name: 'FORMACIÓN INTEGRAL I', grade: '4,8' },
      { code: '66402', name: 'LÓGICA MATEMÁTICA', grade: '4,0' },
      { code: '66451', name: 'BIOLOGÍA CELULAR Y MOLECULAR', grade: '4,1' },
      { code: '66404', name: 'QUÍMICA GENERAL', grade: '3,7' },
      { code: '66403', name: 'INTRODUCCIÓN AL PROGRAMA', grade: '3,9' }
    ]
  }
];

export function calculateWeightedAverage(subjects) {
  let weightedSum = 0;
  let totalCredits = 0;

  for (const subject of subjects) {
    const grade = Number.parseFloat(String(subject.grade).replace(',', '.'));
    const credits = Number(subject.credits ?? 1);
    if (!Number.isNaN(grade) && credits > 0) {
      weightedSum += grade * credits;
      totalCredits += credits;
    }
  }

  if (totalCredits === 0) {
    return '0,00';
  }

  const rounded = Number((weightedSum / totalCredits).toFixed(2));
  if (Number.isInteger(rounded)) {
    return String(rounded);
  }
  return rounded.toFixed(2).replace('.', ',');
}

export function getPeriodAverage(period) {
  if (period.useWeightedAverage) {
    return calculateWeightedAverage(period.subjects);
  }
  return period.average;
}

export const ASIGNATURAS_INSCRITAS_DATA = [
  {
    code: '66510',
    name: 'ELECTIVA DE PROFUNDIZACIÓN 1',
    group: '4',
    enrolledAt: '17/07/2026 6:56:19 p. m.'
  },
  {
    code: '77314',
    name: 'ELECTIVA COMPLEMENTARIA 1',
    group: '1 - 11',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  },
  {
    code: '66505',
    name: 'VIGILANCIA EN SALUD',
    group: '1',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  },
  {
    code: '66512',
    name: 'CIENCIAS FARMACÉUTICAS',
    group: '1 - 11',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  },
  {
    code: '66498',
    name: 'GENÓMICA',
    group: '3',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  },
  {
    code: '11821',
    name: 'INGLÉS 3',
    group: '12',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  },
  {
    code: '33215',
    name: 'PROBLEMAS DE CONTEXTO',
    group: '7',
    enrolledAt: '17/07/2026 7:15:08 p. m.'
  },
  {
    code: '66509',
    name: 'PSICOPATOLOGÍA',
    group: '2',
    enrolledAt: '17/07/2026 7:00:08 p. m.'
  },
  {
    code: '66520',
    name: 'TECNOLOGÍAS BIOMÉDICAS',
    group: '1',
    enrolledAt: '14/07/2026 8:49:30 a. m.'
  }
];

export const NOTAS_PARCIALES_DATA = [
  {
    code: '66498',
    group: '3',
    name: 'GENÓMICA',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,1' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,3' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,4' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '3,7' }
    ]
  },
  {
    code: '66512',
    group: '1',
    name: 'CIENCIAS FARMACÉUTICAS',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,2' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '3,3' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,4' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,6' }
    ]
  },
  {
    code: '11821',
    group: '12',
    name: 'INGLÉS 3',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,3' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,6' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,2' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '3,8' }
    ]
  },
  {
    code: '66520',
    group: '1',
    name: 'TECNOLOGÍAS BIOMÉDICAS',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,4' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '3,5' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,6' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,5' }
    ]
  },
  {
    code: '66505',
    group: '1',
    name: 'VIGILANCIA EN SALUD',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,1' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,5' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,2' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '3,8' }
    ]
  },
  {
    code: '77314',
    group: '11',
    name: 'ELECTIVA COMPLEMENTARIA 1',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,6' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,2' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,5' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,6' }
    ]
  },
  {
    code: '66510',
    group: '4',
    name: 'ELECTIVA DE PROFUNDIZACIÓN 1',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,4' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,3' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,6' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,5' }
    ]
  },
  {
    code: '66509',
    group: '2',
    name: 'PSICOPATOLOGÍA',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,2' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,0' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,3' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,0' }
    ]
  },
  {
    code: '33215',
    group: '7',
    name: 'PROBLEMAS DE CONTEXTO',
    items: [
      { description: 'EVALUACIÓN PARCIAL (20%)', weight: 0.2, grade: '4,3' },
      { description: 'EXAMEN PARCIAL (20%)', weight: 0.2, grade: '4,6' },
      { description: 'EVALUACIÓN FINAL (20%)', weight: 0.2, grade: '4,7' },
      { description: 'EXAMEN FINAL (40%)', weight: 0.4, grade: '4,5' }
    ]
  }
];

export function calculatePartialFinalGrade(items) {
  let total = 0;

  for (const item of items) {
    const parsed = Number.parseFloat(String(item.grade).replace(',', '.'));
    const clamped = Number.isNaN(parsed) ? 0 : Math.min(5.0, Math.max(0.0, parsed));
    const weight = Number(item.weight ?? 0);
    total += clamped * weight;
  }

  const finalClamped = Math.min(5.0, Math.max(0.0, total));
  return finalClamped.toFixed(2).replace('.', ',');
}

export const HORARIO_DATA = [
  {
    code: '66510',
    name: 'ELECTIVA DE PROFUNDIZACIÓN 1',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '',
      JUEVES: '16:00-19:00\n(E2-102 SALON)',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '77314',
    name: 'ELECTIVA COMPLEMENTARIA 1',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '',
      JUEVES: '14:00-16:00\n(REMOTO-MEDIADO POR TECNOLOGÍA)',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '66505',
    name: 'VIGILANCIA EN SALUD',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '',
      JUEVES: '',
      VIERNES: '',
      SABADO: '14:00-16:00\n(E1-201-202 SALON)'
    }
  },
  {
    code: '66512',
    name: 'CIENCIAS FARMACÉUTICAS',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '',
      JUEVES: '07:00-10:00\n(EC-204-205 SALON)',
      VIERNES: '',
      SABADO: '07:00-10:00\n(E10-108 SALON)'
    }
  },
  {
    code: '66498',
    name: 'GENÓMICA',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '07:00-10:00\n(E10-108 SALON)',
      JUEVES: '',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '11821',
    name: 'INGLÉS 3',
    days: {
      LUNES: '09:00-11:00\n(E1-205 SALON)',
      MARTES: '09:00-11:00\n(E3-304 SALON)',
      MIERCOLES: '',
      JUEVES: '',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '33215',
    name: 'PROBLEMAS DE CONTEXTO',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '17:00-19:00\n(E2-101 SALON)',
      JUEVES: '',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '66509',
    name: 'PSICOPATOLOGÍA',
    days: {
      LUNES: '',
      MARTES: '17:00-19:00\n(EC-307 SALON)',
      MIERCOLES: '',
      JUEVES: '',
      VIERNES: '',
      SABADO: ''
    }
  },
  {
    code: '66520',
    name: 'TECNOLOGÍAS BIOMÉDICAS',
    days: {
      LUNES: '',
      MARTES: '',
      MIERCOLES: '',
      JUEVES: '',
      VIERNES: '14:00-17:00\n(E3-204 SALON)',
      SABADO: ''
    }
  }
];
