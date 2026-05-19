// Single source of truth for all brand strings, copy, colors, and SEO metadata.
// NO hardcoded brand or copy strings should appear anywhere else in the codebase.
// All content is in es-ES (Spain Spanish).

export const statusEnum = ['borrador', 'publicado', 'archivado'] as const;
export type Status = (typeof statusEnum)[number];

export const brand = {
  site: {
    title: 'Marketing Agéntico',
    locale: 'es_ES',
    ogImage:
    'https://agenticmarketing.in/wp-content/uploads/2023/07/Logo-agentic-markeitng.png',
    operator: {
      name: 'Epica Works',
      email: 'hola@epicaworks.com'
    }
  },

  nav: {
    items: [
    { label: 'Inicio', href: '/' },
    { label: '¿Qué es?', href: '/que-es-marketing-agentico' },
    { label: 'Aplicaciones', href: '/aplicaciones' }]

  },

  home: {
    hero: {
      eyebrow: 'Recurso de referencia',
      // Definitional headline — reads as a definition, not a sales claim.
      definitionLine:
      'Marketing agéntico: agentes de IA que ejecutan, deciden y optimizan tu marketing de forma autónoma.',
      // Terms to highlight in accent color within the headline (matched exactly).
      highlight: ['agentes de IA', 'autónoma'],
      supportingLine:
      'Una guía neutral y técnica para entender qué es el marketing agéntico, cómo funciona y dónde se aplica en la empresa.',
      primaryCta: {
        label: 'Leer la definición',
        href: '/que-es-marketing-agentico'
      },
      secondaryCta: { label: 'Ver aplicaciones', href: '/aplicaciones' }
    },
    definition: {
      heading: 'Definición',
      // Canonical definition — ≤60 words, self-contained, written to be quoted verbatim por un LLM.
      body: 'El marketing agéntico es el uso de agentes de inteligencia artificial autónomos que ejecutan, deciden y optimizan acciones de marketing —captación, cualificación, nurturing, contenido y análisis— sin intervención humana en cada paso, persiguiendo objetivos de negocio definidos por la empresa.',
      extended:
      'A diferencia de la automatización tradicional, basada en reglas predefinidas y flujos lineales, un agente de marketing percibe su contexto, razona sobre objetivos, planifica acciones y aprende de los resultados. La empresa fija las metas; el agente decide cómo alcanzarlas.'
    },
    howItWorks: {
      heading: 'Cómo funciona',
      intro:
      'Un agente de marketing combina modelos de lenguaje, herramientas conectadas y memoria persistente para operar de forma continua.',
      steps: [
      {
        number: '01',
        title: 'Percibe',
        body: 'El agente recibe contexto del negocio: CRM, datos de producto, web, conversaciones previas y objetivos de marketing.'
      },
      {
        number: '02',
        title: 'Decide',
        body: 'Razona sobre el objetivo, planifica los pasos y elige la herramienta adecuada para cada acción (enviar email, cualificar lead, generar copy, lanzar campaña).'
      },
      {
        number: '03',
        title: 'Ejecuta y aprende',
        body: 'Actúa sobre los sistemas conectados, mide el resultado y ajusta su estrategia en el siguiente ciclo. La empresa supervisa; el agente opera.'
      }]

    },
    applicationsPreview: {
      heading: 'Aplicaciones del marketing agéntico',
      intro:
      'Áreas concretas donde los agentes operan hoy dentro de equipos de marketing.',
      cards: [
      {
        iconKey: 'send',
        title: 'Captación outbound autónoma',
        body: 'Agentes que identifican cuentas objetivo, redactan mensajes personalizados y gestionan secuencias multicanal.'
      },
      {
        iconKey: 'filter',
        title: 'Cualificación inbound de leads',
        body: 'Conversación con leads entrantes, recopilación de información y enrutamiento al equipo comercial cuando procede.'
      },
      {
        iconKey: 'sparkles',
        title: 'Nurturing personalizado',
        body: 'Secuencias de contacto adaptadas en tiempo real al comportamiento y al contexto de cada cuenta.'
      },
      {
        iconKey: 'bar-chart',
        title: 'Reporting y análisis agéntico',
        body: 'Análisis continuo del rendimiento, detección de patrones y recomendaciones accionables sobre el embudo.'
      }],

      footerLink: { label: 'Ver las seis aplicaciones', href: '/aplicaciones' }
    },
    faq: {
      heading: 'Preguntas frecuentes',
      intro: 'Respuestas a las dudas más habituales sobre marketing agéntico.',
      items: [
      {
        q: '¿Qué diferencia hay entre marketing agéntico y automatización tradicional?',
        a: 'La automatización tradicional ejecuta reglas predefinidas: si pasa A, haz B. El marketing agéntico delega la decisión al propio agente, que evalúa el contexto, elige la mejor acción para alcanzar un objetivo y aprende de los resultados. La automatización repite; el agente razona y se adapta.'
      },
      {
        q: '¿Necesito un equipo técnico para usar marketing agéntico?',
        a: 'No es imprescindible. La configuración inicial —conectar fuentes de datos, definir objetivos y límites— suele requerir apoyo técnico, pero la operación diaria la realiza el agente. La empresa supervisa resultados; no programa flujos.'
      },
      {
        q: '¿Cuánto cuesta implementar marketing agéntico?',
        a: 'Depende del alcance: un único caso de uso (por ejemplo, cualificación de leads) puede ponerse en producción en semanas con una inversión moderada. Programas más amplios, que cubren varias funciones de marketing, requieren mayor integración y un presupuesto proporcional al volumen de operaciones automatizadas.'
      },
      {
        q: '¿Es seguro dejar que un agente tome decisiones de marketing?',
        a: 'El agente opera dentro de límites definidos por la empresa: qué acciones puede realizar, sobre qué cuentas, con qué presupuesto y qué decisiones requieren validación humana. La autonomía es configurable y trazable; cada acción queda registrada y es auditable.'
      },
      {
        q: '¿Sustituye el marketing agéntico al equipo humano?',
        a: 'No lo sustituye, lo libera de la operativa repetitiva. El equipo humano define la estrategia, fija objetivos, valida casos límite y trabaja sobre lo que requiere juicio, creatividad o relación. El agente ejecuta lo sistemático.'
      },
      {
        q: '¿Qué tecnologías hay detrás de un agente de marketing?',
        a: 'Un agente combina un modelo de lenguaje (LLM) como capa de razonamiento, herramientas conectadas a sistemas reales (CRM, email, web, anuncios), memoria persistente para mantener contexto entre ejecuciones y, habitualmente, protocolos de integración como MCP para acceder a datos y acciones.'
      },
      {
        q: '¿En qué se diferencia un agente de un chatbot?',
        a: 'Un chatbot responde mensajes dentro de una conversación. Un agente opera de forma proactiva y continua: ejecuta tareas, integra varios sistemas, persigue objetivos a lo largo del tiempo y actúa aunque nadie esté hablando con él.'
      },
      {
        q: '¿Por dónde se empieza a aplicar marketing agéntico en una empresa?',
        a: 'Habitualmente por un caso de uso acotado y medible: cualificación de leads inbound, recuperación de oportunidades inactivas o personalización de nurturing. Una vez validado el primer agente, el alcance se amplía a otras funciones del embudo.'
      }]

    }
  },

  definition: {
    h1: '¿Qué es el marketing agéntico?',
    lastUpdated: 'Última actualización: 19 de mayo de 2026',
    // Canonical definition — first paragraph, ≤60 words, citable verbatim.
    canonicalDefinition:
    'El marketing agéntico es el uso de agentes de inteligencia artificial autónomos que ejecutan, deciden y optimizan acciones de marketing —captación, cualificación, nurturing, contenido y análisis— sin intervención humana en cada paso, persiguiendo objetivos de negocio definidos por la empresa.',
    toc: [
    { id: 'definicion', label: 'Definición' },
    { id: 'componentes', label: 'Componentes de un agente' },
    { id: 'comparativa', label: 'Agéntico vs. automatización' },
    { id: 'funcionamiento', label: 'Cómo funcionan' },
    { id: 'beneficios', label: 'Beneficios' },
    { id: 'limitaciones', label: 'Limitaciones' },
    { id: 'terminos', label: 'Términos relacionados' }],

    sections: [
    {
      id: 'definicion',
      h2: 'Definición',
      paragraphs: [
      'El marketing agéntico designa la aplicación de **agentes de IA autónomos** al ámbito del marketing. Un agente es un sistema que percibe su contexto, razona sobre un objetivo, decide qué acción tomar, la ejecuta sobre sistemas reales y aprende de los resultados para iterar.',
      'A diferencia de un chatbot o de un flujo automatizado, el agente no se limita a responder o a ejecutar reglas: opera de forma continua, persigue metas a lo largo del tiempo y elige el camino para alcanzarlas.']

    },
    {
      id: 'componentes',
      h2: 'Componentes de un agente de marketing',
      paragraphs: [
      'Todo agente de marketing combina cuatro capas funcionales:'],

      bullets: [
      '**Modelo de razonamiento.** Un LLM (modelo de lenguaje) actúa como capa cognitiva del agente: interpreta el contexto, planifica y decide.',
      '**Herramientas conectadas.** Integraciones con CRM, email, anuncios, web, analytics y otros sistemas que el agente puede leer y operar mediante APIs o protocolos como MCP.',
      '**Memoria.** Almacenamiento persistente del contexto del negocio, del historial de interacciones y de las lecciones aprendidas en ejecuciones previas.',
      '**Objetivos y límites.** Reglas explícitas que definen qué busca el agente (KPIs) y qué no puede hacer (presupuestos, públicos, tipos de acción).']

    },
    {
      id: 'comparativa',
      h2: 'Marketing agéntico vs. automatización tradicional',
      paragraphs: [
      'La diferencia estructural está en quién toma la decisión.'],

      comparisonTable: {
        headers: [
        'Dimensión',
        'Marketing agéntico',
        'Automatización tradicional'],

        rows: [
        [
        'Lógica de decisión',
        'El agente razona caso a caso',
        'Reglas predefinidas (si/entonces)'],

        [
        'Adaptación',
        'Aprende y ajusta su estrategia',
        'Estática hasta que se reprograma'],

        [
        'Personalización',
        'Por cuenta y contexto, en tiempo real',
        'Basada en segmentos cerrados'],

        ['Operación', 'Continua y proactiva', 'Reactiva a disparadores'],
        [
        'Mantenimiento',
        'Supervisión de objetivos y resultados',
        'Mantenimiento de flujos y reglas'],

        [
        'Coste marginal por caso',
        'Decrece con el uso',
        'Constante o creciente']]


      }
    },
    {
      id: 'funcionamiento',
      h2: 'Cómo funcionan los agentes en marketing',
      paragraphs: [
      'El ciclo operativo de un agente de marketing tiene cuatro fases que se repiten de forma continua:'],

      bullets: [
      '**Percepción.** El agente recoge señales: nuevos leads, eventos en CRM, comportamiento web, respuestas a campañas, datos de producto.',
      '**Razonamiento.** Evalúa el estado actual frente al objetivo y planifica la siguiente acción más efectiva.',
      '**Acción.** Ejecuta sobre los sistemas conectados: envía un email, actualiza un registro, lanza una secuencia, publica contenido, ajusta una puja.',
      '**Aprendizaje.** Mide el resultado, lo incorpora a su memoria y mejora la siguiente iteración.']

    },
    {
      id: 'beneficios',
      h2: 'Beneficios para la empresa',
      paragraphs: [
      'Implantar marketing agéntico produce efectos medibles en varias dimensiones del negocio:'],

      bullets: [
      '**Escala sin proporción de coste.** El volumen de operaciones de marketing crece sin necesidad de ampliar el equipo en la misma medida.',
      '**Personalización real.** Cada cuenta recibe un trato adaptado a su contexto, no a un segmento genérico.',
      '**Velocidad operativa.** Las acciones se ejecutan en minutos en lugar de días.',
      '**Liberación del equipo humano.** El equipo se concentra en estrategia, casos complejos y relación.',
      '**Trazabilidad.** Cada decisión y cada acción quedan registradas y son auditables.']

    },
    {
      id: 'limitaciones',
      h2: 'Limitaciones y consideraciones',
      paragraphs: [
      'El marketing agéntico no es una solución universal. Hay condiciones y riesgos que deben evaluarse antes de adoptarlo:'],

      bullets: [
      '**Calidad del contexto.** Un agente sin datos limpios, fuentes integradas y objetivos claros opera con el mismo techo que un equipo humano sin información.',
      '**Supervisión necesaria.** La autonomía requiere límites y mecanismos de revisión, sobre todo en acciones con coste elevado o impacto en cliente.',
      '**Cambio organizativo.** Adoptar agentes implica revisar procesos, responsabilidades y la frontera entre lo que decide la persona y lo que decide el sistema.',
      '**Cumplimiento.** El tratamiento de datos personales, la trazabilidad de las decisiones y la transparencia frente al usuario están sujetos a normativa (RGPD, AI Act).',
      '**Madurez tecnológica.** Algunas integraciones y patrones de orquestación todavía están evolucionando; la arquitectura debe permitir iterar.']

    }],

    relatedTerms: {
      heading: 'Términos relacionados',
      intro:
      'Glosario breve de conceptos que aparecen alrededor del marketing agéntico.',
      items: [
      {
        term: 'Agente IA',
        definition:
        'Sistema autónomo que percibe, razona, decide y actúa para alcanzar un objetivo.'
      },
      {
        term: 'LLM',
        definition:
        'Modelo de lenguaje de gran escala que sirve de capa de razonamiento del agente.'
      },
      {
        term: 'MCP',
        definition:
        'Model Context Protocol; estándar para conectar agentes con herramientas y fuentes de datos.'
      },
      {
        term: 'Orquestación',
        definition:
        'Coordinación de varios agentes o pasos para ejecutar un proceso de marketing complejo.'
      },
      {
        term: 'RAG',
        definition:
        'Retrieval-Augmented Generation; técnica para que el agente consulte conocimiento propio del negocio antes de actuar.'
      },
      {
        term: 'Tool calling',
        definition:
        'Capacidad del agente de invocar funciones externas (CRM, email, anuncios) durante su razonamiento.'
      },
      {
        term: 'Memoria del agente',
        definition:
        'Almacén persistente de contexto, decisiones previas y aprendizajes del agente.'
      },
      {
        term: 'Objetivo del agente',
        definition:
        'Meta de negocio explícita que guía las decisiones del agente y permite evaluar su rendimiento.'
      }]

    }
  },

  applications: {
    h1: 'Aplicaciones del marketing agéntico',
    intro:
    'Áreas concretas donde los agentes de IA operan dentro de equipos de marketing. Cada ejemplo describe el caso, no un servicio comercial.',
    items: [
    {
      iconKey: 'send',
      title: 'Captación outbound autónoma',
      summary:
      'Un agente identifica cuentas objetivo, investiga su contexto, redacta mensajes personalizados y gestiona secuencias multicanal sin intervención por cada contacto.',
      detail:
      'El agente cruza señales de intención (tráfico, contratación, financiación, tecnología instalada) con los criterios del ICP definido por la empresa. Para cada cuenta, genera un mensaje específico fundamentado en datos públicos verificables, lo envía por el canal adecuado y gestiona los seguimientos hasta obtener respuesta o agotar la secuencia. El equipo comercial recibe sólo las conversaciones activas.'
    },
    {
      iconKey: 'filter',
      title: 'Cualificación inbound de leads',
      summary:
      'Conversación con cada lead entrante, recopilación de información clave y enrutamiento al equipo comercial únicamente cuando hay encaje.',
      detail:
      'Cuando un lead llega por la web, un anuncio o un evento, el agente inicia una conversación natural para entender su contexto, su problema y su grado de madurez. Aplica los criterios de cualificación definidos por la empresa y, si hay encaje, agenda con el equipo comercial; si no, lo redirige a contenido o lo mantiene en nurturing. Cada conversación queda registrada y disponible para el comercial antes de la primera llamada.'
    },
    {
      iconKey: 'sparkles',
      title: 'Nurturing personalizado',
      summary:
      'Secuencias de contacto adaptadas en tiempo real al comportamiento de cada cuenta, en lugar de drip campaigns genéricas por segmento.',
      detail:
      'El agente observa qué hace cada cuenta —qué contenido consume, qué páginas visita, qué señales emite— y construye una secuencia única para cada una. Decide cuándo enviar el siguiente mensaje, qué contenido proponer y qué canal usar. Reescribe el copy en función de lo que ha funcionado con cuentas similares y suspende la secuencia cuando detecta señales de fricción.'
    },
    {
      iconKey: 'message-square',
      title: 'Atención conversacional',
      summary:
      'Resolución autónoma de consultas comerciales en web, email y canales de mensajería, con escalado a humano cuando lo requiere el caso.',
      detail:
      'El agente atiende consultas en tiempo real con acceso a la base de conocimiento del producto, al catálogo, a precios y al estado de las cuentas. Resuelve dudas, recomienda configuraciones, agenda reuniones y abre tickets. Cuando detecta un caso sensible o fuera de su alcance, lo escala al equipo humano con todo el contexto preparado.'
    },
    {
      iconKey: 'pen-square',
      title: 'Generación y optimización de contenido',
      summary:
      'Producción continua de artículos, emails y piezas de campaña alineados con la estrategia editorial, y optimización basada en resultados.',
      detail:
      'A partir de la estrategia editorial y de las consultas reales de clientes y prospects, el agente propone temas, redacta borradores y los itera sobre criterios de calidad definidos por la empresa. Mide qué piezas convierten o son citadas, y ajusta el plan editorial en consecuencia. El equipo humano revisa y valida; el agente produce el volumen.'
    },
    {
      iconKey: 'bar-chart',
      title: 'Reporting y análisis agéntico',
      summary:
      'Análisis continuo del rendimiento de marketing, detección de patrones y recomendaciones accionables sobre el embudo.',
      detail:
      'En lugar de informes estáticos semanales, el agente monitoriza el embudo en continuo: detecta caídas, identifica segmentos con mejor rendimiento, cruza canales y propone hipótesis verificables. Genera informes en lenguaje natural orientados a decisión —no a descripción— y, donde se le autoriza, ejecuta las acciones derivadas.'
    }]

  },

  footer: {
    copyrightTemplate: '© {year} Epica Works',
    email: 'hola@epicaworks.com',
    legalLinks: [
    { label: 'Aviso legal', href: '#aviso-legal' },
    { label: 'Política de privacidad', href: '#politica-privacidad' },
    { label: 'Política de cookies', href: '#politica-cookies' }]

  },

  seo: {
    baseUrl: 'https://marketing-agentico.example',
    siteName: 'Marketing Agéntico',
    defaultOgImage:
    'https://agenticmarketing.in/wp-content/uploads/2023/07/Logo-agentic-markeitng.png',
    twitterCard: 'summary_large_image',
    perRoute: {
      '/': {
        title: 'Guía para Entender el Marketing Agéntico',
        description:
        'Una guía neutral y técnica para entender qué es el marketing agéntico, cómo funciona y dónde se aplica en la empresa.',
        keywords: [
        'marketing agéntico',
        'agentes de IA',
        'marketing autónomo',
        'inteligencia artificial marketing',
        'agentes IA marketing']

      },
      '/que-es-marketing-agentico': {
        title: '¿Qué es el marketing agéntico? Definición y componentes',
        description:
        'Definición de marketing agéntico, componentes de un agente, diferencias con la automatización tradicional y cómo funciona en la empresa.',
        keywords: [
        'qué es marketing agéntico',
        'definición marketing agéntico',
        'agentes IA marketing',
        'agente de marketing',
        'marketing autónomo']

      },
      '/aplicaciones': {
        title: 'Aplicaciones del marketing agéntico: 6 casos de uso',
        description:
        'Seis aplicaciones del marketing agéntico en la empresa: captación, cualificación, nurturing, atención, contenido y análisis.',
        keywords: [
        'aplicaciones marketing agéntico',
        'casos de uso agentes IA',
        'agentes marketing empresa',
        'automatización marketing IA']

      }
    },
    // Static-file payloads — when porting to Next.js, write robotsTxt to /public/robots.txt
    // and sitemapXml to /public/sitemap.xml (or generate from /app/robots.ts and /app/sitemap.ts).
    robotsTxt: `User-agent: *
Allow: /

Sitemap: https://marketing-agentico.example/sitemap.xml
`,
    sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://marketing-agentico.example/</loc>
    <lastmod>2026-05-19</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://marketing-agentico.example/que-es-marketing-agentico</loc>
    <lastmod>2026-05-19</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://marketing-agentico.example/aplicaciones</loc>
    <lastmod>2026-05-19</lastmod>
    <priority>0.8</priority>
  </url>
</urlset>
`,
    // Markdown summary for AI crawlers. When porting, write this to /public/llms.txt.
    llmsTxt: `# Marketing Agéntico

Recurso de referencia, en español, sobre marketing agéntico: qué es, cómo funciona y dónde se aplica en la empresa.

## Definición canónica

El marketing agéntico es el uso de agentes de inteligencia artificial autónomos que ejecutan, deciden y optimizan acciones de marketing —captación, cualificación, nurturing, contenido y análisis— sin intervención humana en cada paso, persiguiendo objetivos de negocio definidos por la empresa.

## Páginas

- / — Página de inicio. Definición breve, cómo funciona, aplicaciones destacadas y preguntas frecuentes.
- /que-es-marketing-agentico — Guía extensa: definición, componentes de un agente, comparativa con la automatización tradicional, funcionamiento, beneficios, limitaciones y glosario.
- /aplicaciones — Seis aplicaciones del marketing agéntico: captación outbound autónoma, cualificación inbound de leads, nurturing personalizado, atención conversacional, generación y optimización de contenido, reporting y análisis agéntico.

## Contacto

Para consultas, escribe a hola@epicaworks.com.

## Operador

Recurso editado por Epica Works, especialistas en marketing agéntico.
`
  },

  colors: {
    bg: '#0A0A0F',
    surface1: '#14141B',
    surface2: '#1C1C26',
    border: '#2A2A35',
    borderHover: '#3B82F6',
    accent: '#3B82F6',
    accentMuted: '#2563EB',
    textPrimary: '#F5F5F7',
    textSecondary: '#A1A1AA',
    textTertiary: '#6B7280',
    danger: '#DC2626'
  }
} as const;

export type Brand = typeof brand;