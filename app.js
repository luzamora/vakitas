const IMG="img/11428948.png";
const S=[
 {c:"tA",n:"A · Liquid Glass",d:"Cápsulas de cristal con brillo en los bordes, luz interior y movimiento elástico."}
];
const P={home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',lib:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',sim:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',vid:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 8 9 6 9-6"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
const I=(n,z=20)=>`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const fld=(ic,inner,msg)=>`<span class="field"><span>${I(ic)}</span>${inner}</span>${msg===undefined?"":`<span class="msg${msg?" show":""}" role="alert">${msg}</span>`}`;

const NOTIS=[
 {id:1,t:"Nuevo informe disponible",d:"Resultados evaluados: Caso 2 · Cabeza flexionada (88/100)",go:"perfil",unread:true},
 {id:2,t:"Nuevo documento en Biblioteca",d:"Guía de maniobras obstétricas (PDF · 2,4 MB)",go:"bib",unread:true},
 {id:3,t:"Nuevo caso en Simulador 3D",d:"Caso 6 · Torsión uterina (Nivel Avanzado)",go:"sim",unread:true}
];

const NEW=()=>`
<div class="card"><h3>Botones de espera</h3><p>Se usan mientras algo carga. Mantienen el foco y avisan con <code>aria-busy</code>. Púlsalos para verlos.</p>
<div class="row"><figure style="justify-items:start"><button class="btn p wt" data-wait="spin"><span class="lb">Iniciar simulador</span></button><figcaption>Spinner</figcaption></figure>
<figure style="justify-items:start"><button class="btn wt" data-wait="dots"><span class="lb">Enviar resultados</span></button><figcaption>Puntos</figcaption></figure>
<figure style="justify-items:start"><button class="btn wt" data-wait="bar"><span class="lb">Descargar caso</span><i class="bar"></i></button><figcaption>Progreso</figcaption></figure></div></div>

<div class="card top"><h3>Icono de usuario y sesión</h3><div class="row" style="gap:18px 28px;align-items:flex-start">
<figure><button class="btn ic ava" aria-label="Iniciar sesión" data-to-login>${I("user",22)}</button><figcaption>Sin sesión (Invitado)</figcaption></figure>
<figure><div class="avw"><button class="btn ic ava in" aria-haspopup="true" aria-expanded="false" aria-label="Menú de usuario">AB<i class="dot"></i></button><div class="menu" role="menu"><button role="menuitem" style="--n:1" data-go="perfil">Mi perfil</button><button role="menuitem" style="--n:2" data-go="admin">Panel docente</button><button role="menuitem" style="--n:3" data-m="rec">Ajustes</button><button role="menuitem" style="--n:4;color:#6e020b" data-m="out">Cerrar sesión</button></div></div><figcaption>Con sesión y aviso</figcaption></figure>
<figure><div class="row" style="flex-wrap:nowrap;gap:8px"><button class="btn ic ava s in" aria-label="Usuario S">AB</button><button class="btn ic ava in" aria-label="Usuario M">AB</button><button class="btn ic ava l in" aria-label="Usuario L">AB</button></div><figcaption>S · M · L</figcaption></figure></div>
<div class="row" style="justify-content:space-between;padding-top:8px;border-top:1px solid rgba(95,15,64,.12)">
  <span style="font-size:13px" id="home-sess-txt">Sesión activa: <b>Ana Belén Ruiz (4A)</b></span>
  <div class="row" style="gap:8px" data-auth="user"><button class="btn s" data-go="perfil">Ver perfil</button><button class="btn d s" data-m="out">Cerrar sesión</button></div>
  <div class="row" style="gap:8px" data-auth="guest">
    <button class="btn p s" data-quick-login="student">Entrar como Alumna (AB)</button>
    <button class="btn s" data-quick-login="admin">Entrar como Admin (AD)</button>
  </div>
</div></div>

<div class="card wide" id="noti-box" data-auth="user"><h3>Avisos y notificaciones (<span id="noti-cnt">3</span> pendientes)</h3><p>Notificaciones recientes del docente y actividad del sistema. Puedes marcarlos como leídos o volver a ponerlos como no leídos.</p>
<div class="noti-list" id="noti-list">${NOTIS.map(n=>`<div class="noti-item" data-nid="${n.id}"><div class="row" style="flex-wrap:nowrap;gap:12px"><i class="nt-dot"></i><div class="nt-txt"><b>${n.t}</b><span>${n.d}</span></div></div><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="btn s" data-go="${n.go}">Ir</button><button class="btn gh s" data-read="${n.id}">Leído</button></div></div>`).join("")}</div>
<div class="row" style="justify-content:flex-end"><button class="btn gh s" id="noti-all">Marcar todos como leídos</button></div></div>

<div class="card wide" id="login-card"><h3>Formulario de ingreso</h3>
<div class="row" data-auth="guest" style="padding:12px 16px;border-radius:20px;background:rgba(255,255,255,.35);justify-content:space-between">
  <span style="font-size:13px"><b>Acceso rápido de prueba (1 clic):</b></span>
  <div class="row" style="gap:8px">
    <button class="btn p s" type="button" data-quick-login="student">Entrar como Alumna</button>
    <button class="btn s" type="button" data-quick-login="admin">Entrar como Administrador</button>
  </div>
</div>
<div class="lg">
<form class="login" novalidate>
<div class="seg mode" role="group" aria-label="Tipo de acceso"><i class="ind"></i><button type="button" class="on">Estudiante</button><button type="button">Administrador</button></div>
<div><strong class="lt" style="font-size:18px">Acceso de estudiante</strong><p class="lh" style="margin:2px 0 0;font-size:14px">Entra con tu correo del centro.</p></div>
<label class="fl">Correo${fld("mail",'<input name="e" type="email" placeholder="nombre@centro.es" autocomplete="username">',"")}</label>
<label class="fl">Contraseña${fld("lock",'<input name="p" type="password" placeholder="Mínimo 6 caracteres" autocomplete="current-password"><button class="eye" type="button" aria-label="Mostrar contraseña" aria-pressed="false">'+I("eye")+"</button>","")}</label>
<div class="cl"><div><label class="fl">Código del centro${fld("lib",'<input name="c" placeholder="Ej. VET-2041" autocomplete="off">',"")}</label></div></div>
<div class="row" style="justify-content:space-between"><label class="ck"><input type="checkbox" checked><i></i>Mantener sesión</label><button class="btn gh s" type="button" data-m="rec">¿Olvidaste tu contraseña?</button></div>
<button class="btn p l" type="submit" style="width:100%"><span class="lb">Entrar</span></button></form>
<div class="login"><h3>Estados del campo</h3>
<div class="fl">Normal${fld("mail",'<input placeholder="nombre@centro.es" aria-label="Normal">')}</div>
<div class="fl">Foco<span class="field fc"><span>${I("mail")}</span><input value="nombre@" aria-label="Foco"></span></div>
<div class="fl">Error<span class="field err"><span>${I("mail")}</span><input value="nombre@" aria-label="Error"></span><span class="msg show">Introduce un correo válido.</span></div>
<div class="fl">Correcto<span class="field ok"><span>${I("mail")}</span><input value="ana@centro.es" aria-label="Correcto"></span></div>
<p style="font-size:13px;margin:0">También puedes rellenar el formulario manual como <b>Estudiante</b> o <b>Administrador</b> (con código de centro de 4+ caracteres, ej. <code>VET-2041</code>).</p></div></div></div>

<div class="card wide"><h3>Navegación móvil</h3><div class="phrow">
<div class="phone"><div class="screen"><div class="sbar"><span class="ptt">Inicio</span><button class="btn ic ava s in" type="button" aria-label="Perfil" data-go="perfil">AB</button></div>
<div class="pane on"><p style="font-weight:600;font-size:18px;margin:4px 0 12px">Retoma tu último caso</p><div class="mini"><b>Distocia · Caso 3</b><div class="pb"><i style="width:62%"></i></div><span style="font-size:12px">62 % completado</span><button class="btn p s" type="button" data-go="hud">Continuar</button></div><div class="ph ov sm" role="link" tabindex="0" data-go="sim"><div class="pimg"><img src="${IMG}" alt="${ALT}"></div><div class="cap"><span class="pill">Básica · 8 min</span><b style="font-size:14px">Caso 1 · Vaca en decúbito</b><span class="ct" style="font-size:12px">Presentación anterior.</span></div></div></div>
<div class="pane"><label class="field" style="min-height:44px;margin-bottom:12px"><span>${I("lib")}</span><input type="search" placeholder="Buscar caso" aria-label="Buscar caso"></label>${docRows(4)}</div>
<div class="pane"><div class="mini" style="text-align:center;justify-items:center;padding:26px 14px"><span style="width:76px;height:76px;display:grid;place-items:center;border-radius:50%;background:var(--cb);box-shadow:var(--sh)">${I("sim",34)}</span><b>Simulador anatómico 3D</b><span style="font-size:12px">Elige un caso y empieza la práctica</span><button class="btn p l" type="button" data-go="sim">Iniciar</button></div></div>
<div class="pane"><div class="mini" style="padding:0;overflow:hidden"><div class="vt" style="aspect-ratio:16/10"><img src="${IMG}" alt="${ALT}"><button class="btn ic" type="button" aria-label="Reproducir vídeo" style="position:absolute;left:50%;top:50%;margin:-23px 0 0 -23px">▶</button><span class="dur">6:40</span></div><div style="padding:12px 14px;display:grid;gap:2px"><b>Maniobras de tracción</b><span style="font-size:12px">Vídeo · 6:40</span></div></div></div>
<div class="seg tab" role="group" aria-label="Navegación principal"><i class="ind"></i><button class="on" data-t="Inicio" aria-current="page">${I("home",22)}Inicio</button><button data-t="Biblioteca">${I("lib",22)}Biblioteca</button><button data-t="Simulador">${I("sim",22)}Simulador</button><button data-t="Vídeo">${I("vid",22)}Vídeo<i class="bdg"></i></button></div></div></div>
<div><p>Barra inferior con los cuatro destinos de la web: <b>Inicio, Biblioteca, Simulador y Vídeo</b>. Pulsa los botones del móvil.</p><ul style="font-size:14px"><li>Es la misma lente de cristal del Segmented: se desliza con rebote hasta el destino activo.</li><li>Icono y etiqueta siempre visibles. El activo sube y crece un poco.</li><li>Cada destino mide 56 px de alto para un toque cómodo, y la barra flota por encima del margen de seguridad.</li><li>El punto Berry avisa de novedades y desaparece al visitar la sección.</li><li>Tarjetas actualizadas con el recorte integrado y la caja de cristal sobre la imagen.</li></ul></div></div></div>

<div class="card wide res"><h3>Pantalla de resultados</h3><div class="rg">
<div class="rg2"><svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="rgba(95,15,64,.12)" stroke-width="10"/><circle class="rf" data-r="86" cx="60" cy="60" r="50" fill="none" stroke="#0f4c5c" stroke-width="10" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" transform="rotate(-90 60 60)"/></svg><div class="sc"><b data-to="86">0</b><span>de 100</span></div></div>
<div><strong style="font-size:20px">¡Caso completado!</strong><span class="stars" aria-label="3 estrellas">${[0,1,2].map(k=>`<svg viewBox="0 0 24 24" style="--k:${k}">${P.star}</svg>`).join("")}</span>
<div class="mets"><div><span>Tiempo</span><b data-to="252" data-f="t">0:00</b></div><div><span>Precisión</span><b data-to="92" data-s="%">0%</b></div><div><span>Decisiones</span><b data-to="7" data-s=" / 8">0</b></div></div>
<ul class="fb"><li style="--k:0">Diagnóstico correcto del caso</li><li style="--k:1">Maniobra adecuada y en orden</li><li class="w" style="--k:2">Tracción excesiva en el paso 4</li></ul></div></div>
<div class="row"><button class="btn p" data-go="hud">Repetir caso</button><button class="btn" data-go="perfil">Ver detalle</button><button class="btn gh" data-go="bib">Volver a la biblioteca</button><button class="btn gh s" data-replay>↺ Ver animación</button></div></div>
`;

Object.assign(P,{dl:'<path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/>',grid:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'});
const ALT="Vaca blanca y negra tumbada sobre fondo blanco";
const FT={pdf:["PDF","#8c030e","#fff"],doc:["DOC","#0f4c5c","#fff"],ppt:["PPT","#dcb591","#3a0928"],img:["IMG","#5f0f40","#fff"]};
const fi=t=>{const[l,c,k]=FT[t];return `<svg class="fi" viewBox="0 0 48 60" aria-hidden="true"><path d="M6 3h24l12 12v39a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="rgba(255,255,255,.82)" stroke="rgba(95,15,64,.3)" stroke-width="1.5"/><path d="M30 3v9a3 3 0 0 0 3 3h9z" fill="rgba(95,15,64,.14)"/><rect x="8" y="34" width="32" height="16" rx="6" fill="${c}"/><text x="24" y="45.5" text-anchor="middle" font-size="10.5" font-weight="700" fill="${k}" style="font-family:inherit">${l}</text></svg>`};
const DOCS=[{t:"pdf",n:"Guía de maniobras obstétricas",m:"PDF · 2,4 MB · 18 pág.",nw:1},{t:"pdf",n:"Atlas anatómico bovino",m:"PDF · 12,8 MB · 64 pág."},{t:"doc",n:"Ficha de caso clínico",m:"Word · 340 KB · 4 pág."},{t:"ppt",n:"Presentación: tipos de distocia",m:"PowerPoint · 5,1 MB · 32 diap."},{t:"pdf",n:"Checklist de práctica",m:"PDF · 180 KB · 2 pág."},{t:"img",n:"Esquema de presentaciones fetales",m:"Imagen · 1,1 MB · PNG"}];
const docItem=(d,j)=>`<div class="doc" data-t="${d.t}" style="--j:${j}">${fi(d.t)}<div class="dm"><b>${d.n}${d.nw?'<i class="pill">Nuevo</i>':""}</b><span>${d.m}</span></div><div class="da"><button class="btn p s" type="button" data-toast="Abriendo documento…">Ver</button><button class="btn ic s dl" type="button" aria-label="Descargar">${I("dl",18)}</button><button class="btn ic s tg" type="button" aria-pressed="false" aria-label="Guardar en favoritos">${I("star",18)}</button></div></div>`;
const docRows=n=>`<div class="docs sm">${DOCS.slice(0,n).map(d=>`<div class="doc" role="link" tabindex="0" data-toast="Abriendo documento…">${fi(d.t)}<div class="dm"><b>${d.n}</b><span>${d.m}</span></div></div>`).join("")}</div>`;
const cap=(t,x)=>`<div class="cap"><span class="pill">${x}</span><b>${t}</b><span class="ct">Descripción breve del caso, máximo dos líneas de texto.</span></div>`;
const ph=(c,pos)=>`<figure class="mf"><div class="ph ${c}" role="link" tabindex="0" data-toast="Abriendo caso…"><div class="pimg"><img src="${IMG}" alt="${ALT}"></div>${cap("Caso 1 · Vaca en decúbito","Básico · 8 min")}</div><figcaption>${pos}</figcaption></figure>`;
const vid=(c,badge,w,t,m,pos,cp)=>`<figure class="mf"><div class="vd ${c}" style="--w:${w}%"><div class="vt"><img src="${IMG}" alt="${ALT}" style="object-position:${pos}">${badge}<span class="pill pv">Vista previa</span><button class="btn ic vplay" type="button" aria-label="Reproducir vídeo">▶</button><span class="dur">6:40</span><i class="vp"></i></div><div class="cap"><b>${t}</b><span class="ct">${m}</span></div></div><figcaption>${cp}</figcaption></figure>`;
const MEDIA=()=>`
<div class="card wide"><h3>Foto con texto</h3><div class="split-media">${ph("ov","Caja de cristal sobre la foto")}<div><p style="margin-bottom:10px">Formato único para casos clínicos y vídeos: la foto con su texto en una caja de cristal. Pasa el ratón o enfoca para ver el movimiento.</p><ul class="rl" style="font-size:14px;padding-left:18px;margin:0;display:grid;gap:6px"><li>Foto integrada sobre fondo transparente con mezcla óptica.</li><li>Texto siempre dentro de su cápsula de cristal esmerilado.</li><li>Máximo dos líneas de descripción y etiqueta de nivel y duración.</li><li>Toda la tarjeta es pulsable con zoom suave y elevación.</li></ul></div></div></div>
<div class="card full"><h3>Vídeo y vista previa</h3><p>Miniatura 16:9 con botón de cristal y duración. Al pasar el ratón aparece la vista previa (la imagen se acerca y corre una barra). Pulsa ▶ para ver la reproducción.</p>
<div class="gx">${vid("",'<span class="pill b">Nuevo</span>',0,"Maniobras de tracción","Vídeo · 6:40","85% 50%","Nuevo")}${vid("",'',62,"Exploración previa","Vídeo · 6:40 · te quedan 2:30","50% 50%","En curso")}${vid("",'<span class="pill b">✓ Visto</span>',100,"Posición del feto","Vídeo · 6:40","15% 50%","Visto")}<figure class="mf"><div class="vd sk"><div class="vt"></div><div class="cap"><b>&nbsp;</b><span class="ct">&nbsp;</span></div></div><figcaption>Cargando</figcaption></figure></div></div>
<div class="card full docc"><h3>Biblioteca · Documentos</h3><p>Cada documento se reconoce por un icono de tipo, con su nombre, peso y páginas. Cambia entre cuadrícula y lista, y filtra por tipo.</p>
<div class="row" style="justify-content:space-between;align-items:center"><div class="seg dfilter" role="group" aria-label="Filtrar por tipo"><i class="ind"></i><button class="on">Todos</button><button data-f="pdf">PDF</button><button data-f="doc">Word</button><button data-f="ppt">Presentación</button><button data-f="img">Imagen</button></div><div class="seg dview" role="group" aria-label="Vista"><i class="ind"></i><button class="on" data-v="grid" aria-label="Cuadrícula">${I("grid",18)}</button><button data-v="list" aria-label="Lista">${I("list",18)}</button></div></div>
<div class="docs">${DOCS.map(docItem).join("")}</div><p class="empty" hidden>No hay documentos de este tipo.</p>
<ul class="rl" style="font-size:14px"><li><b>Icono de tipo en lugar de miniatura:</b> carga al instante y se reconoce a la primera. La miniatura de la primera página se reserva para la vista de detalle.</li><li><b>Color por tipo con la paleta</b> (PDF Berry, Word Teal, Presentación Tan, Imagen Violet) y siempre con la etiqueta de texto, para no depender solo del color.</li><li><b>Dos vistas:</b> cuadrícula en escritorio y lista en móvil, donde los nombres largos se leen mejor.</li><li><b>Acciones:</b> "Ver" como principal, descargar (con estado de espera) y favoritos. La etiqueta "Nuevo" marca lo reciente.</li></ul></div>
`;

const tpl=s=>`<section class="sec"><h1>Pantallas y botones de la web</h1><div class="grid">${NEW()}${MEDIA()}</div><div class="sub">Componentes base</div><div class="grid">
<div class="card"><h3>Botones</h3><div class="row"><button class="btn p">Continuar</button><button class="btn">Cancelar</button><button class="btn d">Eliminar</button></div><div class="row"><button class="btn gh">Terciario</button><button class="btn ic" data-play aria-label="Reproducir">▶</button><button class="btn" disabled>Desactivado</button></div></div>
<div class="card"><h3>Botones con estado</h3><div class="row"><button class="btn p" data-load style="min-width:140px"><span class="lb">Guardar</span></button><button class="btn" data-copy style="min-width:120px"><span class="lb">Copiar</span></button></div><div class="row"><button class="btn d hold" aria-label="Mantén pulsado para eliminar"><i class="hf"></i><span>Mantén para eliminar</span></button></div><div class="row"><button class="btn mag"><span class="lb">✦ Magnético</span></button></div></div>
<div class="card"><h3>Toggles y chips</h3><div class="row"><button class="btn ic tg" aria-pressed="false" aria-label="Favorito">♥</button><button class="btn ic tg" aria-pressed="true" aria-label="Destacado">★</button><button class="btn ic tg" aria-pressed="false" aria-label="Modo noche">☾</button></div><div class="row"><button class="chip" aria-pressed="true">Cabeza</button><button class="chip" aria-pressed="false">Cuello</button><button class="chip" aria-pressed="false">Patas</button><button class="chip" aria-pressed="false">Cola</button></div></div>
<div class="card top"><h3>Split button y menú</h3><div class="split"><button class="btn p">Exportar</button><button class="btn p caret" aria-label="Más formatos" aria-haspopup="true" aria-expanded="false"></button><div class="menu" role="menu"><button role="menuitem" style="--n:1">Imagen PNG</button><button role="menuitem" style="--n:2">Documento PDF</button><button role="menuitem" style="--n:3">Modelo GLB</button></div></div><p>Pulsa la flecha para abrir el menú.</p></div>
<div class="card"><h3>Stepper y selección</h3><div class="step"><button class="btn ic" data-st="-1" aria-label="Menos">−</button><output>3</output><button class="btn ic" data-st="1" aria-label="Más">+</button></div><div class="row" style="gap:6px 22px"><label class="ck"><input type="checkbox" checked><i></i>Etiquetas</label><label class="ck"><input type="checkbox"><i></i>Cuadrícula</label></div><div class="row" style="gap:6px 22px"><label class="ck rd"><input type="radio" name="r${s.c}" checked><i></i>Lateral</label><label class="ck rd"><input type="radio" name="r${s.c}"><i></i>Frontal</label></div></div>
<div class="card"><h3>Deslizar para confirmar</h3><div class="slide"><div class="fill"></div><div class="lab">Desliza para continuar</div><button class="kn" aria-label="Confirmar (Enter)">→</button></div></div>
<div class="card wide tr"><h3>Reproducción de la simulación</h3><div class="row f"><button class="btn ic sm" data-seek="-5" aria-label="Retroceder 5 segundos">−5s</button><button class="btn ic p" data-tplay aria-label="Reproducir">▶</button><button class="btn ic sm" data-seek="5" aria-label="Avanzar 5 segundos">+5s</button><input class="rng" type="range" min="0" max="60" step="0.1" value="12" aria-label="Línea de tiempo" style="flex:1"><span class="tm">0:12 / 1:00</span></div><div class="seg" role="group" aria-label="Velocidad"><i class="ind"></i><button>0.5x</button><button class="on">1x</button><button>2x</button></div></div>
<div class="card wide cam"><h3>Cámara 3D</h3><div class="camrow"><div class="scene"><div class="cube"><b></b><b></b><b></b><b></b><b></b><b></b></div></div><div class="joy"><button class="nub" aria-label="Joystick de órbita"></button></div><div class="row" style="flex-direction:column;align-items:flex-start"><div class="row"><button class="btn ic" data-z="0.1" aria-label="Acercar">+</button><button class="btn ic" data-z="-0.1" aria-label="Alejar">−</button><button class="btn" data-reset>Reiniciar vista</button></div><div class="ro"></div></div></div></div>
<div class="card"><h3>Búsqueda</h3><label class="field"><span aria-hidden="true">⌕</span><input type="search" placeholder="Buscar" aria-label="Buscar"></label></div>
<div class="card"><h3>Segmented y navegación</h3><div class="seg" role="group" aria-label="Periodo"><i class="ind"></i><button class="on">Hoy</button><button>Semana</button></div><div class="seg" role="group" aria-label="Sección"><i class="ind"></i><button class="on">Inicio</button><button>Biblioteca</button><button>Perfil</button></div></div>
<div class="card"><h3>Switch</h3><label class="sw"><input type="checkbox" checked><i></i><span>Notificaciones</span></label><label class="sw"><input type="checkbox"><i></i><span>Etiquetas</span></label></div>
<div class="card"><h3>Slider y knob</h3><input class="rng" type="range" min="0" max="100" value="40" aria-label="Opacidad"><div class="val">Opacidad: <b>40</b>%</div><div class="row"><div class="knob" role="slider" tabindex="0" aria-label="Fuerza" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i></i><span>50</span></div><div class="val">Arrastra o usa<br>las flechas ← →</div></div></div>
<div class="card"><h3>Tarjeta</h3><strong style="font-size:18px">Recomendaciones</strong><p>Últimas novedades de tu casuística y casos recientes para repasar.</p></div>
</div><div class="toast" role="status"></div></section>`;

/* ===== Ampliación: plantillas ===== */
Object.assign(P,{bell:'<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>'});
const MP=()=>MEDIA().trim().split(/\n(?=<div class="card )/);
const ini=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
const gen=()=>{const c="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";let s="";crypto.getRandomValues(new Uint32Array(10)).forEach(v=>s+=c[v%c.length]);return s.slice(0,4)+"-"+s.slice(4,8)+"-"+s.slice(8)};
const ME=["Ana Belén Ruiz","ana.ruiz@centro.es","4A",86];
const STU=[[...ME.slice(0,3),86,1],["Marcos Ferrer","m.ferrer@centro.es","4A",64,1],["Lucía Soler","l.soler@centro.es","4B",92,1],["Pablo Navarro","p.navarro@centro.es","4B",38,0],["Irene Gil","i.gil@centro.es","5A",71,1],["Hugo Ortega","h.ortega@centro.es","5A",12,0]];
const CASES=[["Caso 1 · Vaca en decúbito","Anterior","Básica",8,"15% 50%"],["Caso 2 · Cabeza flexionada","Anterior","Intermedia",12,"50% 50%"],["Caso 3 · Cola primero","Posterior","Intermedia",14,"85% 50%"],["Caso 4 · Posterior con gemelos","Posterior","Avanzada",18,"30% 50%"],["Caso 5 · Extremidad retenida","Actitud anormal","Básica",9,"70% 50%"],["Caso 6 · Torsión uterina","Actitud anormal","Avanzada",20,"5% 50%"]];
const HIS=[["28 nov","Caso 2 · Cabeza flexionada","88","6:12"],["21 nov","Caso 1 · Vaca en decúbito","92","4:12"],["14 nov","Caso 5 · Extremidad retenida","74","9:40"],["07 nov","Caso 3 · Cola primero","61","12:05"]];
const caseCard=c=>`<div class="ph ov case" data-p="${c[1]}" data-d="${c[2]}"><div class="pimg"><img src="${IMG}" alt="${ALT}" style="object-position:${c[4]}"></div><div class="cap"><span class="pill">${c[2]} · ${c[3]} min</span><b>${c[0]}</b><span class="ct">Presentación ${c[1].toLowerCase()}.</span><button class="btn p wt" data-wait="spin" data-case="${c[0]}"><span class="lb">Iniciar simulación</span></button></div></div>`;
const rowH=(s,i)=>`<tr data-i="${i}"><td><div class="who"><span class="btn ic ava s in">${ini(s[0])}</span><div><b>${s[0]}</b><small>${s[1]}</small></div></div></td><td>${s[2]}</td><td><div class="pbw"><div class="pb"><i style="width:${s[3]}%"></i></div><span>${s[3]} %</span></div></td><td><label class="sw"><input type="checkbox" ${s[4]?"checked":""} aria-label="Activo: ${s[0]}"><i></i><span>${s[4]?"Activo":"Bloqueado"}</span></label></td><td><div class="row" style="flex-wrap:nowrap;gap:6px"><button class="btn s" data-act="ver">Ver progreso</button><button class="btn s" data-act="cred">Generar credenciales</button><button class="btn d s hold" aria-label="Mantén pulsado para eliminar a ${s[0]}"><i class="hf"></i><span>Eliminar</span></button></div></td></tr>`;
const vw=(id,h,b)=>`<section class="sec view" id="v-${id}">${h?`<h1>${h}</h1>`:""}${b}<div class="toast" role="status"></div></section>`;
const chips=(a,k,on)=>`<div class="chips" ${k}>${a.map((x,i)=>`<button class="chip" aria-pressed="${!!on&&i===0}">${x}</button>`).join("")}</div>`;
const cube='<b></b><b></b><b></b><b></b><b></b><b></b>';
const SVG=`<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#5f0f40" stroke-opacity=".14"/></pattern></defs><rect width="1000" height="600" fill="url(#gp)"/><circle cx="850" cy="130" r="150" fill="#0f4c5c" opacity=".3"/><g class="body"><ellipse cx="500" cy="320" rx="340" ry="165" fill="#dcb591"/><circle cx="170" cy="260" r="70" fill="#dcb591"/><rect x="250" y="440" width="46" height="130" rx="20" fill="#5f0f40"/><rect x="360" y="450" width="46" height="120" rx="20" fill="#5f0f40"/><rect x="630" y="450" width="46" height="120" rx="20" fill="#5f0f40"/><rect x="730" y="440" width="46" height="130" rx="20" fill="#5f0f40"/><rect x="820" y="270" width="70" height="26" rx="13" fill="#8c030e"/></g><g class="l l2"><ellipse cx="560" cy="320" rx="215" ry="105" fill="#8c030e" opacity=".92"/><ellipse cx="560" cy="320" rx="150" ry="58" fill="#0f4c5c"/><circle cx="440" cy="322" r="40" fill="#f5e9e2"/><path d="M650 290l90-30M650 350l90 30" stroke="#f5e9e2" stroke-width="16" stroke-linecap="round"/></g><g class="l l3"><path d="M520 320H760Q840 320 890 295" fill="none" stroke="#8c030e" stroke-width="96" stroke-linecap="round"/><path d="M540 320H760" stroke="#0f4c5c" stroke-width="40" stroke-linecap="round"/><circle cx="690" cy="320" r="34" fill="#f5e9e2"/></g></svg>`;
const TOOLS=["Palpación","Lubricante","Cadenas obstétricas","Horquilla de Kuhn","Fetótomo","Anestesia epidural"];
const NAV=`<header class="nav"><b class="logo" data-go="inicio"><img src="img/logo_bovinevet_app.png" alt="" width="38" height="35"><span>BOVINEVET</span></b>
<div class="seg nsg" role="group" aria-label="Secciones"><i class="ind"></i><button class="on" data-go="inicio">Inicio</button><button data-go="sim" data-auth="user">Simulador 3D</button><button data-go="bib">Biblioteca</button><button data-go="vid" data-auth="user">Vídeos</button><button data-go="admin" data-role="admin">Panel docente</button></div>
<div class="row" style="flex-wrap:nowrap">
  <button class="btn ic" data-noti data-auth="user" aria-label="Notificaciones">${I("bell",22)}<i class="bdg" id="nav-bdg"></i></button>
  <div class="avw" data-auth="user"><button class="btn ic ava in" id="nav-ava" aria-haspopup="true" aria-expanded="false" aria-label="Menú de usuario">AB</button><div class="menu" role="menu"><button role="menuitem" style="--n:1" data-go="perfil">Mi perfil</button><button role="menuitem" style="--n:2" data-go="admin">Panel docente</button><button role="menuitem" style="--n:3" data-m="out">Cerrar sesión</button></div></div>
  <button class="btn p s" data-auth="guest" data-quick-login="student">Entrar Alumna</button>
  <button class="btn s" data-auth="guest" data-quick-login="admin">Entrar Admin</button>
  <button class="btn ic ava" data-auth="guest" data-to-login aria-label="Invitado">${I("user",20)}<i class="dot"></i></button>
</div></header>`;

const APP=()=>{const m=MP();return NAV+`<div class="view on" id="v-inicio">${S.map(tpl).join("")}</div>`+
vw("sim","Simulador 3D · Elige un caso",`<div class="card full"><h3>Filtros</h3><div class="fl">Presentación fetal${chips(["Todas","Anterior","Posterior","Actitud anormal"],"data-pres",1)}</div><div class="fl">Dificultad${chips(["Básica","Intermedia","Avanzada"],"data-dif")}</div><b id="cn">6 casos</b></div><div class="gx">${CASES.map(caseCard).join("")}</div><p class="empty" id="ce" hidden>Ningún caso coincide con los filtros.</p>`)+
vw("hud","",`<div class="stage hud-stage" data-v="0">${SVG}
<div class="hp tl"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h3>Constantes vitales</h3><button class="btn s gh" data-go="sim">Salir</button></div><div class="hud-vitals"><div class="fl"><span>Ternero</span><div class="pb"><i id="bv"></i></div><span class="val" id="tv"></span></div><div class="fl"><span>Vaca</span><div class="pb"><i id="bb"></i></div><span class="val" id="tw2"></span></div></div><div class="row hud-timer"><b class="tm" id="ht" style="font-size:22px">00:00</b><button class="btn s" id="hp">Pausar</button><span class="val">Cronómetro</span></div></div>
<div class="hp rt cam"><div class="seg hv" role="group" aria-label="Vista anatómica"><i class="ind"></i><button class="on">Exterior</button><button>Rayos X</button><button>Canal</button></div><div class="camrow"><div class="scene"><div class="cube">${cube}</div></div><div class="joy"><button class="nub" aria-label="Joystick de cámara"></button></div><div class="row" style="flex-direction:column;align-items:flex-start"><div class="row"><button class="btn ic s" data-z=".1" aria-label="Acercar">+</button><button class="btn ic s" data-z="-.1" aria-label="Alejar">−</button></div><button class="btn s" data-reset>Reiniciar</button><div class="ro"></div></div></div></div>
<div class="hp bm"><div class="fl"><h3>Instrumental</h3>${chips(TOOLS,"data-tools")}<h3>Maniobras</h3><div class="row hud-mvs"><button class="btn" data-mv="rep">Repulsión</button><button class="btn" data-mv="rot">Rotación</button><button class="btn" data-mv="ext">Extensión</button><button class="btn p" data-mv="tr">Tracción</button><button class="btn d" data-mv="ces">Cesárea</button></div></div><div class="fl hud-force"><h3>Fuerza de tracción</h3><div class="row"><div class="knob" role="slider" tabindex="0" aria-label="Fuerza de tracción" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><i></i><span>50</span></div><ul class="dlog" id="dlog" aria-live="polite"></ul></div></div></div></div>`)+
vw("bib","Biblioteca",`<div class="grid">${m[2]}</div>`)+vw("vid","Vídeos",`<div class="grid">${m[1]}</div>`)+
vw("admin","Panel docente",`<div class="gx"><div class="card kpi"><h3>Alumnos activos</h3><b id="k1">0</b><small>de <span id="k0"></span> matriculados</small></div><div class="card kpi"><h3>Simulaciones esta semana</h3><b>128</b><small>14 % más que la semana pasada</small></div><div class="card kpi"><h3>Mayor tasa de fallo</h3><b>41 %</b><small>Caso 6 · Torsión uterina</small></div></div>
<div class="tbar"><label class="field"><span aria-hidden="true">⌕</span><input id="q" type="search" placeholder="Buscar alumno o correo" aria-label="Buscar alumno"></label><div class="seg stf" role="group" aria-label="Estado"><i class="ind"></i><button class="on">Todos</button><button>Activos</button><button>Bloqueados</button></div><label class="btn fp" style="cursor:pointer"><input type="file" id="csv" accept=".csv" style="position:absolute;opacity:0;width:1px;height:1px">Importar CSV</label><button class="btn p" id="nw">+ Nuevo estudiante</button></div>
<div class="tw"><table class="tbl"><thead><tr><th>Nombre y correo</th><th>Grupo</th><th>Progreso</th><th>Estado</th><th>Acciones</th></tr></thead><tbody id="tbd"></tbody></table></div>
<div class="grid"><form class="card" id="nf" novalidate><h3>Alta de estudiante</h3><label class="fl">Nombre${fld("user",'<input name="n" placeholder="Nombre y apellidos" autocomplete="off">',"")}</label><label class="fl">Correo institucional${fld("mail",'<input name="e" type="email" placeholder="nombre@centro.es" autocomplete="off">',"")}</label><label class="fl">Grupo${fld("lib",'<select name="g"><option>4A</option><option>4B</option><option>5A</option><option>5B</option></select>')}</label><label class="fl">Contraseña temporal${fld("lock",'<input name="p" readonly aria-label="Contraseña temporal"><button class="btn s" type="button" id="gp">Generar</button><button class="btn s" type="button" id="cp2">Copiar</button>')}</label><button class="btn p wt" type="submit"><span class="lb">Guardar y enviar credenciales</span></button></form>
<form class="card" id="rf" novalidate><h3>Gestor rápido de recursos</h3><div class="seg" role="group" aria-label="Tipo de recurso"><i class="ind"></i><button type="button" class="on">PDF para Biblioteca</button><button type="button">Vídeo de parto</button></div><label class="fl">Título${fld("lib",'<input name="t" placeholder="Ej. Guía de tracción controlada" autocomplete="off">',"")}</label><div class="row"><label class="btn fp" style="cursor:pointer"><input type="file" id="fi2" accept=".pdf,video/*" style="position:absolute;opacity:0;width:1px;height:1px">Elegir archivo</label><span class="val" id="fn">Ningún archivo seleccionado</span></div><div class="pb"><i id="up" style="width:0"></i></div><button class="btn p" type="submit"><span class="lb">Subir recurso</span></button></form></div>`)+
vw("perfil","",`<div class="row" style="justify-content:space-between;align-items:center"><div class="row" style="gap:14px"><button class="btn gh" id="back-btn">← Volver</button><h1 style="margin:0">Mi perfil</h1></div></div>
<div class="grid"><div class="card wide"><div class="row" style="gap:18px;flex-wrap:nowrap"><span class="btn ic ava l in" id="pa">AB</span><div><strong id="pn" style="font-size:20px"></strong><p id="pm"></p><p>Grupo <b id="pg"></b> · Veterinaria</p></div></div><h3>Dominio por competencia</h3>${["Diagnóstico","Maniobras","Uso de instrumental"].map(n=>`<div class="sk2"><div class="row" style="justify-content:space-between"><span>${n}</span><b class="skv"></b></div><div class="pb"><i></i></div></div>`).join("")}<div class="row"><button class="btn" data-m="rec">Cambiar contraseña</button><button class="btn d" data-m="out">Cerrar sesión</button></div></div>
<div class="card wide"><h3>Historial de simulaciones</h3><div class="tw"><table class="tbl" style="min-width:560px"><thead><tr><th>Fecha</th><th>Caso</th><th>Nota</th><th>Tiempo</th><th></th></tr></thead><tbody>${HIS.map(h=>`<tr><td>${h[0]}</td><td>${h[1]}</td><td><b>${h[2]}</b></td><td>${h[3]}</td><td><button class="btn s" data-toast="Abriendo informe…">Ver informe</button></td></tr>`).join("")}</tbody></table></div></div></div>`)+
`<section class="sec" id="mods" style="display:block"><div class="mdl" id="m-rec" role="dialog" aria-modal="true" aria-labelledby="rt"><div class="dlg"><h2 id="rt">Recuperar contraseña</h2><p>Escribe tu correo del centro y te enviaremos un enlace para crear una contraseña nueva.</p><label class="fl">Correo${fld("mail",'<input id="rm" type="email" placeholder="nombre@centro.es" autocomplete="username">',"")}</label><div class="row" style="justify-content:flex-end"><button class="btn gh" data-close>Cancelar</button><button class="btn p wt" id="rs"><span class="lb">Enviar enlace</span></button></div></div></div><div class="mdl" id="m-cf" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="dlg"><h2 class="mt" id="ct"></h2><p class="mp"></p><div class="row" style="justify-content:flex-end"><button class="btn gh" data-close>Cancelar</button><button class="btn d mk"></button></div></div></div><div class="toast" role="status"></div></section>`};

document.getElementById("root").innerHTML=APP();
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$$(".card").forEach((c,i)=>c.style.setProperty("--i",i%14));
const toast=(el,m)=>{const t=$(".toast",el.closest(".sec"));t.textContent=m;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),1800)};
const fill=r=>r.style.setProperty("--v",(r.value-r.min)/(r.max-r.min)*100+"%");
const place=g=>{const on=$(".on",g)||$("button",g),i=$(".ind",g);if(!on||!i)return;i.style.width=on.offsetWidth+"px";i.style.transform="translateX("+on.offsetLeft+"px)"};
const placeAll=()=>$$(".seg").forEach(place);
placeAll();requestAnimationFrame(()=>requestAnimationFrame(()=>$$(".seg").forEach(g=>g.classList.add("rdy"))));
if(document.fonts)document.fonts.ready.then(placeAll);addEventListener("resize",placeAll);
$$(".rng").forEach(r=>{const b=r.parentElement.querySelector("b");const u=()=>{fill(r);if(b)b.textContent=r.value};r.addEventListener("input",u);u()});
const pop=el=>{el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")};
const closeAll=ex=>$$(".split.open").forEach(s=>{if(s!==ex){s.classList.remove("open");$(".caret",s).setAttribute("aria-expanded","false")}});
document.addEventListener("pointerdown",e=>{
 const b=e.target.closest(".btn,.chip");if(!b||b.disabled)return;
 const r=b.getBoundingClientRect(),z=Math.max(r.width,r.height),p=document.createElement("span");
 p.className="rp";p.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;b.appendChild(p);setTimeout(()=>p.remove(),700)});
document.addEventListener("click",e=>{
 if(!e.target.closest(".split"))closeAll();
 const b=e.target.closest("button");if(!b)return;
 const g=b.closest(".seg"),sp=b.closest(".split"),st=b.closest(".step");
 if(g){$$("button",g).forEach(x=>x.classList.toggle("on",x===b));place(g)}
 else if(b.matches(".caret")){closeAll(sp);const o=sp.classList.toggle("open");b.setAttribute("aria-expanded",o)}
 else if(sp&&b.closest(".menu")){sp.classList.remove("open");toast(b,"Exportado como "+b.textContent)}
 else if(sp){toast(b,"Exportando…")}
 else if(b.dataset.play!==undefined){const p=b.textContent==="▶";b.textContent=p?"⏸":"▶"}
 else if(b.matches(".tg")){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");pop(b)}
 else if(b.matches(".chip")){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")}
 else if(st&&b.dataset.st){const o=$("output",st),v=Math.max(0,Math.min(10,+o.textContent+ +b.dataset.st));if(v!==+o.textContent){o.textContent=v;o.classList.remove("bump");void o.offsetWidth;o.classList.add("bump")}}
 else if(b.dataset.load!==undefined&&!b._busy){b._busy=1;const l=$(".lb",b);l.innerHTML='<i class="sp"></i>Guardando…';setTimeout(()=>{l.textContent="✓ Guardado";pop(b);toast(b,"Cambios guardados");setTimeout(()=>{l.textContent="Guardar";b._busy=0},1500)},1400)}
 else if(b.dataset.copy!==undefined&&!b._busy){b._busy=1;try{navigator.clipboard.writeText("Chiskey")}catch(_){}const l=$(".lb",b);l.textContent="✓ Copiado";pop(b);setTimeout(()=>{l.textContent="Copiar";b._busy=0},1300)}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
$$(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")});
window.initHold=b=>{
 let raf,t0,done=false;const lab=$("span",b),P=()=>parseFloat(b.style.getPropertyValue("--p"))||0;
 const start=()=>{if(done)return;cancelAnimationFrame(raf);t0=performance.now()-P()*1100;
  const loop=n=>{const p=Math.min(1,(n-t0)/1100);b.style.setProperty("--p",p);
   if(p>=1){done=true;b.dispatchEvent(new CustomEvent("held",{bubbles:true}));lab.textContent="✓ Eliminado";b.classList.add("shake");toast(b,"Elemento eliminado");setTimeout(()=>{done=false;b.classList.remove("shake");b.style.setProperty("--p",0);lab.textContent="Mantén para eliminar"},1500)}else raf=requestAnimationFrame(loop)};
  raf=requestAnimationFrame(loop)};
 const stop=()=>{if(done)return;cancelAnimationFrame(raf);const dec=()=>{const p=Math.max(0,P()-.06);b.style.setProperty("--p",p);if(p>0&&!done)raf=requestAnimationFrame(dec)};raf=requestAnimationFrame(dec)};
 b.addEventListener("pointerdown",start);["pointerup","pointerleave","pointercancel"].forEach(t=>b.addEventListener(t,stop));
 b.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();start()}});b.addEventListener("keyup",stop)};$$(".hold").forEach(initHold);
$$(".slide").forEach(s=>{
 const k=$(".kn",s),lab=$(".lab",s);let x=0,sx=0,max=0,drag=false,ok=false;
 const set=v=>{x=Math.max(0,Math.min(max,v));s.style.setProperty("--x",x+"px");s.style.setProperty("--w",x?x+k.offsetWidth+"px":"0px");s.style.setProperty("--k",max?x/max:0)};
 const go=()=>{max=s.clientWidth-k.offsetWidth-10;ok=true;set(max);lab.textContent="✓ Confirmado";toast(s,"Acción confirmada");setTimeout(()=>{ok=false;lab.textContent="Desliza para continuar";set(0)},1700)};
 k.addEventListener("pointerdown",e=>{if(ok)return;k.setPointerCapture(e.pointerId);drag=true;s.classList.add("dr");max=s.clientWidth-k.offsetWidth-10;sx=e.clientX-x});
 k.addEventListener("pointermove",e=>{if(drag)set(e.clientX-sx)});
 const end=()=>{if(!drag)return;drag=false;s.classList.remove("dr");x>=max*.9?go():set(0)};
 k.addEventListener("pointerup",end);k.addEventListener("pointercancel",end);
 k.addEventListener("keydown",e=>{if(!ok&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go()}})});
$$(".tr").forEach(c=>{
 const r=$(".rng",c),tm=$(".tm",c),pb=$("[data-tplay]",c);let t=12,play=false,last=0;
 const fmt=v=>{v=Math.floor(v);return Math.floor(v/60)+":"+String(v%60).padStart(2,"0")};
 const upd=()=>{r.value=t;fill(r);tm.textContent=fmt(t)+" / 1:00"};
 const loop=n=>{if(play){const sp=parseFloat($(".seg .on",c).textContent)||1;t+=(n-last)/1000*sp;if(t>=60)t=0;upd()}last=n;requestAnimationFrame(loop)};
 requestAnimationFrame(loop);upd();
 pb.addEventListener("click",()=>{play=!play;pb.textContent=play?"⏸":"▶";pb.setAttribute("aria-label",play?"Pausar":"Reproducir")});
 r.addEventListener("input",()=>{t=+r.value;upd()});
 $$("[data-seek]",c).forEach(b=>b.addEventListener("click",()=>{t=Math.max(0,Math.min(60,t+ +b.dataset.seek));upd()}))});
$$(".cam").forEach(c=>{
 const cube=$(".cube",c),nub=$(".nub",c),joy=$(".joy",c),ro=$(".ro",c);let rx=-20,ry=30,z=1,jx=0,jy=0,drag=false;
 const render=()=>{cube.style.setProperty("--rx",rx+"deg");cube.style.setProperty("--ry",ry+"deg");cube.style.setProperty("--z",z);ro.textContent=`Yaw ${Math.round(((ry%360)+360)%360)}° · Pitch ${Math.round(-rx)}° · Zoom ${z.toFixed(1)}x`};
 const tick=()=>{ry+=jx*2.2;rx=Math.max(-80,Math.min(80,rx-jy*2.2));render();if(drag)requestAnimationFrame(tick)};
 nub.addEventListener("pointerdown",e=>{nub.setPointerCapture(e.pointerId);drag=true;joy.classList.add("dr");tick()});
 nub.addEventListener("pointermove",e=>{if(!drag)return;const r=joy.getBoundingClientRect(),L=38;let dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;const m=Math.hypot(dx,dy);if(m>L){dx*=L/m;dy*=L/m}jx=dx/L;jy=dy/L;nub.style.setProperty("--jx",dx+"px");nub.style.setProperty("--jy",dy+"px")});
 const rel=()=>{drag=false;jx=jy=0;joy.classList.remove("dr");nub.style.setProperty("--jx","0px");nub.style.setProperty("--jy","0px")};
 nub.addEventListener("pointerup",rel);nub.addEventListener("pointercancel",rel);
 c.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.z){z=Math.max(.6,Math.min(1.6,z+ +b.dataset.z));render()}
  if(b.dataset.reset!==undefined){rx=-20;ry=30;z=1;cube.style.transition="transform .6s var(--ease)";render();setTimeout(()=>cube.style.transition="",650)}});
 render()});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
$$("[data-toast]").forEach(b=>b.addEventListener("click",()=>toast(b,b.dataset.toast)));
$$("[data-wait]").forEach(b=>b.addEventListener("click",async()=>{
 if(b._w)return;b._w=1;const l=$(".lb",b),o=l.innerHTML,k=b.dataset.wait;b.setAttribute("aria-busy","true");
 if(k==="spin"){l.innerHTML='<i class="sp"></i>Cargando simulador…';await sleep(2200)}
 else if(k==="dots"){l.innerHTML='Enviando<span class="dots"><i></i><i></i><i></i></span>';await sleep(2200)}
 else{for(let p=0;p<=100;p+=4){l.textContent="Descargando "+p+"%";b.style.setProperty("--p",p+"%");await sleep(55)}}
 b.removeAttribute("aria-busy");l.textContent="✓ Listo";pop(b);b.style.setProperty("--p","0%");await sleep(1400);l.innerHTML=o;b._w=0}));
$$(".avw").forEach(w=>{const b=$(".ava",w),set=o=>{w.classList.toggle("open",o);b.setAttribute("aria-expanded",o)};
 w.addEventListener("click",e=>{e.stopPropagation();if(e.target.closest(".menu button"))set(false);else if(e.target.closest(".ava")){set(!w.classList.contains("open"));const d=$(".dot",b);if(d)d.remove()}});
 document.addEventListener("click",e=>{if(!w.contains(e.target))set(false)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&w.classList.contains("open")){set(false);b.focus()}})});

