-- Lagos Media / Leo Contreras Portfolio
-- Seed de proyectos y perfiles sociales compartidos por el propietario.
-- Ejecutar en Supabase > SQL Editor DESPUÉS de tener creadas las tablas
-- public.projects y public.social_profiles, y de aplicar las migraciones existentes.
-- Script idempotente por URL: puede ejecutarse nuevamente sin duplicar estos registros.

begin;

-- Sitios web y proyectos digitales.
insert into public.projects
  (title, description, category, project_url, cover_image, published, display_order)
select v.title, v.description, v.category, v.project_url, null, true, v.display_order
from (values
  ('Torbello Real Estate Advisors',
   'Sitio web para una firma inmobiliaria bilingüe en Connecticut, con enfoque en servicios inmobiliarios y conexión con la comunidad.',
   'web', 'https://torbello.com/', 10),
  ('Grupo Casem',
   'Plataforma web para una empresa del sector inmobiliario en Honduras.',
   'web', 'https://grupocasem.com/', 20),
  ('Ana Tienda Online',
   'Tienda online orientada a comercio electrónico y presentación de productos.',
   'web', 'https://anatiendaonline.com/', 30),
  ('Vertical Safety HN',
   'Sitio web y tienda digital para soluciones de seguridad industrial, protección contra caídas y equipos especializados.',
   'web', 'https://www.verticalsafetyhn.shop/', 40),
  ('CDMX Servicio Técnico',
   'Proyecto web para presentar servicios técnicos en Ciudad de México.',
   'web', 'https://blackopal-404.github.io/CDMX-Servicio-Tecnico/', 50)
) as v(title, description, category, project_url, display_order)
where not exists (
  select 1 from public.projects p where p.project_url = v.project_url
);

-- Perfiles de redes sociales. Son enlaces de presencia digital de cada marca;
-- no implican que la plataforma permita incrustar su contenido dentro del sitio.
insert into public.social_profiles
  (title, platform, profile_url, description, published, display_order, image_url)
select v.title, v.platform, v.profile_url, v.description, true, v.display_order, null
from (values
  ('Vertical Safety HN · Facebook', 'facebook',
   'https://www.facebook.com/verticalsafetyhn/',
   'Presencia de Vertical Safety HN en Facebook.', 10),
  ('Vertical Safety HN · Instagram', 'instagram',
   'https://www.instagram.com/verticalsafetyhn/',
   'Presencia de Vertical Safety HN en Instagram.', 20),
  ('Beauty Care HN · Facebook', 'facebook',
   'https://www.facebook.com/p/Beauty-Care-Hn-100095288653792/',
   'Presencia de Beauty Care HN en Facebook.', 30),
  ('Beauty Care HN · Instagram', 'instagram',
   'https://www.instagram.com/bcare.hn/',
   'Presencia de Beauty Care HN en Instagram.', 40),
  ('Torbello · Instagram', 'instagram',
   'https://www.instagram.com/torbello_ct/',
   'Presencia de Torbello Real Estate Advisors en Instagram.', 50),
  ('Ilka Torres Realtor · Facebook', 'facebook',
   'https://www.facebook.com/IlkaTorresRealtor',
   'Perfil profesional de Ilka Torres Realtor en Facebook.', 60),
  ('So Cool Tech · Facebook', 'facebook',
   'https://www.facebook.com/SOCOOLTECHHN/',
   'Presencia de So Cool Tech en Facebook.', 70),
  ('So Cool Tech · Instagram', 'instagram',
   'https://www.instagram.com/SOCOOLTECHHN/',
   'Presencia de So Cool Tech en Instagram.', 80)
) as v(title, platform, profile_url, description, display_order)
where not exists (
  select 1 from public.social_profiles s where s.profile_url = v.profile_url
);

commit;

notify pgrst, 'reload schema';
