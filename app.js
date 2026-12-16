(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const SUPABASE_URL='https://xbvfaotbvzobnazwlbgy.supabase.co';
const SUPABASE_KEY='sb_publishable_56bfADG4ku0xLjKQZon8uQ_vP6vGGoZ';
const BUCKET='portfolio-media';
const sb=window.supabase?window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;
const wa='https://wa.me/50496939045';
let data={projects:[],videos:[],images:[],social:[],certifications:[]},filter='all',tab='projects',logged=false,profileId='00000000-0000-4000-8000-000000000001';
const notify=(title,message='')=>showDialog({title,message,confirmText:'Entendido',cancelText:'',onConfirm:()=>{}});
const showDialog=({title,message='',confirmText='Confirmar',cancelText='Cancelar',onConfirm=()=>{},fields=null,danger=false})=>{
 let modal=$('#uiDialog');if(!modal){modal=document.createElement('div');modal.id='uiDialog';modal.className='modal ui-dialog';modal.innerHTML='<div class="backdrop" data-ui-cancel></div><div class="modal-box ui-dialog-box" role="dialog" aria-modal="true"><button class="close" type="button" data-ui-cancel aria-label="Cerrar">✕</button><p class="eyebrow">LAGOS MEDIA</p><h2 id="uiDialogTitle"></h2><p class="ui-dialog-message"></p><form class="ui-dialog-form"></form><div class="ui-dialog-actions"><button type="button" class="button button-glass" data-ui-cancel>Cancelar</button><button type="button" class="button button-primary" data-ui-confirm></button></div></div>';document.body.append(modal)}
 modal.querySelector('#uiDialogTitle').textContent=title;modal.querySelector('.ui-dialog-message').textContent=message;const form=modal.querySelector('.ui-dialog-form');form.innerHTML='';
 (fields||[]).forEach(f=>{const label=document.createElement('label');label.textContent=f.label;let input=document.createElement(f.type==='textarea'?'textarea':'input');input.name=f.name;input.value=f.value??'';input.required=!!f.required;if(f.type!=='textarea')input.type=f.type||'text';label.append(input);form.append(label)});
 modal.querySelectorAll('[data-ui-cancel]').forEach(b=>b.onclick=()=>modal.classList.remove('open'));const cb=modal.querySelector('[data-ui-confirm]');cb.textContent=confirmText;cb.classList.toggle('danger-button',danger);modal.querySelector('.ui-dialog-actions [data-ui-cancel]').hidden=!cancelText;cb.onclick=()=>{if(!form.reportValidity())return;const values=Object.fromEntries(new FormData(form).entries());modal.classList.remove('open');onConfirm(values)};modal.classList.add('open');if(fields?.length)setTimeout(()=>form.querySelector('input,textarea')?.focus(),40);else cb.focus();
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=s=>{try{return new URL(s,location.href).href}catch{return ''}};
const cloudLink=s=>{try{const u=new URL(s,location.href),h=u.hostname.replace(/^www\./,'');if(h==='drive.google.com'){const id=u.pathname.match(/\/file\/d\/([^/]+)/)?.[1]||u.searchParams.get('id');if(id)return {open:u.href,preview:'https://drive.google.com/uc?export=view&id='+encodeURIComponent(id),kind:'file'};if(u.pathname.includes('/drive/folders/'))return {open:u.href,preview:'',kind:'folder'};}if(h.endsWith('sharepoint.com')||h==='1drv.ms'||h==='onedrive.live.com')return {open:u.href,preview:'',kind:'cloud'};if(h==='dropbox.com'){u.searchParams.set('raw','1');u.searchParams.delete('dl');return {open:s,preview:u.href,kind:'file'};}return {open:u.href,preview:u.href,kind:'url'};}catch{return {open:s,preview:s,kind:'url'}}};
const imageUrl=s=>cloudLink(s).preview||cloudLink(s).open
const readFile=file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsArrayBuffer(file)});
const optimizeImage=async file=>{if(!file?.type.startsWith('image/'))throw Error('Selecciona una imagen válida.');if(file.size>12*1024*1024)throw Error('La imagen supera el límite de 12 MB.');if(['image/gif','image/svg+xml'].includes(file.type))return file;return await new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const max=1800,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(blob=>{URL.revokeObjectURL(url);blob?resolve(new File([blob],file.name.replace(/\.[^.]+$/,'.webp'),{type:'image/webp'})):reject(Error('No se pudo optimizar la imagen.'))},'image/webp',.86)};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('No se pudo leer la imagen.'))};img.src=url})};
const upload=async(file,folder)=>{const clean=file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]+/g,'-').replace(/^-+|-+$/g,'');const path=`${folder}/${Date.now()}-${crypto.randomUUID()}-${clean||'file'}`;const {error}=await sb.storage.from(BUCKET).upload(path,file,{upsert:false,contentType:file.type||'application/octet-stream'});if(error)throw error;return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl};
const STATIC=window.PORTFOLIO_DATA||{projects:[],socialBrands:[],certifications:[],videos:[],images:[]};
const TYPES=[
 {key:'web',label:'Sitios web',short:'Web',note:'Sitios publicados. Abre cualquier tarjeta para navegar el sitio en vivo sin salir del portafolio.'},
 {key:'app',label:'Aplicaciones',short:'Aplicaciones',note:'Plataformas y herramientas a medida.'},
 {key:'social',label:'Gestión de redes sociales',short:'Redes',note:'Marcas para las que creo contenido y gestiono su presencia digital.'},
 {key:'marketing',label:'Marketing digital',short:'Marketing',note:'Campañas y estrategias de comunicación.'},
 {key:'design',label:'Diseño e identidad',short:'Diseño',note:'Identidades visuales y piezas gráficas.'}
];
const PLATFORM={facebook:{name:'Facebook',icon:'f'},instagram:{name:'Instagram',icon:'◎'},youtube:{name:'YouTube',icon:'▶'},linkedin:{name:'LinkedIn',icon:'in'},tiktok:{name:'TikTok',icon:'♪'}};
const normUrl=s=>{try{const u=new URL(s,location.href);return (u.hostname.replace(/^www\./,'')+u.pathname.replace(/\/+$/,'')).toLowerCase()}catch{return String(s||'').toLowerCase()}};
const hostOf=s=>{try{return new URL(s).hostname.replace(/^www\./,'')}catch{return ''}};
const platformOf=(p,url)=>{if(p&&PLATFORM[p])return p;const h=hostOf(url);return h.includes('instagram')?'instagram':h.includes('facebook')?'facebook':h.includes('youtu')?'youtube':h.includes('linkedin')?'linkedin':h.includes('tiktok')?'tiktok':''};
const shotUrl=url=>'https://s0.wp.com/mshots/v1/'+encodeURIComponent(url)+'?w=1280&h=800';
// Contenido desde Supabase (solo lo publicado; el panel de administración usa "db").
let db={projects:[],videos:[],images:[],social:[],certifications:[]};
function mergeContent(){
 const seen=new Set();const keep=(key)=>{if(!key)return true;if(seen.has(key))return false;seen.add(key);return true};
 const projects=[];
 STATIC.projects.forEach(p=>{if(keep(p.url?normUrl(p.url):'t:'+p.title.toLowerCase()))projects.push({...p,_static:true})});
 db.projects.forEach(p=>{const url=p.project_url||p.url||'';if(keep(url?normUrl(url):'t:'+String(p.title||'').toLowerCase()))projects.push({...p,url,image:p.cover_image||p.image||''})});
 // Perfiles sociales: los de marcas conocidas se agrupan; el resto forma su propia marca.
 const brands=STATIC.socialBrands.map(b=>({...b,profiles:b.profiles.map(x=>({...x}))}));
 const known=new Set(brands.flatMap(b=>b.profiles.map(x=>normUrl(x.url))));
 db.social.forEach(s=>{const url=s.profile_url||'';if(!url||known.has(normUrl(url)))return;known.add(normUrl(url));const name=String(s.title||'').split('·')[0].trim()||PLATFORM[platformOf(s.platform,url)]?.name||'Perfil';let b=brands.find(x=>x.brand.toLowerCase()===name.toLowerCase());if(!b){b={brand:name,description:s.description||'',profiles:[],image:s.image_url||''};brands.push(b)}const pf=platformOf(s.platform,url);if(b.profiles.some(x=>x.platform===pf))return;b.profiles.push({platform:pf,url})});
 brands.forEach(b=>projects.push({title:b.brand,category:'social',description:b.description||'Presencia digital y contenido en redes sociales.',profiles:b.profiles,image:b.image||'',own:!!b.own}));
 const certifications=[];
 STATIC.certifications.forEach(c=>{if(keep('c:'+c.title.toLowerCase()))certifications.push({...c})});
 db.certifications.forEach(c=>{if(!keep('c:'+String(c.title||'').toLowerCase()))return;const file=c.file_url||'',isPdf=c.mime_type==='application/pdf'||/\.pdf(?:$|[?#])/i.test(file);certifications.push({title:c.title,issuer:c.issuer,issued_at:c.issued_at,description:c.description,image:isPdf?'':file,thumb:isPdf?'':file,pdf:isPdf?file:''})});
 const images=[...STATIC.images];db.images.forEach(i=>{if(!images.some(x=>normUrl(x.url)===normUrl(i.url)))images.push(i)});
 const videos=[...STATIC.videos];db.videos.forEach(v=>{const url=v.video_url||v.url||'';if(url&&!videos.some(x=>normUrl(x.url)===normUrl(url)))videos.push({...v,url})});
 data={projects,videos,images,social:brands,certifications};
}
async function fetchTables(publishedOnly){const q=t=>{let r=sb.from(t).select('*');if(publishedOnly)r=r.eq('published',true);return r.order('display_order')};const names=['projects','videos','images','social_profiles','certifications'];const res=await Promise.all(names.map(q));const out={};res.forEach((r,i)=>{if(r.error)throw r.error;out[['projects','videos','images','social','certifications'][i]]=r.data||[]});return out}
async function loadData(){db=await fetchTables(true);mergeContent();render()}
async function loadAdminData(){db=await fetchTables(false);mergeContent();render();drawAdmin()}
const applyProfile=src=>{$$('.profile-photo').forEach(img=>{img.src=src||'assets/mi-foto.jpg';img.style.display=src?'block':'';const ph=img.previousElementSibling;if(ph)ph.style.display=src?'none':''})};
async function loadProfile(){const {data:row,error}=await sb.from('profile').select('photo_url').eq('id',profileId).maybeSingle();if(error)throw error;applyProfile(row?.photo_url||'assets/mi-foto.jpg')}
// Captura de pantalla del sitio (servicio público mShots). La primera vez puede tardar
// unos segundos en generarse; se reintenta y, si falla, se muestra un diseño tipográfico.
function attachShot(img,url,fallback){let tries=0;const load=()=>{img.src=shotUrl(url)+(tries?'&r='+tries:'')};img.onload=()=>{if(img.naturalWidth&&img.naturalWidth<1000&&tries<5){tries++;img.closest('.browser-shot')?.classList.add('is-loading');setTimeout(load,2500*tries);return}img.closest('.browser-shot')?.classList.remove('is-loading');img.classList.add('ready')};img.onerror=()=>{img.closest('.browser-shot')?.classList.remove('is-loading');img.replaceWith(fallback())};load()}
function placeholder(label,title){const d=document.createElement('div');d.className='project-placeholder';d.innerHTML=`<span>${esc(label)}</span><strong>${esc(title)}</strong>`;return d}
function projectThumb(p){
 const wrap=document.createElement('div');
 if(p.category==='social'){
  wrap.className='social-brand-thumb';
  if(p.image){wrap.innerHTML=`<img loading="lazy" src="${esc(imageUrl(p.image))}" alt="">`}
  wrap.insertAdjacentHTML('beforeend',`<div class="social-brand-icons">${p.profiles.map(x=>`<span class="pf-${esc(x.platform)}">${esc(PLATFORM[x.platform]?.icon||'↗')}</span>`).join('')}</div><strong>${esc(p.title)}</strong>`);
  return wrap
 }
 if(p.url&&!p.image){
  wrap.className='browser-shot is-loading';
  wrap.innerHTML=`<div class="browser-bar"><i></i><i></i><i></i><span>${esc(hostOf(p.url))}</span></div><div class="browser-view"><img loading="lazy" alt="Vista previa de ${esc(p.title)}"><div class="shot-loader">Generando vista previa…</div></div><span class="preview-chip">Vista previa ↗</span>`;
  attachShot(wrap.querySelector('img'),p.url,()=>placeholder(hostOf(p.url),p.title));
  return wrap
 }
 if(p.image){wrap.className='project-cover';const img=document.createElement('img');img.className='project-image';img.loading='lazy';img.alt=p.title;img.src=imageUrl(p.image);img.onerror=()=>img.replaceWith(placeholder(p.category||'Proyecto',p.title));wrap.append(img);if(p.url)wrap.insertAdjacentHTML('beforeend','<span class="preview-chip">Vista previa ↗</span>');return wrap}
 wrap.append(placeholder(TYPES.find(t=>t.key===p.category)?.label||'Proyecto',p.title));return wrap
}
function projectCard(p){
 const el=document.createElement('article');el.className='project-card type-'+(p.category||'other');el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label','Ver '+p.title);
 el.append(projectThumb(p));
 const type=TYPES.find(t=>t.key===p.category);
 const tags=(p.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('');
 const action=p.category==='social'?`${p.profiles.length} perfil${p.profiles.length>1?'es':''} ↗`:p.url?(p.embed===false?'Ver pantallas y abrir app ↗':p.category==='app'?'Abrir app en vivo ↗':'Ver sitio en vivo ↗'):'Ver detalles ↗';
 const info=document.createElement('div');info.className='project-info';
 info.innerHTML=`<small>${esc(type?.label||p.category||'Proyecto')}${p.status?` · <em class="status">${esc(p.status)}</em>`:''}</small><h3>${esc(p.title)}</h3><p>${esc(p.description||'')}</p>${tags?`<div class="tag-row">${tags}</div>`:''}<span class="project-link">${action}</span>`;
 el.append(info);
 const open=()=>openProject(p);el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};
 return el
}
function projectTypesPresent(){return TYPES.filter(t=>data.projects.some(p=>p.category===t.key))}
function renderFilters(){
 const root=$('#filters');const types=projectTypesPresent();
 if(filter!=='all'&&!types.some(t=>t.key===filter))filter='all';
 root.innerHTML=`<button data-filter="all" class="${filter==='all'?'active':''}">Todo el trabajo <b>${data.projects.length}</b></button>`+types.map(t=>`<button data-filter="${t.key}" class="${filter===t.key?'active':''}">${esc(t.short)} <b>${data.projects.filter(p=>p.category===t.key).length}</b></button>`).join('');
 root.hidden=types.length<2;
 $$('#filters [data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderProjects()});
}
function renderProjects(){
 renderFilters();
 const root=$('#projectGrid');root.innerHTML='';root.className='project-groups';
 const groups=projectTypesPresent().filter(t=>filter==='all'||t.key===filter);
 groups.forEach(t=>{
  const items=data.projects.filter(p=>p.category===t.key);
  const g=document.createElement('section');g.className='project-group';g.id='tipo-'+t.key;
  g.innerHTML=`<header class="group-head"><h3>${esc(t.label)} <span>${String(items.length).padStart(2,'0')}</span></h3><p>${esc(t.note)}</p></header>`;
  const grid=document.createElement('div');grid.className='project-grid';items.forEach(p=>grid.append(projectCard(p)));g.append(grid);root.append(g)
 });
}
function resetModal(){const frame=$('#projectFrame');const box=$('#projectModal .modal-box');if(frame.parentNode!==box)box.append(frame);frame.src='about:blank';frame.style.display='none';$('#previewStage')?.remove();$('#socialProfilePreview')?.remove();$('#certPreview')?.remove();$('#projectModal .modal-box').classList.remove('cert-mode');$('#modalExternal').hidden=false}
function openProject(p){
 resetModal();
 $('#modalTitle').textContent=p.title;$('#modalDesc').textContent=p.description||'';
 const ext=$('#modalExternal'),frame=$('#projectFrame');
 if(p.category==='social'){
  ext.hidden=true;
  const box=document.createElement('section');box.id='socialProfilePreview';box.className='social-links-panel';
  box.innerHTML=p.profiles.map(x=>{const pl=PLATFORM[x.platform]||{name:hostOf(x.url),icon:'↗'};return `<a class="social-link-row pf-${esc(x.platform)}" href="${esc(safe(x.url))}" target="_blank" rel="noopener noreferrer"><span class="social-preview-icon">${esc(pl.icon)}</span><span><b>${esc(pl.name)}</b><small>${esc(x.url.replace(/^https?:\/\/(www\.)?/,''))}</small></span><em>Abrir ↗</em></a>`}).join('')+'<small class="social-embed-note">Las redes sociales no permiten mostrarse dentro de otros sitios, por eso cada perfil se abre en una pestaña nueva.</small>';
  frame.parentNode.insertBefore(box,frame)
 }else if(p.url&&p.embed!==false){
  ext.href=safe(p.url);ext.textContent=p.category==='app'?'Abrir app ↗':'Abrir sitio ↗';
  const stage=document.createElement('div');stage.id='previewStage';stage.className='preview-stage';
  stage.innerHTML=`<div class="device-switch" role="group" aria-label="Tamaño de vista previa"><button data-w="100%" class="active">Escritorio</button><button data-w="820px">Tableta</button><button data-w="390px">Móvil</button></div><div class="preview-viewport"><div class="preview-fallback"><img alt="" src="${esc(shotUrl(p.url))}"><p>Si el sitio no carga aquí, usa “Abrir sitio”.</p></div></div>`;
  frame.parentNode.insertBefore(stage,frame);stage.querySelector('.preview-viewport').append(frame);
  frame.style.display='block';frame.src=safe(p.url);frame.style.width='100%';
  stage.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{stage.querySelectorAll('[data-w]').forEach(x=>x.classList.toggle('active',x===b));frame.style.width=b.dataset.w});
 }else{
  if(p.url){ext.href=safe(p.url);ext.textContent=p.category==='app'?'Abrir app ↗':'Abrir sitio ↗'}
  if(p.gallery?.length){const g=document.createElement('div');g.id='certPreview';g.className='project-gallery';g.innerHTML=p.gallery.map((src,i)=>`<a href="${esc(src)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(src)}" alt="${esc(p.title)} · pantalla ${i+1}"></a>`).join('');frame.parentNode.insertBefore(g,frame)}
  else if(p.image){const c=document.createElement('figure');c.id='certPreview';c.className='cert-preview';c.innerHTML=`<img src="${esc(imageUrl(p.image))}" alt="${esc(p.title)}">`;frame.parentNode.insertBefore(c,frame)}
  if(!p.url){ext.href=wa+'?text='+encodeURIComponent('Hola, quisiera conocer más sobre '+p.title+'.');ext.textContent='Consultar por WhatsApp ↗'}
 }
 $('#projectModal').classList.add('open')
}
function videoEmbed(url){try{const u=new URL(url,location.href),host=u.hostname.replace(/^www\./,'');if(host==='youtu.be')return 'https://www.youtube-nocookie.com/embed/'+u.pathname.slice(1);if(host==='youtube.com'||host==='m.youtube.com'){const id=u.searchParams.get('v')||u.pathname.match(/\/(?:embed|shorts)\/([^/]+)/)?.[1];if(id)return 'https://www.youtube-nocookie.com/embed/'+id}if(host==='vimeo.com'||host==='player.vimeo.com'){const id=u.pathname.match(/\d+/)?.[0];if(id)return 'https://player.vimeo.com/video/'+id}}catch{}return ''}
function renderVideos(){const root=$('#videoGrid');root.innerHTML='';data.videos.forEach(v=>{const el=document.createElement('article');el.className='video-card';const embed=videoEmbed(v.url);el.innerHTML=`${embed?`<iframe loading="lazy" src="${esc(embed)}" title="${esc(v.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`:`<video controls preload="metadata" playsinline src="${esc(safe(v.url))}"></video>`}<div class="video-info"><h3>${esc(v.title)}</h3><p>${esc(v.description||'')}</p></div>`;root.append(el)})}
function renderImages(){const root=$('#imageGrid');root.innerHTML='';root.dataset.count=Math.min(data.images.length,4);data.images.forEach(i=>{const el=document.createElement('article');el.className='gallery-item';el.tabIndex=0;el.innerHTML=`<img loading="lazy" src="${esc(imageUrl(i.url))}" alt="${esc(i.title)}"><div class="gallery-caption">${esc(i.title)}</div>`;const open=()=>openImage(i.title,i.description||'',imageUrl(i.url));el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'){open()}};root.append(el)})}
function openImage(title,desc,src,pdf){resetModal();$('#modalTitle').textContent=title;$('#modalDesc').textContent=desc||'';const c=document.createElement('figure');c.id='certPreview';c.className='cert-preview';c.innerHTML=`<img src="${esc(src)}" alt="${esc(title)}">`;$('#projectFrame').parentNode.insertBefore(c,$('#projectFrame'));$('#projectModal .modal-box').classList.add('cert-mode');const ext=$('#modalExternal');ext.href=safe(pdf||src);ext.textContent=pdf?'Ver PDF original ↗':'Abrir en tamaño completo ↗';$('#projectModal').classList.add('open')}
function renderSocial(){const root=$('#socialGrid');root.innerHTML='';const own=data.social.filter(b=>b.own);own.flatMap(b=>b.profiles.map(x=>({...x,brand:b.brand}))).forEach(s=>{const pl=PLATFORM[s.platform]||{name:hostOf(s.url),icon:'↗'};const el=document.createElement('a');el.className='social-card pf-'+s.platform;el.href=safe(s.url);el.target='_blank';el.rel='noopener noreferrer';el.innerHTML=`<span class="social-big-icon">${esc(pl.icon)}</span><span class="social-platform">${esc(pl.name.toUpperCase())}</span><h3>${esc(s.brand)}</h3><p>${esc(s.url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''))}</p><span class="project-link">Seguir ↗</span>`;root.append(el)})}
function renderCertifications(){const root=$('#certificationGrid');root.innerHTML='';data.certifications.forEach(c=>{const el=document.createElement('article');el.className='certification-card';el.tabIndex=0;el.setAttribute('role','button');const thumb=c.thumb||c.image;el.innerHTML=`<div class="certification-thumb">${thumb?`<img loading="lazy" src="${esc(imageUrl(thumb))}" alt="${esc(c.title)}">`:'<span class="pdf-mark">PDF</span>'}${c.area?`<span class="cert-area">${esc(c.area)}</span>`:''}</div><div class="certification-info"><small>${esc(c.issuer||'')}</small><h3>${esc(c.title)}</h3>${c.issued_at?`<p class="cert-date">${esc(c.issued_at)}</p>`:''}<span class="project-link">Ver certificado ↗</span></div>`;const open=()=>{if(c.image)openImage(c.title,[c.issuer,c.issued_at].filter(Boolean).join(' · ')+(c.description?'. '+c.description:''),imageUrl(c.image),c.pdf);else if(c.pdf){resetModal();$('#modalTitle').textContent=c.title;$('#modalDesc').textContent=c.issuer||'';$('#modalExternal').href=safe(c.pdf);$('#modalExternal').textContent='Abrir PDF ↗';const f=$('#projectFrame');f.style.display='block';f.src=safe(c.pdf);$('#projectModal').classList.add('open')}};el.onclick=open;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}};root.append(el)})}
// Oculta secciones sin contenido (y su enlace en el menú) y renumera las visibles.
function updateSections(){
 const counts={proyectos:data.projects.length,videos:data.videos.length,galeria:data.images.length,certificaciones:data.certifications.length,redes:$('#socialGrid').children.length};
 Object.entries(counts).forEach(([id,n])=>{const s=document.getElementById(id);if(s)s.hidden=!n;$$(`a[href="#${id}"]`).forEach(a=>{if(a.closest('nav'))a.hidden=!n})});
 let i=0;$$('main section.section-shell').forEach(s=>{if(s.hidden)return;const l=s.querySelector('.section-label');if(!l)return;i++;l.dataset.base??=l.textContent.replace(/^\s*\d+\s*\/\s*/,'');l.textContent=String(i).padStart(2,'0')+' / '+l.dataset.base});
 const m=$('#heroMetrics');if(m){const webs=data.projects.filter(p=>p.category==='web').length,brands=data.projects.filter(p=>p.category==='social').length,certs=data.certifications.length;m.innerHTML=[[webs,'Sitios web<br>publicados','#tipo-web'],[brands,'Marcas en<br>redes sociales','#tipo-social'],[certs,'Certificaciones<br>y cursos','#certificaciones']].filter(x=>x[0]).map(([n,t,h])=>`<a href="${h}"><b>${String(n).padStart(2,'0')}</b><span>${t}</span></a>`).join('')}
}
function render(){renderProjects();renderVideos();renderImages();renderSocial();renderCertifications();updateSections()}
function videoType(url){try{const h=new URL(url).hostname.replace(/^www\./,'');return ['youtube.com','youtu.be','vimeo.com','player.vimeo.com'].includes(h)?'embed':'file'}catch{return 'file'}}
function tableName(){return tab==='social'?'social_profiles':tab==='certifications'?'certifications':tab}
function fromRow(item){return item}
async function deleteItem(id){const table=tableName();const {error}=await sb.from(table).delete().eq('id',id);if(error)throw error;await loadAdminData();notify('Contenido eliminado','El cambio ya está guardado en Supabase.')}
async function editItem(item){const fields=[{name:'title',label:'Título',value:item.title,required:true},{name:'url',label:tab==='projects'?'URL del proyecto':tab==='videos'?'URL del video':'URL de la imagen',value:item.url||item.profile_url||'',type:'url'},{name:'description',label:'Descripción',value:item.description||'',type:'textarea'}];if(tab==='social'){fields.push({name:'platform',label:'Plataforma',value:item.platform||'instagram'});fields.push({name:'image',label:'Imagen de vista previa (URL opcional)',value:item.image_url||'',type:'url'});}if(tab==='certifications')fields.push({name:'issuer',label:'Emisor',value:item.issuer||''});if(tab==='projects')fields.push({name:'category',label:'Categoría (web, app, marketing o design)',value:item.category||'web'});showDialog({title:'Editar contenido',message:'Los cambios se guardarán en Supabase.',confirmText:'Guardar cambios',fields,onConfirm:async values=>{try{const payload={title:values.title.trim(),updated_at:new Date().toISOString()};if(tab==='projects')Object.assign(payload,{project_url:values.url.trim()||null,description:values.description.trim(),category:values.category.trim()||'web'});if(tab==='videos')Object.assign(payload,{video_url:values.url.trim(),description:values.description.trim()});if(tab==='images')Object.assign(payload,{url:values.url.trim()});if(tab==='social')Object.assign(payload,{profile_url:values.url.trim(),platform:values.platform,title:values.title.trim(),description:values.description.trim(),image_url:values.image.trim()||null});if(tab==='certifications')Object.assign(payload,{issuer:values.issuer.trim(),description:values.description.trim()});const {error}=await sb.from(tableName()).update(payload).eq('id',item.id);if(error)throw error;await loadAdminData();notify('Cambios guardados','El contenido se actualizó correctamente.')}catch(e){notify('No se pudieron guardar los cambios',e.message)}}})}
function drawAdmin(){const root=$('#adminItems');root.innerHTML='';(db[tab]||[]).forEach(item=>{const el=document.createElement('div');el.className='admin-item';el.innerHTML=`<div class="admin-item-meta"><b>${esc(item.title)}</b><span>${esc(item.url||item.video_url||item.project_url||item.profile_url||item.file_url||item.cover_image||'')}</span></div><div class="admin-item-actions"><button data-edit="${esc(item.id)}">Editar</button><button class="delete" data-delete="${esc(item.id)}">Eliminar</button></div>`;root.append(el)});$$('[data-delete]',root).forEach(b=>b.onclick=()=>{const item=db[tab].find(x=>x.id===b.dataset.delete);showDialog({title:'¿Eliminar contenido?',message:`Se eliminará “${item?.title||'este elemento'}” de la base de datos.`,confirmText:'Sí, eliminar',danger:true,onConfirm:async()=>{try{await deleteItem(b.dataset.delete)}catch(e){notify('No se pudo eliminar',e.message)}}})});$$('[data-edit]',root).forEach(b=>b.onclick=()=>{const item=db[tab].find(x=>x.id===b.dataset.edit);if(item)editItem(item)})}
async function login(){const email=$('#adminUser').value.trim(),password=$('#adminPass').value;const {error}=await sb.auth.signInWithPassword({email,password});if(error)throw error;logged=true;$('#adminLogin').hidden=true;$('#adminDashboard').hidden=false;await loadAdminData();await loadProfile()}
async function logout(){await sb.auth.signOut();logged=false;$('#adminLogin').hidden=false;$('#adminDashboard').hidden=true;$('#adminPass').value=''}
$('#loginBtn').onclick=async()=>{try{await login()}catch(e){$('#loginError').textContent='No se pudo iniciar sesión. Verifica el correo, la contraseña y la configuración de Auth.';console.error(e)}};
$('#logout').onclick=()=>logout().catch(e=>notify('Error al cerrar sesión',e.message));
$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;$$('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));drawAdmin()});
$('#adminForm').onsubmit=async e=>{e.preventDefault();if(!logged)return;const form=e.target,f=new FormData(form),imageFile=$('#contentImageFile').files[0],videoFile=form.elements.videoFile?.files[0];try{const title=String(f.get('title')||'').trim(),description=String(f.get('description')||'').trim(),url=String(f.get('url')||'').trim();if(!title)throw Error('Escribe un título.');let payload={title,published:true,display_order:0};if(tab==='social'){payload={...payload,platform:String(f.get('platform')||'instagram'),profile_url:url,description,image_url:imageFile?await upload(await optimizeImage(imageFile),'social'):String(f.get('image')||'').trim()||null};if(!url)throw Error('Añade el enlace del perfil social.')}else if(tab==='certifications'){const certFile=$('#certFile').files[0];if(!certFile)throw Error('Selecciona un PDF o una imagen de certificación.');if(!certFile.type.startsWith('image/')&&certFile.type!=='application/pdf')throw Error('El archivo debe ser PDF o imagen.');if(certFile.size>20*1024*1024)throw Error('El archivo supera el límite de 20 MB.');payload={...payload,file_url:await upload(certFile,'certifications'),mime_type:certFile.type,issuer:String(f.get('issuer')||'').trim(),issued_at:String(f.get('issued_at')||'').trim()||null,description};}else if(tab==='projects'){payload.description=description;payload.category=f.get('category')||'web';payload.project_url=url||null;payload.cover_image=imageFile?await upload(await optimizeImage(imageFile),'projects'):(String(f.get('image')||'').trim()||null);if(!payload.cover_image)throw Error('Añade una URL o sube una imagen de portada.')}else if(tab==='images'){payload.url=imageFile?await upload(await optimizeImage(imageFile),'gallery'):url;if(!payload.url)throw Error('Añade una URL o sube una imagen.')}else{if(videoFile){if(videoFile.size>50*1024*1024)throw Error('El video supera el límite de 50 MB. Usa YouTube, Vimeo o un enlace HTTPS.');payload.video_url=await upload(videoFile,'videos')}else payload.video_url=url;if(!payload.video_url)throw Error('Añade un enlace de video o selecciona un archivo.');payload.description=description}
const {error}=await sb.from(tableName()).insert(payload);if(error)throw error;await loadAdminData();form.reset();$('#contentImagePreview').innerHTML='';notify('Contenido publicado','El registro ya está guardado en Supabase y disponible en el portafolio.')}catch(err){notify('No se pudo añadir el contenido',err.message||'Revisa los datos e inténtalo nuevamente.')}};
const profileFile=$('#profileFile'),profileDrop=$('#profileDrop'),profilePreview=$('#profilePreview');
const setProfileFile=async file=>{try{if(!logged)throw Error('Inicia sesión para cambiar la fotografía.');const url=await upload(await optimizeImage(file),'profile');const {error}=await sb.from('profile').upsert({id:profileId,name:'Leo Contreras',photo_url:url,updated_at:new Date().toISOString()},{onConflict:'id'});if(error)throw error;applyProfile(url);profilePreview.innerHTML=`<img src="${esc(url)}" alt="Vista previa"><span>Fotografía actualizada</span>`;notify('Fotografía actualizada','La nueva foto ya está guardada en Supabase.')}catch(err){notify('No se pudo cargar la fotografía',err.message)}};
profileFile?.addEventListener('change',e=>{if(e.target.files[0])setProfileFile(e.target.files[0])});['dragenter','dragover'].forEach(evt=>profileDrop?.addEventListener(evt,e=>{e.preventDefault();profileDrop.classList.add('drag-active')}));['dragleave','drop'].forEach(evt=>profileDrop?.addEventListener(evt,e=>{e.preventDefault();profileDrop.classList.remove('drag-active')}));profileDrop?.addEventListener('drop',e=>{const file=[...(e.dataTransfer?.files||[])].find(f=>f.type.startsWith('image/'));if(file)setProfileFile(file);else notify('Archivo no compatible','Suelta un archivo de imagen.')});
$('#removeProfile')?.addEventListener('click',()=>showDialog({title:'¿Restaurar fotografía inicial?',message:'Se volverá a mostrar la imagen assets/mi-foto.jpg.',confirmText:'Restaurar',onConfirm:async()=>{try{const {error}=await sb.from('profile').upsert({id:profileId,name:'Leo Contreras',photo_url:null,updated_at:new Date().toISOString()},{onConflict:'id'});if(error)throw error;applyProfile('');profilePreview.innerHTML='';notify('Fotografía restaurada','Se muestra la fotografía inicial del proyecto.')}catch(e){notify('No se pudo actualizar el perfil',e.message)}}}));
$('#contentImageFile')?.addEventListener('change',e=>{const file=e.target.files[0];if(file)$('#contentImagePreview').innerHTML=`<span>${esc(file.name)} · ${(file.size/1024/1024).toFixed(1)} MB</span>`});
$('#exportData').onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lagos-media-portfolio.json';a.click();URL.revokeObjectURL(a.href)};
$('#themeToggle').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('lagosPortfolioTheme',document.body.classList.contains('light')?'light':'dark')};if(localStorage.getItem('lagosPortfolioTheme')==='light')document.body.classList.add('light');
const menu=$('#menuToggle'),nav=$('#nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'};$$('nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'});$('#year').textContent=new Date().getFullYear();$('#adminOpen').onclick=()=>$('#adminModal').classList.add('open');$$('[data-close]').forEach(b=>b.onclick=()=>{const which=b.dataset.close;$('#'+(which==='project'?'projectModal':'adminModal')).classList.remove('open');if(which==='project')resetModal()});
mergeContent();render();
(async()=>{if(!sb){console.warn('Supabase no está disponible; se muestra el contenido base.');return}try{await loadData()}catch(e){console.warn('No se pudo cargar contenido desde Supabase; se muestra el contenido base.',e)}try{await loadProfile()}catch(e){console.warn('Foto de perfil:',e)}try{const {data:{session}}=await sb.auth.getSession();if(session){logged=true;$('#adminLogin').hidden=true;$('#adminDashboard').hidden=false;await loadAdminData()}}catch(e){console.warn('Sesión de administración:',e)}})();
window.addEventListener('storage',e=>{if(e.key==='lagosPortfolioTheme'&&e.newValue)document.body.classList.toggle('light',e.newValue==='light')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#projectModal').classList.contains('open'))resetModal();document.querySelectorAll('.modal.open').forEach(m=>m.classList.remove('open'))}});
})();