/* ===== Gestión de Roles y Sesión (Invitado / Estudiante / Admin) ===== */
let currentRole="student",prevView="inicio";
const setSession=(role,email)=>{
 currentRole=role;
 document.body.classList.toggle("guest-mode",role==="guest");
 document.body.classList.toggle("admin-mode",role==="admin");
 const txt=$("#home-sess-txt"),ava=$("#nav-ava");
 if(role==="guest"){
  txt.innerHTML='Modo: <b>Invitado (sin sesión iniciada)</b>';
  go("inicio");
 }else if(role==="admin"){
  ava.textContent="AD";
  txt.innerHTML=`Sesión activa: <b>Administrador Docente</b> (${email||"docente@centro.es"})`;
  go("admin");
 }else{
  ava.textContent=ini(ME[0]);
  txt.innerHTML=`Sesión activa: <b>${ME[0]} (${ME[2]})</b>`;
  go("inicio");
 }
 requestAnimationFrame(placeAll);
};

/* Inicio de sesión rápido en 1 clic desde modo Invitado */
document.addEventListener("click",e=>{
 const ql=e.target.closest("[data-quick-login]");
 if(ql){
  const role=ql.dataset.quickLogin;
  setSession(role,role==="admin"?"docente@centro.es":ME[1]);
  T(role==="admin"?"Sesión iniciada como Administrador":"Sesión iniciada como Ana Belén Ruiz");
  return;
 }
 if(e.target.closest("[data-to-login]")){
  go("inicio");
  setTimeout(()=>{const lc=$("#login-card");if(lc){lc.scrollIntoView({behavior:"smooth",block:"center"});$("input",lc)?.focus()}},120);
 }
});

