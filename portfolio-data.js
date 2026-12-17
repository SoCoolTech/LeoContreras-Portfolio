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
      description: 'Sitio web para una firma inmobiliaria bilingüe en Connecticut, con enfoque en servicios inmobiliarios y conexión con la comunidad.',
      url: 'https://torbello.com/',
      tags: ['Bienes raíces', 'Bilingüe', 'EE. UU.']
    },
    {
      title: 'Vertical Safety HN',
      category: 'web',
      description: 'Sitio web y tienda digital para soluciones de seguridad industrial, protección contra caídas y equipos especializados.',
      url: 'https://www.verticalsafetyhn.shop/',
      tags: ['E-commerce', 'Industrial']
    },
    {
      title: 'Grupo Casem',
      category: 'web',
      description: 'Plataforma web para una empresa del sector inmobiliario en Honduras.',
      url: 'https://grupocasem.com/',
      tags: ['Bienes raíces', 'Honduras']
    },
    {
      title: 'Ana Tienda Online',
      category: 'web',
      description: 'Tienda online orientada a comercio electrónico y presentación de productos.',
      url: 'https://anatiendaonline.com/',
      tags: ['E-commerce', 'Catálogo']
    },
    {
      title: 'CDMX Servicio Técnico',
      category: 'web',
      description: 'Sitio para presentar servicios técnicos en Ciudad de México, con contacto directo y diseño adaptable.',
      url: 'https://blackopal-404.github.io/CDMX-Servicio-Tecnico/',
      tags: ['Servicios', 'Landing page']
    },
    {
      title: 'So Cool Tech Networking',
      category: 'app',
      description: 'Plataforma para una comunidad tecnológica y creativa: perfiles profesionales, portafolios, proyectos colaborativos y mensajería. Next.js, React y Supabase.',
      image: 'assets/proyectos/sct-networking-cover.webp',
      status: 'En desarrollo',
      tags: ['Next.js', 'Supabase', 'Comunidad']
    },
    {
      title: 'VirtualPOS-HN',
      category: 'app',
      description: 'Sistema de punto de venta para negocios en Honduras: ventas y caja, inventario, clientes, proveedores, compras y gastos, cotizaciones y reportes.',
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
      description: 'App SaaS multiempresa de fidelización para negocios en Honduras: puntos, recompensas, caja con QR/NFC y tarjeta digital del cliente en PWA y Wallet. React, NestJS y PostgreSQL.',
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
      description: 'Sistema de identidad visual: logotipo en versiones oscura, clara y acento, paleta de color y avatares para redes sociales.',
      image: 'assets/proyectos/sct-brand-identity.webp',
      tags: ['Branding', 'Logotipo', 'Paleta']
    }
  ],

  // Marcas cuyas redes sociales gestiono. Cada marca se muestra como una tarjeta
  // en Proyectos → Redes sociales, con acceso a cada perfil.
  socialBrands: [
    {
      brand: 'Vertical Safety HN',
      description: 'Contenido y presencia digital para una marca de seguridad industrial.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/verticalsafetyhn/' },
        { platform: 'instagram', url: 'https://www.instagram.com/verticalsafetyhn/' }
      ]
    },
    {
      brand: 'Beauty Care HN',
      description: 'Gestión de redes para una marca de belleza y cuidado personal.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/p/Beauty-Care-Hn-100095288653792/' },
        { platform: 'instagram', url: 'https://www.instagram.com/bcare.hn/' }
      ]
    },
    {
      brand: 'Torbello Real Estate',
      description: 'Presencia en Instagram para la firma inmobiliaria Torbello en Connecticut.',
      profiles: [
        { platform: 'instagram', url: 'https://www.instagram.com/torbello_ct/' }
      ]
    },
    {
      brand: 'Ilka Torres Realtor',
      description: 'Perfil profesional para una agente de bienes raíces.',
      profiles: [
        { platform: 'facebook', url: 'https://www.facebook.com/IlkaTorresRealtor' }
      ]
    },
    {
      brand: 'So Cool Tech',
      description: 'Canales de la comunidad tecnológica y creativa So Cool Tech.',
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
      description: 'Puntaje 65/100, nivel C1 Avanzado del MCER en comprensión lectora y auditiva.',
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
      description: 'Capacitación en concienciación de seguridad informática.',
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
