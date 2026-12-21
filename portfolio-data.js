/*
 * Contenido base del portafolio.
 * Se muestra siempre, aunque Supabase no responda. Lo que se agregue desde
 * "Administrar portafolio" se suma a esta lista (los duplicados por URL se omiten).
 *
 * Tipos de proyecto (campo "category"):
 *   web     → Sitios web (tarjeta con captura automática del sitio)
 *   app     → Aplicaciones
 *   social  → Gestión de redes sociales (una tarjeta por marca)
 *   design  → Diseño e identidad de marca
 *   marketing → Marketing digital
 */
window.PORTFOLIO_DATA = {
  projects: [
    {
      title: 'Torbello Real Estate Advisors',
      category: 'web',
      description: 'Sitio en inglés y español para una inmobiliaria de Connecticut que atiende a la comunidad latina.',
      url: 'https://torbello.com/',
      tags: ['Bienes raíces', 'Bilingüe', 'EE. UU.']
    },
    {
      title: 'Vertical Safety HN',
      category: 'web',
      description: 'Sitio y tienda en línea para una empresa que vende equipo de seguridad industrial y protección contra caídas.',
      url: 'https://www.verticalsafetyhn.shop/',
      tags: ['E-commerce', 'Industrial']
    },
    {
      title: 'Grupo Casem',
      category: 'web',
      description: 'Sitio web para una empresa inmobiliaria en Honduras.',
      url: 'https://grupocasem.com/',
      tags: ['Bienes raíces', 'Honduras']
    },
    {
      title: 'Ana Tienda Online',
      category: 'web',
      description: 'Tienda en línea para mostrar y vender productos.',
      url: 'https://anatiendaonline.com/',
      tags: ['E-commerce', 'Catálogo']
    },
    {
      title: 'CDMX Servicio Técnico',
      category: 'web',
      description: 'Página para un servicio técnico en Ciudad de México, pensada para que los clientes escriban directo desde el teléfono.',
      url: 'https://blackopal-404.github.io/CDMX-Servicio-Tecnico/',
      tags: ['Servicios', 'Landing page']
    },
    {
      title: 'So Cool Tech Networking',
      category: 'app',
      description: 'Una comunidad en línea para gente de tecnología y creativos: cada quien tiene su perfil y portafolio, colabora en proyectos y chatea con otros. Hecha con Next.js y Supabase.',
      image: 'assets/proyectos/sct-networking-cover.webp',
      status: 'En desarrollo',
      tags: ['Next.js', 'Supabase', 'Comunidad']
    },
    {
      title: 'VirtualPOS-HN',
      category: 'app',
      description: 'Punto de venta en la nube para negocios hondureños. Cobra con escáner, lleva inventario y clientes, y emite facturas con CAI del SAR.',
      url: 'https://pleased-teal-trout-10.hostingersite.com/',
      // El sitio no permite mostrarse dentro de otro (frame-ancestors 'none'),
      // así que la tarjeta muestra capturas reales y un botón para abrir la app.
      embed: false,
      image: 'assets/proyectos/virtualpos/dashboard.webp',
      gallery: [
        'assets/proyectos/virtualpos/dashboard.webp',
        'assets/proyectos/virtualpos/punto-de-venta.webp',
        'assets/proyectos/virtualpos/escaner.webp',
        'assets/proyectos/virtualpos/reportes.webp',
        'assets/proyectos/virtualpos/factura.webp',
        'assets/proyectos/virtualpos/facturacion-cai.webp',
        'assets/proyectos/virtualpos/acceso.webp'
      ],
      tags: ['Punto de venta', 'Facturación SAR', 'Inventario']
    },
    {
      title: 'Cx Fidelity Card',
      category: 'app',
      description: 'Programa de lealtad para negocios en Honduras: los clientes juntan puntos, los cambian por premios y llevan su tarjeta en el celular. Hecha con React, NestJS y PostgreSQL.',
      image: 'assets/proyectos/cx-fidelity/plataforma.webp',
      gallery: [
        'assets/proyectos/cx-fidelity/plataforma.webp',
        'assets/proyectos/cx-fidelity/negocio.webp',
        'assets/proyectos/cx-fidelity/caja.webp',
        'assets/proyectos/cx-fidelity/recompensas.webp',
        'assets/proyectos/cx-fidelity/cliente-pwa.webp',
        'assets/proyectos/cx-fidelity/acceso.webp'
      ],
      url: 'https://inspired-mistyrose-goldfinch-82.hostingersite.com/',
      embed: false,
      status: 'En desarrollo',
      tags: ['SaaS', 'Fidelización', 'PWA']
    },
    {
      title: 'So Cool Tech · Identidad de marca',
      category: 'design',
      description: 'Logo, paleta de colores y avatares para redes de So Cool Tech, en versión clara y oscura.',
      image: 'assets/proyectos/sct-brand-identity.webp',
      tags: ['Branding', 'Logotipo', 'Paleta']
    }
  ],

  // Marcas cuyas redes sociales gestiono. Cada marca se muestra como una tarjeta
  // en Proyectos → Redes sociales, con acceso a cada perfil.
  socialBrands: [
    {
      brand: 'Vertical Safety HN',
      description: 'Contenido y manejo de redes para una marca de seguridad industrial.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/verticalsafetyhn/' },
        { platform: 'instagram', url: 'https://www.instagram.com/verticalsafetyhn/' }
      ]
    },
    {
      brand: 'Beauty Care HN',
      description: 'Manejo de redes para una marca de belleza y cuidado personal.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/p/Beauty-Care-Hn-100095288653792/' },
        { platform: 'instagram', url: 'https://www.instagram.com/bcare.hn/' }
      ]
    },
    {
      brand: 'Torbello Real Estate',
      description: 'Instagram de la inmobiliaria Torbello, en Connecticut.',
      profiles: [
        { platform: 'instagram', url: 'https://www.instagram.com/torbello_ct/' }
      ]
    },
    {
      brand: 'Ilka Torres Realtor',
      description: 'Página de Facebook de una agente de bienes raíces.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/IlkaTorresRealtor' }
      ]
    },
    {
      brand: 'So Cool Tech',
      description: 'Las redes de So Cool Tech, nuestra comunidad de tecnología y creatividad.',
      own: true,
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/SOCOOLTECHHN/' },
        { platform: 'instagram', url: 'https://www.instagram.com/SOCOOLTECH/' }
      ]
    }
  ],

  // Certificaciones, de la más reciente a la más antigua.
  certifications: [
    {
      title: 'Certificación de inglés EF SET · C1 Avanzado',
      issuer: 'EF SET',
      issued_at: '26 feb 2025',
      area: 'Idiomas',
      description: 'Nivel C1 (avanzado) en lectura y comprensión auditiva, con 65 de 100 puntos.',
      image: 'assets/certificados/ingles-efset.jpg',
      thumb: 'assets/certificados/ingles-efset-thumb.webp'
    },
    {
      title: 'Nivelación Educativa para facilitadores',
      issuer: 'USAID · RTI International · Fundación Zamora Terán',
      issued_at: '20–21 ene 2025',
      area: 'Educación',
      description: 'Diploma de participación del proyecto Progresa con Educación. 16 horas, Tegucigalpa.',
      image: 'assets/certificados/progresa-educacion.jpg',
      thumb: 'assets/certificados/progresa-educacion-thumb.webp'
    },
    {
      title: 'Comercio Electrónico & Fintech para MIPYMES',
      issuer: 'Sube Latinoamérica · USAID (TMS)',
      issued_at: '',
      area: 'Negocios digitales',
      description: 'Programa “Comercio Electrónico para Todos”. Código f99c78cc-ab05-49c4-8add-e5f776e541c1.',
      image: 'assets/certificados/ecommerce.jpg',
      thumb: 'assets/certificados/ecommerce-thumb.webp'
    },
    {
      title: 'Adaptando soluciones en realidad extendida y aumentada',
      issuer: 'UNAH · Centro de Innovación en Realidad Extendida (CIRE)',
      issued_at: '15 sep 2023',
      area: 'Tecnología',
      description: 'Curso-taller de 10 horas. Certificación CIRE-EON-XR-022023239.',
      image: 'assets/certificados/unah-realidad-extendida.jpg',
      thumb: 'assets/certificados/unah-realidad-extendida-thumb.webp',
      pdf: 'assets/certificados/unah-realidad-extendida.pdf'
    },
    {
      title: 'Kevin Mitnick Security Awareness Training 2022',
      issuer: 'DAI',
      issued_at: '13 sep 2022',
      area: 'Ciberseguridad',
      description: 'Capacitación para reconocer y evitar riesgos de seguridad informática.',
      image: 'assets/certificados/mitnick.jpg',
      thumb: 'assets/certificados/mitnick-thumb.webp',
      pdf: 'assets/certificados/mitnick.pdf'
    },
    {
      title: 'HTML',
      issuer: 'Sololearn',
      issued_at: '3 feb 2018',
      area: 'Desarrollo web',
      description: 'Certificado de curso CT-O2QGYFTL.',
      image: 'assets/certificados/html-sololearn.jpg',
      thumb: 'assets/certificados/html-sololearn-thumb.webp',
      pdf: 'assets/certificados/html-sololearn.pdf'
    }
  ],

  videos: [],
  // Galería de diseño (sección "Diseño"). Se oculta sola si está vacía.
  images: []
};