const mail=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
$$(".login[novalidate]").forEach(f=>{
 const mode=$(".mode",f),title=$(".lt",f),help=$(".lh",f),cl=$(".cl",f),sb=$("[type=submit]",f),F=n=>$("[name="+n+"]",f);let admin=false;
 const show=(i,m)=>{const w=i.closest(".fl"),fd=$(".field",w),ms=$(".msg",w);fd.classList.toggle("err",!!m);fd.classList.toggle("ok",!m&&!!i.value);ms.textContent=m||"";ms.classList.toggle("show",!!m)};
 mode.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;admin=b.textContent.trim()==="Administrador";title.textContent=admin?"Acceso de administrador":"Acceso de estudiante";help.textContent=admin?"Gestiona casos, alumnado y resultados.":"Entra con tu correo del centro.";cl.classList.toggle("open",admin)});
 f.addEventListener("submit",async e=>{e.preventDefault();if(f._b)return;
  const em=F("e"),pw=F("p"),cd=F("c");
  const chk=[[em,mail.test(em.value)?"":"Introduce un correo válido."],[pw,pw.value.length>=6?"":"Mínimo 6 caracteres."]];
  if(admin)chk.push([cd,cd.value.trim().length>=4?"":"Introduce el código del centro."]);
  chk.forEach(([i,m])=>show(i,m));
  if(chk.some(x=>x[1])){f.classList.remove("shake");void f.offsetWidth;f.classList.add("shake");return}
  f._b=1;const l=$(".lb",sb);sb.setAttribute("aria-busy","true");l.innerHTML='<i class="sp"></i>Entrando…';await sleep(1200);
  sb.removeAttribute("aria-busy");l.textContent="✓ Sesión iniciada";pop(sb);
  setSession(admin?"admin":"student",em.value.trim());
  toast(sb,"Bienvenido al panel de "+(admin?"administración":"estudiante"));
  await sleep(1200);l.textContent="Entrar";f._b=0});
 $$("input[name]",f).forEach(i=>i.addEventListener("input",()=>{if($(".field",i.closest(".fl")).classList.contains("err"))show(i,"")}));
 $(".eye",f).addEventListener("click",e=>{const b=e.currentTarget,i=F("p"),on=i.type==="password";i.type=on?"text":"password";b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Ocultar contraseña":"Mostrar contraseña")})});

$$(".phone").forEach(p=>{const ttl=$(".ptt",p),panes=$$(".pane",p),bs=$$(".tab button",p);
 $(".tab",p).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=bs.indexOf(b);panes.forEach((x,j)=>x.classList.toggle("on",j===i));bs.forEach(x=>x.removeAttribute("aria-current"));b.setAttribute("aria-current","page");ttl.textContent=b.dataset.t;const d=$(".bdg",b);if(d)d.remove()})});
