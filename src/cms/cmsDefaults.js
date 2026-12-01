export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'La Problemática', href: '#problematica' },
  { label: 'Conceptos Clave', href: '#conceptos' },
  { label: 'Guía de Acción', href: '#guia-accion' },
  { label: 'Canal Anónimo', href: '#canal-anonimo' },
];

export const DEFAULT_CMS_CONTENT = {
  general: {
    siteName: 'RedContigo',
    sitePrefix: 'Red',
    siteHighlight: 'Contigo',
    subtitle: 'Red de Apoyo, Igualdad y Espacios Seguros',
    authors: 'Claudia Chamoli & Dafnhe Rojas',
    authorsFooter: 'Claudia Chamoli, Dafnhe Rojas',
    logoImage: 'logo-redcontigo.png',
    cursorImage: 'puntero-custom.png',
    footerDescription:
      'Iniciativa comunitaria orientada a prevenir el acoso y la discriminación en la calle, promoviendo espacios seguros y escucha confidencial para todas las personas.',
    copyrightText:
      '© 2026 RedContigo — Iniciativa comunitaria de Claudia Chamoli y Dafnhe Rojas para promover calles seguras.',
    footerQuote: 'Donde hay respeto mutuo, florece la igualdad.',
    colors: {
      fondoPagina: '#C7D6E5',
      fondoPaginaAlt: '#BACBDA',
      arena: '#F8F7F4',
      arenaDark: '#EFECE6',
      pizarra: '#1E3A5F',
      pizarraDark: '#152A45',
      salvia: '#2A7B6F',
      salviaLight: '#EBF5F3',
      terracota: '#D97736',
      terracotaDark: '#B85F24',
      carbon: '#1F2937',
      grisMedio: '#4B5563',
    },
  },
  hero: {
    backgroundImage: 'fondo-inicio.jpg',
    badge: 'Iniciativa de Claudia Chamoli & Dafnhe Rojas',
    titleLead: 'Un espacio seguro donde tu voz importa y',
    titleHighlight: 'nunca estás solo.',
    description:
      'RedContigo es una red comunitaria de apoyo, información y escucha confidencial para prevenir el acoso y la discriminación de género en la calle. Comparte tu experiencia de forma anónima y recibe orientación para actuar y pedir ayuda.',
    primaryButtonText: 'Enviar Mensaje Anónimo',
    secondaryButtonText: 'Consultar mi Caso con Código',
    metrics: [
      {
        value: '100%',
        label: 'Confidencial y sin pedir nombres ni correos',
      },
      {
        value: 'Directo',
        label: 'Respuesta personalizada con tu código secreto',
      },
      {
        value: '24/7',
        label: 'Información confiable y rutas de ayuda gratuita',
      },
    ],
    trustCard: {
      headerLeft: 'Escucha Activa & Igualdad',
      headerRight: 'Entorno Protegido',
      scalePhrase:
        'Mismos derechos, mismas oportunidades, un mismo espacio seguro.',
      chatUserLabel: 'Usuario Anónimo',
      chatUserCode: 'RC-7492',
      chatUserMessage:
        'Hoy pasé por una situación incómoda caminando de regreso a casa. ¿Qué pasos puedo seguir sin exponer mis datos?',
      chatAdminLabel: 'Respuesta de Claudia & Dafnhe',
      chatAdminMessage:
        'Gracias por confiar en RedContigo con tu código RC-7492. Te acompañamos con orientación práctica, escucha confidencial y rutas seguras.',
      handsImage: 'apoyo-de-manos.jpg',
    },
  },
  fundamentos: {
    eyebrow: 'Fundamentos de la Iniciativa',
    title: 'Nuestro Proyecto: RedContigo',
    subtitle:
      'Nacemos de la necesidad de que todas las personas puedan caminar y permanecer en la calle con dignidad, tranquilidad y respeto.',
    cards: [
      {
        id: 'diagnostico',
        roman: 'I. Diagnóstico',
        title: 'La Problemática',
        borderTone: 'terracota',
        image: 'caminando.avif',
        alt: 'Persona caminando en espacio público',
        description:
          'Los comentarios no deseados, la persecución, la invasión del espacio personal y las burlas en la calle vulneran la tranquilidad cotidiana y limitan la libertad de transitar sin miedo.',
        quote: 'El silencio y el temor frenan el potencial humano.',
      },
      {
        id: 'propuesta',
        roman: 'II. Propuesta',
        title: 'Nuestra Solución',
        borderTone: 'salvia',
        image: 'OHNO.jpeg',
        alt: 'Escena de tensión en la vía pública que requiere apoyo preventivo',
        description:
          'RedContigo ofrece un canal anónimo con código secreto RC-XXXX para escuchar, orientar y acompañar sin exponer tu identidad, junto con herramientas preventivas y charlas comunitarias.',
        quote: 'Informar, escuchar y acompañar para transformar.',
      },
      {
        id: 'compromiso',
        roman: 'III. Compromiso',
        title: 'Justificación',
        borderTone: 'pizarra',
        image: 'tercera-propuesta.webp',
        alt: 'Comunidad unida promoviendo igualdad y respeto',
        description:
          'Creamos esta red para responder frente a la indiferencia cotidiana, demostrando cómo apoyar de forma segura a quien lo necesita y fomentar calles más justas para todas las personas.',
        quote: 'El respeto mutuo es responsabilidad de todos.',
      },
    ],
  },
  conceptos: {
    eyebrow: 'Marco Conceptual',
    title: 'Definición e Importancia',
    cards: [
      {
        id: 'espacio-seguro',
        badge: 'Concepto I',
        title: '¿Qué es un Espacio Seguro?',
        image: 'espacio-seguro.webp',
        alt: 'Representación de un espacio seguro y acogedor',
        icon: 'ph-house-line',
        description:
          'Es un entorno físico o digital libre de agresiones, burlas, intimidación o discriminación, donde cualquier persona puede expresarse, transitar y convivir con confianza, sabiendo que existen límites claros de respeto y respaldo solidario.',
      },
      {
        id: 'igualdad-genero',
        badge: 'Concepto II',
        title: '¿Qué es la Igualdad de Género?',
        image: 'igualdad-genero.jpeg',
        alt: 'Representación de igualdad de género y derechos',
        icon: 'ph-scales',
        description:
          'Es el principio que garantiza los mismos derechos, libertades, oportunidades y protección para mujeres, hombres y personas de todas las identidades, erradicando prejuicios y violencias que restringen la dignidad humana.',
      },
    ],
    pillarsBlock: {
      eyebrow: 'Pilares de una Sociedad Justa',
      title: '¿Por qué son vitales para nuestra salud y desarrollo?',
      pillars: [
        {
          id: 'salud-mental',
          title: 'Salud Mental',
          icon: 'ph-brain',
          description:
            'Caminar sin miedo reduce el estrés, la ansiedad y la hipervigilancia provocados por el acoso cotidiano en la vía pública.',
        },
        {
          id: 'autonomia',
          title: 'Autonomía',
          icon: 'ph-compass',
          description:
            'Los entornos seguros garantizan que cada persona decida sus rutas, horarios y proyectos de vida con plena libertad.',
        },
        {
          id: 'justicia-social',
          title: 'Justicia Social',
          icon: 'ph-scales',
          description:
            'El respeto mutuo y la ausencia de discriminación fortalecen la convivencia democrática y la igualdad real en comunidad.',
        },
      ],
    },
  },
  charlasYCitas: {
    eyebrow: 'Charlas y Orientación',
    title: 'Para tener espacios seguros y de igualdad',
    appointmentsEnabled: true,
    availabilityNote:
      'Agenda abierta para solicitar charlas comunitarias u orientación personalizada.',
    talks: [
      {
        id: 'charla-01',
        tag: 'Charla 01',
        title: 'Espacios Seguros para la Comunidad LGBT+',
        borderTone: 'salvia',
        image: 'comunidad-lgbt.jpg',
        alt: 'Charla de espacios seguros para la comunidad LGBT+',
        description:
          'Sesión dirigida a integrantes de la comunidad LGBT+ y aliados para prevenir la discriminación y el acoso en espacios públicos, brindando herramientas prácticas de protección, acompañamiento y defensa de derechos.',
      },
      {
        id: 'charla-02',
        tag: 'Charla 02',
        title: 'Convivencia, Respeto e Igualdad',
        borderTone: 'pizarra',
        image: 'charla-convivencia.jpg',
        alt: 'Charla abierta sobre convivencia pacífica, respeto e igualdad',
        description:
          'Charla abierta para toda la ciudadanía enfocada en el respeto al espacio personal, el trato digno y la prevención del acoso callejero para todos, promoviendo barrios, escuelas y calles tranquilas sin distinciones.',
      },
    ],
  },
  guiaAccion: {
    partA: {
      eyebrow: 'Acciones Concretas y Sostenidas',
      title: 'Fomentar y Crear Espacios Seguros',
      supportImage: 'espacios-seguros-apoyo.webp',
      supportImageAlt: 'Espacios seguros y apoyo en comunidad',
      pillars: [
        {
          id: 'pilar-01',
          tag: 'Pilar 01',
          title: 'Respeto e Igualdad en la Calle',
          icon: 'ph-users-three',
          description:
            'La vía pública nos pertenece a todas las personas por igual. Respetar implica eliminar comentarios invasivos, respetar el espacio corporal ajeno y construir una convivencia sin prejuicios.',
          points: [
            'Evita comentarios, silbidos o gestos sobre la apariencia de otras personas.',
            'Respeta el espacio personal en veredas, paraderos y transporte público.',
            'Promueve conversaciones respetuosas que cuestionen la normalización del acoso.',
          ],
          phrase: 'El espacio público se cuida cuando el respeto es regla diaria.',
        },
        {
          id: 'pilar-02',
          tag: 'Pilar 02',
          title: 'Pedir Ayuda y Reportar',
          icon: 'ph-megaphone',
          description:
            'Ante una situación de hostigamiento o persecución, tu bienestar va primero. Acudir a puntos seguros y dejar constancia ayuda a protegerte y activar rutas de atención.',
          points: [
            'Dirígete a un comercio abierto, estación iluminada o espacio con personal de atención.',
            'Comunícate con un familiar o contacto de confianza mientras te resguardas.',
            'Utiliza el Canal Anónimo de RedContigo o líneas gratuitas oficiales como Línea 100.',
          ],
          phrase: 'Pedir apoyo a tiempo es un acto de cuidado y fortaleza.',
        },
        {
          id: 'pilar-03',
          tag: 'Pilar 03',
          title: 'Apoyar a Quien lo Necesita',
          icon: 'ph-hand-heart',
          description:
            'Quienes presenciamos una situación incómoda podemos intervenir de manera segura y solidaria, evitando que la persona afectada se sienta aislada.',
          points: [
            'Acércate con calma y conversa con la persona afectada para acompañarla.',
            'Pregunta cómo puedes ayudarla sin invadir ni juzgar su reacción.',
            'Prioriza siempre desescalar el riesgo y resguardar la integridad de ambos.',
          ],
          phrase: 'Acompañar con empatía rompe el aislamiento en segundos.',
        },
        {
          id: 'pilar-04',
          tag: 'Pilar 04',
          title: 'Responsabilidad de Todas las Personas',
          icon: 'ph-globe-hemisphere-west',
          description:
            'Prevenir el acoso y la discriminación no es tarea de unos pocos: involucra a vecinos, estudiantes, familias, comercios e instituciones comprometidas con la igualdad.',
          points: [
            'No justifiques el hostigamiento como broma o costumbre inofensiva.',
            'Participa en charlas educativas y fomenta acuerdos de respeto en tu comunidad.',
            'Comparte recursos confiables de escucha y orientación gratuita.',
          ],
          phrase: 'Cuando toda la comunidad actúa, la calle se vuelve segura.',
        },
      ],
    },
    partB: {
      eyebrow: 'Guía Cotidiana de Convivencia',
      title: 'Consejos para Prevenir el Acoso y la Discriminación',
      exampleTitle: 'Un ejemplo: acoso en la calle',
      exampleImage: 'consejos-calle.webp',
      exampleImageAlt: 'Consejos prácticos frente al acoso callejero',
      exampleSummary:
        'Frente a comentarios invasivos, seguimiento o intimidación en la vía pública, estas tres recomendaciones orientan una respuesta segura y solidaria:',
      recommendations: [
        {
          id: 'rec-1',
          title: 'Respeta el espacio personal',
          description:
            'Mantén distancia física y evita miradas insistentes, gestos o comentarios no solicitados en calles y transporte.',
        },
        {
          id: 'rec-2',
          title: 'Apoya sin juzgar',
          description:
            'Si ves a alguien incómodo o en riesgo, valida lo que siente, ofrece compañía y evita cuestionar su vestimenta o ruta.',
        },
        {
          id: 'rec-3',
          title: 'Busca apoyo seguro',
          description:
            'Ingresa a un establecimiento iluminado, contacta a alguien de confianza y acude al Canal Anónimo o a líneas de ayuda gratuita.',
        },
      ],
    },
  },
  recursosYReferencias: {
    resources: [
      {
        id: 'res-linea-100',
        name: 'Línea 100 (Perú – MIMP)',
        description:
          'Orientación telefónica gratuita, confidencial y especializada las 24 horas.',
        href: 'tel:100',
      },
      {
        id: 'res-chat-100',
        name: 'Chat 100',
        description:
          'Servicio gratuito en línea para atención y orientación preventiva en tiempo real.',
        href: 'https://chat100.aurora.gob.pe/',
      },
      {
        id: 'res-pnp-105',
        name: 'Policía Nacional del Perú: 105',
        description:
          'Central de emergencias ante situaciones de peligro inmediato en la vía pública.',
        href: 'tel:105',
      },
    ],
    references: [
      {
        id: 'ref-onu-1',
        org: 'ONU Mujeres',
        detail:
          'Prevención del acoso y de la violencia contra las mujeres en espacios públicos.',
        url: 'https://www.unwomen.org/es',
      },
      {
        id: 'ref-onu-2',
        org: 'ONU Mujeres',
        detail:
          'Orientación para prevenir la violencia contra las mujeres y las niñas.',
        url: 'https://www.unwomen.org/es/what-we-do/ending-violence-against-women',
      },
      {
        id: 'ref-mimp',
        org: 'Ministerio de la Mujer y Poblaciones Vulnerables (MIMP)',
        detail: 'Política Nacional de Igualdad de Género.',
        url: 'https://www.gob.pe/mimp',
      },
      {
        id: 'ref-onu-lgbt',
        org: 'ONU Derechos Humanos – Libres e Iguales',
        detail:
          'Igualdad de derechos y prevención de la violencia y discriminación hacia la comunidad LGBT+.',
        url: 'https://www.unfe.org/es/',
      },
      {
        id: 'ref-defensoria',
        org: 'Defensoría del Pueblo (Perú)',
        detail:
          'Protección del derecho al respeto, la integridad y el tránsito seguro para hombres, mujeres y todas las personas sin discriminación.',
        url: 'https://www.defensoria.gob.pe/',
      },
    ],
    badgeText: 'Espacio Digital Libre de Discriminación',
  },
};