const runRes=c=>{const ring=$(".rf",c),n=+ring.dataset.r;c.classList.remove("in");ring.style.transition="none";ring.style.strokeDashoffset=314.16;void ring.getBoundingClientRect();
 ring.style.transition="stroke-dashoffset 1.5s cubic-bezier(.22,1,.36,1)";requestAnimationFrame(()=>{ring.style.strokeDashoffset=314.16*(1-n/100);c.classList.add("in")});
 $$("[data-to]",c).forEach(el=>{const to=+el.dataset.to,t0=performance.now(),f=el.dataset.f,sx=el.dataset.s||"";
  const step=now=>{const k=Math.min(1,(now-t0)/1500),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=f==="t"?Math.floor(v/60)+":"+String(v%60).padStart(2,"0"):v+sx;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})};
$$(".res").forEach(c=>{new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){runRes(c);ob.disconnect()}}),{threshold:.35}).observe(c);$("[data-replay]",c).addEventListener("click",()=>runRes(c))});
$$(".knob").forEach(el=>{
 let v=50;
 const set=n=>{v=Math.max(0,Math.min(100,n));el.style.setProperty("--a",(v*2.7-135)+"deg");el.setAttribute("aria-valuenow",Math.round(v));el.querySelector("span").textContent=Math.round(v)};
 const move=e=>{if(!el.hasPointerCapture(e.pointerId))return;const r=el.getBoundingClientRect();let a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI+90;if(a>180)a-=360;a=Math.max(-135,Math.min(135,a));set((a+135)/2.7)};
 el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);move(e)});
 el.addEventListener("pointermove",move);
 el.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowUp"){set(v+5);e.preventDefault()}if(e.key==="ArrowLeft"||e.key==="ArrowDown"){set(v-5);e.preventDefault()}});
 set(50)});
$$(".ph,.doc[role=link]").forEach(e=>e.addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();e.click()}}));
$$(".vplay").forEach(b=>b.addEventListener("click",()=>{const v=b.closest(".vd");
 if(!v.classList.contains("playing")){v.classList.remove("paused");v.classList.add("playing");b.textContent="⏸";b.setAttribute("aria-label","Pausar vídeo")}
 else{const p=v.classList.toggle("paused");b.textContent=p?"▶":"⏸";b.setAttribute("aria-label",p?"Reproducir vídeo":"Pausar vídeo")}}));
$$(".dl").forEach(b=>b.addEventListener("click",async()=>{if(b._w)return;b._w=1;const o=b.innerHTML;b.setAttribute("aria-busy","true");b.innerHTML='<i class="sp" style="margin:0"></i>';await sleep(1500);b.removeAttribute("aria-busy");b.textContent="✓";pop(b);toast(b,"Documento descargado");await sleep(1300);b.innerHTML=o;b._w=0}));
$$(".docc").forEach(dc=>{const L=$(".docs",dc),em=$(".empty",dc),items=$$(".doc",L);
 const anim=()=>$$(".doc:not(.out)",L).forEach((x,j)=>{x.style.setProperty("--j",j);x.style.animation="none";void x.offsetWidth;x.style.animation=""});
 $(".dfilter",dc).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;let n=0;items.forEach(x=>{const ok=!b.dataset.f||x.dataset.t===b.dataset.f;x.classList.toggle("out",!ok);if(ok)n++});em.hidden=n>0;anim()});
 $(".dview",dc).addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;L.classList.toggle("list",b.dataset.v==="list");anim()});
 if(matchMedia("(max-width:640px)").matches)$("[data-v=list]",dc).click()});