export const MEDIA_SLOTS = [
  { key: 'logo-redcontigo.png', label: 'Logotipo RedContigo', section: 'General' },
  { key: 'puntero-custom.png', label: 'Puntero personalizado (35x80)', section: 'General' },
  { key: 'fondo-inicio.jpg', label: 'Fondo superior Inicio', section: 'Hero / Inicio' },
  { key: 'apoyo-de-manos.jpg', label: 'Tarjeta derecha Inicio', section: 'Hero / Inicio' },
  { key: 'caminando.avif', label: 'La Problemática', section: 'Fundamentos' },
  { key: 'OHNO.jpeg', label: 'Nuestra Solución', section: 'Fundamentos' },
  { key: 'tercera-propuesta.webp', label: 'Justificación', section: 'Fundamentos' },
  { key: 'espacio-seguro.webp', label: '¿Qué es un Espacio Seguro?', section: 'Marco Conceptual' },
  { key: 'igualdad-genero.jpeg', label: '¿Qué es la Igualdad de Género?', section: 'Marco Conceptual' },
  { key: 'comunidad-lgbt.jpg', label: 'Charla 01 LGBT+', section: 'Charlas y Citas' },
  { key: 'charla-convivencia.jpg', label: 'Charla 02 Convivencia', section: 'Charlas y Citas' },
  { key: 'espacios-seguros-apoyo.webp', label: 'Imagen Pilares de Acción', section: 'Guía de Acción' },
  { key: 'consejos-calle.webp', label: 'Ejemplo: Acoso en la calle', section: 'Guía de Acción' },
];