/* ===== Ampliación: comportamiento ===== */
const T=m=>toast($(".view.on .toast"),m),clamp=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const vm=(i,m)=>{const w=i.closest(".fl"),f=$(".field",w),s=$(".msg",w);f.classList.toggle("err",!!m);f.classList.toggle("ok",!m&&!!i.value);s.textContent=m||"";s.classList.toggle("show",!!m)};
const shk=b=>{b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake")};

/* Gestión de avisos 100% REVERSIBLE (Leído <-> No leído) */
const syncNoti=()=>{
 const left=NOTIS.filter(x=>x.unread).length;
 $("#noti-cnt").textContent=left;
 const bdg=$("#nav-bdg");if(bdg)bdg.style.display=left?"block":"none";
 const allBtn=$("#noti-all");if(allBtn)allBtn.textContent=left?"Marcar todos como leídos":"Marcar todos como no leídos";
};
const setNotiState=(id,unread)=>{
 const n=NOTIS.find(x=>x.id===+id);if(!n)return;
 n.unread=unread;
 const el=$(`.noti-item[data-nid="${id}"]`);
 if(el){
  el.classList.toggle("read",!unread);
  const rb=$("[data-read]",el);
  if(rb)rb.textContent=unread?"Leído":"✓ No leído";
 }
 syncNoti();
};
document.addEventListener("click",e=>{
 const rb=e.target.closest("[data-read]");
 if(rb){
  const n=NOTIS.find(x=>x.id===+rb.dataset.read);
  if(n){const next=!n.unread;setNotiState(n.id,next);T(next?"Aviso marcado como no leído":"Aviso marcado como leído")}
  return;
 }
 if(e.target.closest("#noti-all")){
  const hasUnread=NOTIS.some(n=>n.unread);
  NOTIS.forEach(n=>setNotiState(n.id,!hasUnread));
  T(hasUnread?"Todos los avisos marcados como leídos":"Todos los avisos marcados como no leídos");
  return;
 }
 const b=e.target.closest("[data-noti]");if(!b)return;
 const left=NOTIS.filter(x=>x.unread).length;
 if(left){go("inicio");setTimeout(()=>$("#noti-box")?.scrollIntoView({behavior:"smooth",block:"center"}),120);T(`Tienes ${left} avisos pendientes`)}
 else T("No tienes avisos pendientes")
});

/* navegación */
const go=v=>{
 const cur=$(".view.on")?.id?.replace("v-","");
 if(v==="perfil"&&cur&&cur!=="perfil")prevView=cur;
 $$(".view").forEach(x=>x.classList.toggle("on",x.id==="v-"+v));
 const n=$(".nsg"),activeBtn=$(`button[data-go="${v==="hud"?"sim":v}"]`,n);
 $$("button",n).forEach(b=>b.classList.toggle("on",b===activeBtn));
 n.classList.toggle("none",!activeBtn);
 scrollTo({top:0});requestAnimationFrame(placeAll);
 if(v==="hud")hudReset();
};

/* Botón Volver desde Mi perfil */
$("#back-btn").addEventListener("click",()=>go(prevView||"inicio"));

/* modales */
let lf,cb;
const openM=(id,o)=>{if(id==="out"){id="cf";o={t:"¿Cerrar sesión?",p:"Pasarás a modo invitado y tendrás que volver a iniciar sesión para acceder al simulador y a tu panel.",ok:"Cerrar sesión",f:()=>{setSession("guest");T("Sesión cerrada · Modo invitado")}}}
 const m=$("#m-"+id);if(o){$(".mt",m).textContent=o.t;$(".mp",m).textContent=o.p;$(".mk",m).textContent=o.ok;cb=o.f}lf=document.activeElement;m.classList.add("open");setTimeout(()=>($("input",m)||$("button",m)).focus(),60)};
const closeM=()=>{if(!$(".mdl.open"))return;$$(".mdl.open").forEach(m=>m.classList.remove("open"));lf&&lf.focus()};
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");
 if(g){const ni=g.closest(".noti-item");if(ni)setNotiState(ni.dataset.nid,false);g.closest(".avw")&&g.dataset.go==="perfil"?showSt(ME):go(g.dataset.go);return}
 const m=e.target.closest("[data-m]");if(m){openM(m.dataset.m);return}
 if(e.target.closest("[data-close]")||e.target.classList.contains("mdl"))closeM()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeM()});
$(".mk").addEventListener("click",()=>{closeM();cb&&cb()});
$("#rs").addEventListener("click",async()=>{const i=$("#rm"),b=$("#rs"),l=$(".lb",b);vm(i,mail.test(i.value)?"":"Introduce un correo válido.");if(!mail.test(i.value))return;
 b.setAttribute("aria-busy","true");l.innerHTML='<i class="sp"></i>Enviando…';await sleep(1500);b.removeAttribute("aria-busy");l.textContent="✓ Enlace enviado";pop(b);await sleep(1100);closeM();l.textContent="Enviar enlace";i.value="";$$(".field",i.closest(".fl")).forEach(f=>f.classList.remove("ok"));T("Revisa tu correo para crear una contraseña nueva")});

/* chips: selección única + filtros del lobby */
const one=(row,b,keep)=>{const on=b.getAttribute("aria-pressed")==="true"||keep;$$(".chip",row).forEach(x=>x.setAttribute("aria-pressed",x===b&&on))};
const filt=()=>{const p=$("[data-pres] .chip[aria-pressed=true]"),ds=$$("[data-dif] .chip[aria-pressed=true]").map(x=>x.textContent.trim());let n=0;
 $$(".case").forEach(c=>{const ok=(!p||p.textContent.trim()==="Todas"||c.dataset.p===p.textContent.trim())&&(!ds.length||ds.includes(c.dataset.d));c.classList.toggle("hid",!ok);n+=ok});$("#cn").textContent=n+(n===1?" caso":" casos");$("#ce").hidden=n>0};
document.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const t=b.closest("[data-tools]"),p=b.closest("[data-pres]");
 if(t){one(t,b);H.tool=b.getAttribute("aria-pressed")==="true"?b.textContent.trim():"";if(H.tool){lg("Herramienta: "+H.tool);T("Herramienta activa: "+H.tool)}}
 if(p)one(p,b,1);if(p||b.closest("[data-dif]"))filt()});
$$("[data-case]").forEach(b=>b.addEventListener("click",async()=>{if(b._g)return;b._g=1;await sleep(2400);b._g=0;if($("#v-sim").classList.contains("on")){go("hud");lg("Caso iniciado: "+b.dataset.case)}}));

/* HUD */
const H={},hv=$("#v-hud");
const hudU=()=>{$("#bv").style.width=H.v+"%";$("#bb").style.width=H.b+"%";$("#tv").textContent=`FC ${Math.round(100+(100-H.v)*.7)} lpm · estrés ${Math.round(100-H.v)} %`;$("#tw2").textContent=`Bienestar ${Math.round(H.b)} %`;$("#ht").textContent=String(Math.floor(H.t/60)).padStart(2,"0")+":"+String(H.t%60).padStart(2,"0")};
const hudReset=()=>{Object.assign(H,{v:80,b:86,t:0,p:0,tool:""});$("#hp").textContent="Pausar";$("#dlog").innerHTML="";$$("[data-tools] .chip").forEach(x=>x.setAttribute("aria-pressed","false"));hudU()};
const lg=(m,w)=>{const li=document.createElement("li");li.textContent=$("#ht").textContent+" · "+m;if(w)li.style.fontWeight=700;$("#dlog").prepend(li)};
const dec=(n,dv,db,w)=>{H.v=clamp(H.v+dv);H.b=clamp(H.b+db);hudU();lg(n+(H.tool?" ("+H.tool+")":""),w);T(n)};
hudReset();
setInterval(()=>{if(hv.classList.contains("on")&&!H.p){H.t++;H.v=clamp(H.v-.25);H.b=clamp(H.b-.12);hudU()}},1000);
$("#hp").addEventListener("click",e=>{H.p=!H.p;e.currentTarget.textContent=H.p?"Reanudar":"Pausar"});
$(".hv").addEventListener("click",e=>{const b=e.target.closest("button");if(b)$(".stage").dataset.v=$$("button",e.currentTarget).indexOf(b)});
hv.addEventListener("click",e=>{const b=e.target.closest("[data-mv]");if(!b)return;const k=b.dataset.mv;
 if(k==="rep")dec("Repulsión realizada",4,-2);else if(k==="rot")dec("Rotación del feto",5,-3);else if(k==="ext")dec("Extremidad extendida",6,-2);
 else if(k==="tr"){const f=+$(".knob",hv).getAttribute("aria-valuenow");f>75?dec("Tracción excesiva: riesgo de lesión",-12,-9,1):f<20?dec("Tracción insuficiente",0,-1):dec("Tracción controlada ("+f+" %)",7,-2)}
 else openM("cf",{t:"¿Solicitar cesárea?",p:"Se detiene la intervención y el caso pasa a quirófano. Si el parto era resoluble, la decisión resta puntuación.",ok:"Solicitar cesárea",f:()=>{go("sim");T("Cesárea solicitada")}})});
{const cu=$(".cube",hv),sv=$(".stage>svg",hv),g=k=>parseFloat(cu.style.getPropertyValue(k))||0;
 const loop=()=>{if(hv.classList.contains("on"))sv.style.transform=`perspective(1100px) rotateY(${Math.sin(g("--ry")*Math.PI/180)*9}deg) rotateX(${g("--rx")/7+3}deg) scale(${1.08*(g("--z")||1)})`;requestAnimationFrame(loop)};loop()}

/* admin */
const renderT=()=>{const q=$("#q").value.toLowerCase(),f=$(".stf .on").textContent.trim();
 $("#tbd").innerHTML=STU.map((s,i)=>[s,i]).filter(([s])=>(s[0]+s[1]).toLowerCase().includes(q)&&(f==="Todos"||(f==="Activos")===!!s[4])).map(([s,i])=>rowH(s,i)).join("")||'<tr><td colspan="5" class="empty">No hay alumnos con ese filtro.</td></tr>';
 $$("#tbd .hold").forEach(initHold);$("#k1").textContent=STU.filter(s=>s[4]).length;$("#k0").textContent=STU.length};
const cp=(t,m)=>{try{navigator.clipboard.writeText(t)}catch(_){}T(m)};
$("#q").addEventListener("input",renderT);$(".stf").addEventListener("click",()=>setTimeout(renderT));
const tbd=$("#tbd");
tbd.addEventListener("change",e=>{const tr=e.target.closest("tr"),s=STU[+tr.dataset.i];s[4]=e.target.checked?1:0;$("span",e.target.closest(".sw")).textContent=s[4]?"Activo":"Bloqueado";$("#k1").textContent=STU.filter(x=>x[4]).length;T(s[0]+(s[4]?" activado":" bloqueado"));setTimeout(renderT,450)});
tbd.addEventListener("held",e=>{const i=+e.target.closest("tr").dataset.i;setTimeout(()=>{STU.splice(i,1);renderT()},700)});
tbd.addEventListener("click",e=>{const b=e.target.closest("[data-act],[data-cp]");if(!b)return;
 if(b.dataset.cp){const l=$(".lb",b);cp(b.dataset.cp,"Contraseña copiada");l.textContent="✓ Copiado";pop(b);setTimeout(()=>l.textContent="Copiar",1300);return}
 const tr=b.closest("tr"),s=STU[+tr.dataset.i];
 if(b.dataset.act==="ver")showSt(s);
 else{const n=tr.nextElementSibling;if(n&&n.matches(".cred"))n.remove();const p=gen();tr.insertAdjacentHTML("afterend",`<tr class="cred"><td colspan="5"><div class="row"><span>Contraseña temporal de <b>${s[0]}</b>:</span><code>${p}</code><button class="btn s" data-cp="${p}"><span class="lb">Copiar</span></button></div></td></tr>`)}});
$("#csv").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;const r=(await f.text()).split(/\r?\n/).map(l=>l.split(/[;,]/).map(x=>x.trim())).filter(c=>c.length>=2&&mail.test(c[1]));r.forEach(c=>STU.push([c[0],c[1],c[2]||"4A",0,1]));renderT();T(r.length?r.length+" alumnos importados":"El CSV no tiene filas válidas (nombre,correo,grupo)");e.target.value=""});
const nf=$("#nf"),F=n=>$("[name="+n+"]",nf),setP=()=>{F("p").value=gen()};setP();
$("#nw").addEventListener("click",()=>{nf.scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>F("n").focus(),350)});
$("#gp").addEventListener("click",()=>{setP();pop($(".field",F("p").closest(".fl")))});
$("#cp2").addEventListener("click",()=>cp(F("p").value,"Contraseña copiada"));
nf.addEventListener("submit",async e=>{e.preventDefault();if(nf._b)return;const n=F("n"),em=F("e"),b=$("[type=submit]",nf),l=$(".lb",b);
 const c=[[n,n.value.trim().length>=3?"":"Escribe nombre y apellidos."],[em,mail.test(em.value)?"":"Introduce un correo válido."]];c.forEach(([i,m])=>vm(i,m));if(c.some(x=>x[1])){shk(b);return}
 nf._b=1;b.setAttribute("aria-busy","true");l.innerHTML='<i class="sp"></i>Enviando credenciales…';await sleep(1700);b.removeAttribute("aria-busy");
 STU.unshift([n.value.trim(),em.value.trim(),F("g").value,0,1]);renderT();l.textContent="✓ Credenciales enviadas";pop(b);T("Alumno creado. Credenciales enviadas a "+em.value);await sleep(1500);
 l.textContent="Guardar y enviar credenciales";nf.reset();$$(".field",nf).forEach(f=>f.classList.remove("ok"));setP();nf._b=0});
const rf=$("#rf");$("#fi2").addEventListener("change",e=>{$("#fn").textContent=e.target.files[0]?.name||"Ningún archivo seleccionado"});
rf.addEventListener("submit",async e=>{e.preventDefault();if(rf._b)return;const t=$("[name=t]",rf),f=$("#fi2").files[0],b=$("[type=submit]",rf),l=$(".lb",b);
 vm(t,t.value.trim()?"":"Añade un título.");if(!t.value.trim()||!f){if(!f)T("Elige un archivo para subir");shk(b);return}
 rf._b=1;b.setAttribute("aria-busy","true");for(let p=0;p<=100;p+=5){l.textContent="Subiendo "+p+" %";$("#up").style.width=p+"%";await sleep(70)}
 b.removeAttribute("aria-busy");l.textContent="✓ Subido";pop(b);T(($(".seg .on",rf).textContent.includes("PDF")?"PDF añadido a la Biblioteca: ":"Vídeo añadido: ")+t.value.trim());await sleep(1400);
 l.textContent="Subir recurso";$("#up").style.width="0";rf.reset();$("#fn").textContent="Ningún archivo seleccionado";$$(".field",rf).forEach(x=>x.classList.remove("ok"));rf._b=0});

/* perfil */
const skills=v=>$$("#v-perfil .pb i").forEach((i,k)=>{const x=clamp(v+[6,-4,-10][k],5);i.style.width=x+"%";$$(".skv")[k].textContent=x+" %"});
const showSt=s=>{$("#pn").textContent=s[0];$("#pm").textContent=s[1];$("#pa").textContent=ini(s[0]);$("#pg").textContent=s[2];skills(s[3]);go("perfil")};
showSt(ME);go("inicio");renderT();

/* ===== Manchas de fondo: deriva aleatoria ===== */
(()=>{const bs=[...document.querySelectorAll(".bgs>i")];if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const r=()=>Math.random(),R=bs.map(()=>({p:[r()*6.28,r()*6.28,r()*6.28],f:[.22+r()*.25,.2+r()*.25,.15+r()*.15],A:[.14+r()*.1,.14+r()*.1]}));
 const loop=n=>{const t=n/1000,W=innerWidth,H=innerHeight;bs.forEach((b,i)=>{const o=R[i],x=(Math.sin(t*o.f[0]+o.p[0])+Math.sin(t*o.f[1]*2.3+o.p[1])*.4)*o.A[0]*W,y=(Math.cos(t*o.f[1]+o.p[1])+Math.sin(t*o.f[0]*1.9+o.p[2])*.4)*o.A[1]*H,s=1+Math.sin(t*o.f[2]+o.p[2])*.12;b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})`});requestAnimationFrame(loop)};
 requestAnimationFrame(loop)})();

/* ===== Gesto táctil directo sobre el visor 3D (ideal para móvil) ===== */
{const st=$("#v-hud .stage"),cu=$("#v-hud .cube");if(st&&cu){let dr=false,lx=0,ly=0;
 st.addEventListener("pointerdown",e=>{if(e.target.closest(".hp"))return;dr=true;lx=e.clientX;ly=e.clientY});
 addEventListener("pointermove",e=>{if(!dr)return;const ry=(parseFloat(cu.style.getPropertyValue("--ry"))||30)+(e.clientX-lx)*.5,rx=clamp((parseFloat(cu.style.getPropertyValue("--rx"))||-20)-(e.clientY-ly)*.5,-80,80);cu.style.setProperty("--ry",ry+"deg");cu.style.setProperty("--rx",rx+"deg");lx=e.clientX;ly=e.clientY});
 addEventListener("pointerup",()=>dr=false);
}}