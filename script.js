/* Sapir Peled — portfolio v2 */
(() => {
const IMG = 'assets/';
const HELM_LOGO = 'assets/helm-logo.png';

const projects = [
  {
    id:'helm', helm:true, year:'2026',
    screens:[
      ['01-hero','Help for every device at home','עזרה לכל מכשיר בבית'],
      ['02-chat','Real help, right in the app','עזרה אמיתית, בתוך האפליקציה'],
      ['03-devices','See every device on your Wi-Fi','כל המכשירים ברשת במבט אחד'],
      ['04-wifi','Test your Wi-Fi in seconds','בדיקת Wi-Fi בשניות'],
      ['05-device','Know each device by name','כל מכשיר בשמו'],
      ['06-support','Show the problem on camera','מראים את הבעיה במצלמה']
    ], link:'https://apps.apple.com/il/app/helm-by-techsee/id6784202733?l=he', play:'https://play.google.com/store/search?q=helm%20by%20techsee&c=apps',
    en:{name:'HELM', sub:'Logo Design & Brand Identity', tags:'Logo · Branding', cat:'Logo Design & Brand Identity', catS:'Brand Identity',
      desc:'Logo and brand identity for HELM,<br>TechSee’s smart home assistance app.<br>Bringing together visual understanding, product knowledge, and AI-powered assistance to create a smarter, more accessible home-support experience.',
      facts:[['Scope','Logo, Visual Identity, Typography, Color Palette, App Icon'],['Client','TechSee'],['Type','Exo 2, Montserrat'],['Status','Live on the App Store and Google Play']]},
    he:{name:'Helm', sub:'by TechSee - לוגו לאפליקציה', tags:'לוגו · מיתוג', cat:'עיצוב לוגו',
      desc:'לוגו ושפת מותג ל-Helm, עוזר טכנולוגי לבית של TechSee. הסמל הוא H ששני העמודים שלו מסמלים יציבות. סרט שמתקפל מעל הקו האמצעי יוצר חץ כלפי מעלה, שנלקח מהעין שבלוגו של TechSee, והחלל השלילי מסתיר גג של בית: עזרה שמתחילה בבית.',
      facts:[['תפקיד','עיצוב לוגו, ספר מותג'],['לקוח','TechSee'],['טיפוגרפיה','Exo 2, Montserrat'],['סטטוס','זמינה ב-App Store']]},
    colors:['#35C0D1','#00A959','#015D67','#16263F']
  },
  {
    id:'yoga', img:IMG+'nonprofit-website-cover.webp', video:'assets/video/yoga.mp4', poster:'assets/video/yoga-poster.jpg', year:'2025',
    en:{name:'Brothers in Yoga', sub:'Nonprofit website design', tags:'UI · Branding', cat:'Web Design',
      desc:'A redesign for a nonprofit offering therapeutic yoga to discharged soldiers and combat veterans. One clear structure for donors, instructors and veterans, with a calmer look and a stronger path to donations.',
      facts:[['Role','UX/UI design, art direction'],['Type','Ploni ML, Index DL, Cedarville Cursive']]},
    he:{name:'Brothers in Yoga', sub:'עיצוב אתר לעמותה', tags:'ממשק · מיתוג', cat:'עיצוב אתר',
      desc:'עיצוב מחדש לאתר עמותה שמציעה יוגה טיפולית לחיילים משוחררים ולוחמים. מבנה ברור אחד לתורמים, מדריכים ולוחמים, מראה רגוע יותר ודרך קצרה יותר לתרומה.',
      facts:[['תפקיד','UX/UI, ארט דיירקשן'],['סמל','שתי דמויות בכלב מביט מטה'],['טיפוגרפיה','Ploni ML, Index DL, Cedarville Cursive']]},
    colors:['#004238','#A68A6B','#B2B39D']
  },
  {
    id:'modulart', img:'assets/modulart-cover.webp', year:'2025',
    en:{name:'Modulart', sub:'Art gallery identity', tags:'Logo · Branding', cat:'Logo & Brand',
      desc:'A logo and brand for a contemporary art gallery, built from one basic shape. A circle is cut into four quarters, turned and regrouped into a modular square: separate pieces that become one work, like art on a gallery wall.',
      facts:[['Role','Logo, brand identity'],['Starting shape','The circle']]},
    he:{name:'Modulart', sub:'זהות לגלריה לאמנות', tags:'לוגו · מיתוג', cat:'לוגו ומיתוג',
      desc:'לוגו ומיתוג לגלריה לאמנות עכשווית, שנבנו מצורת בסיס אחת. עיגול נחתך לארבעה רבעים, מסתובב ומתחבר מחדש לריבוע מודולרי: חלקים נפרדים שהופכים ליצירה אחת, כמו עבודות על קיר של גלריה.',
      facts:[['תפקיד','לוגו, זהות מותגית, יישומים'],['צורת בסיס','עיגול'],['טיפוגרפיה','לוגוטייפ גאומטרי בהתאמה']]},
    colors:['#060909','#CA2D61','#EFD2E2']
  },
  {
    id:'oasis', img:IMG+'hotel-dashboard-cover.webp', video:'assets/video/oasis.mp4', poster:'assets/video/oasis-poster.jpg', year:'2025',
    en:{name:'Urban Oasis', sub:'Hotel dashboard', tags:'UX/UI', cat:'Complex System Design',
      desc:'A shift-management dashboard for hotel floor managers. One central view of staff, tasks, hours and issues, so problems surface in the first minutes of a shift.',
      facts:[['Role','UX/UI design'],['Key idea','Everything about a shift on one screen'],['Detail','Color-coded departments for fast reading']]},
    he:{name:'Urban Oasis', sub:'לוח בקרה למלון', tags:'ממשק', cat:'ממשק מוצר',
      desc:'לוח בקרה לניהול משמרות למנהלי קומה במלון. מבט אחד מרכזי על צוות, משימות, שעות ותקלות, כך שבעיות עולות כבר בדקות הראשונות של המשמרת.',
      facts:[['תפקיד','UX/UI'],['רעיון מרכזי','כל המשמרת במסך אחד'],['פרט','מחלקות בקוד צבע לקריאה מהירה']]},
    colors:['#2A3E62','#44649D','#A5BEEA','#CBCFE3']
  },
  {
    id:'tarbut', img:IMG+'npo-poster-campaign-cover.webp', hero:'assets/work/tarbut-street.webp', year:'2025',
    en:{name:'Tnuat Tarbut', sub:'Rebranding & campaign', tags:'Campaign · Print', cat:'Rebrand Campaign',
      desc:"A poster campaign for a national movement that brings arts and culture to Israel's outlying regions. Culture shown as essential to community life, not an extra.",
      facts:[['Role','Concept, design, typography'],['Type','Ploni Yad, Anomalia ML'],['Medium','Print series']]},
    he:{name:'תנועת תרבות', sub:'מיתוג וקמפיין', tags:'קמפיין · דפוס', cat:'מיתוג מחדש',
      desc:'קמפיין כרזות לתנועה ארצית שמביאה אמנות ותרבות לפריפריה. תרבות כחלק הכרחי מחיי הקהילה, לא כתוספת.',
      facts:[['תפקיד','קונספט, עיצוב, טיפוגרפיה'],['טיפוגרפיה','פלוני יד, אנומליה'],['מדיום','סדרת כרזות']]},
    colors:['#421047','#F4D8E9','#87CCA8','#F8F1E5']
  },
  {
    id:'teena', img:'assets/teena/teena-bedroom-card.webp', card:'assets/teena/teena-deck-card.webp', hero:'assets/teena/teena-window-cover.webp', oldImg:'assets/teena-cover.webp', intro:'assets/video/teena-window.mp4', once:true, introPoster:'assets/video/teena-window-poster.jpg', oldIntro:'assets/video/teena-intro.mp4', year:'2025',
    en:{name:"Te'ena Hotel", sub:'Brand identity', tags:'Branding · Print', cat:'Brand Identity', catS:'Branding',
      desc:"A concept identity for a boutique hotel for food lovers in Israel's southern desert. The fig leaf became the mark, carried through business cards, print and signage.",
      facts:[['Role','Brand identity, art direction'],['Audience','Foodies, couples, chefs, creators'],['Type','Concept project']]},
    he:{name:'מלון תאנה', sub:'זהות מותגית', tags:'מיתוג · דפוס', cat:'זהות מותגית',
      desc:'זהות מותגית קונספטואלית למלון בוטיק לאוהבי אוכל במדבר הדרומי. עלה התאנה הפך לסמל, ומשם לכרטיסי ביקור, דפוס ושילוט.',
      facts:[['תפקיד','זהות מותגית, ארט דיירקשן'],['קהל','חובבי אוכל, זוגות, שפים, יוצרי תוכן'],['סוג','פרויקט קונספט']]},
    colors:['#909853','#5B213A','#E5AEA7','#E8EAD8']
  }
];


const TINT = {modulart:['#F3E1EA','#1A0C12'],teena:['#EBD6D3','#3B1530'],oasis:['#DCE4EA','#14202C'],helm:['#E1EEEA','#0E2A30'],yoga:['#DCE3EA','#16263A'],tarbut:['#F4D8E9','#421047']};

const i18n = {
  he:{
    'nav.work':'עבודות','nav.about':'אודות','nav.contact':'צור קשר','loc':'ישראל',
    'role':'מעצבת גרפית שיווקית','play.hint':'זזים כדי לעצב · לוחצים לאות חדשה','ui.invert':'היפוך צבעים','ui.sound':'סאונד','ui.hint':'גוללים · גוררים · לוחצים לפתיחה',
    'about.big':'מעצבת גרפית שיווקית. זהויות חזותיות, חומרי שיווק וקונספטים קריאייטיביים, עם עין לפרטים וחשיבה שמתחילה במשתמש.',
    'about.l1':'היום','about.l2':'לפני','about.l3':'שירותים','about.tools':'כלים','about.l4':'לימודים','about.l5':'שירות','about.l6':'שפות',
    'about.p1':'מעצבת גרפית שיווקית ב-TechSee, מ-2025 ועד היום. ניהול פרויקטי עיצוב שיווקי מקצה לקצה ללקוחות בארה״ב ובאירופה: מצגות להנהלה, דפוס, מרצ׳נדייז וקייס סטאדיז. בנוסף הובלתי את המיתוג החזותי של חברת בת חדשה, מהלוגו ועד השפה החזותית.',
    'about.p4':'עיצוב UX/UI בסטודיו 6B, 2025–2026: תקשורת חזותית ועיצוב גרפי, עם התמחות ב-UX/UI, מדיה דיגיטלית ודפוס.',
    'about.p2':'אדריכלית ומעצבת פנים ב-YS Architects, 2023–2024. הנדסאית אדריכלות ועיצוב פנים, בוגרת בהצטיינות של שנקר. הרקע הזה מתבטא בדיוק של כל גריד, מערכת מותג וממשק.',
    'about.p5':'יחידה 8200, 2016–2019, בתפקיד מסווג ורב-לשוני: עבודת צוות עם קצינים בכירים, עבודה תחת לחץ ואחריות גבוהה.',
    'about.svc':'זהות מותגית · עיצוב שיווקי · מצגות ודפוס · עיצוב UX/UI',
    'about.toolsv':'Figma · Illustrator · InDesign · Photoshop · Canva · Elementor · Claude Code וכלי עיצוב מבוססי AI',
    'about.p6':'עברית, שפת אם · אנגלית, ברמה גבוהה',
    'contact.cta':'בואו נדבר','contact.cv':'הורדת קו״ח','contact.phone':'טלפון',
    'contact.note':'פרויקטי הקונספט באתר נוצרו למטרות לימודיות ועשויים להתייחס לארגונים או מותגים קיימים.'
  }
};
const L = {en:{year:'Year',cat:'Category',info:'Info',palette:'Palette',store:'View on the App Store',play:'Get it on Google Play',open:'Open',drag:'Drag',inside:'Inside the app',insideH:'AI assistance brought together around the person’s home experience.'},
           he:{year:'שנה',cat:'קטגוריה',info:'על הפרויקט',palette:'פלטה',store:'לאפליקציה ב-App Store',play:'לאפליקציה ב-Google Play',open:'פתיחה',drag:'גררו',inside:'מסכי האפליקציה',insideH:'עוזר טכנולוגי לבית, מהמסך הראשון ועד המצלמה.'}};

let lang = 'en', view = 'home', current = null;
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const fine = matchMedia('(hover:hover)').matches;
const N = projects.length;
const pad = n => String(n).padStart(2,'0');
const isRTL = () => document.documentElement.dir==='rtl';

/* ---------- i18n ---------- */
const enDefaults = {};
$$('[data-i18n]').forEach(el=>{ enDefaults[el.dataset.i18n] ??= el.innerHTML; });
function applyLang(){
  const h = document.documentElement;
  h.lang = lang; h.dir = lang==='he'?'rtl':'ltr';
  $$('[data-i18n]').forEach(el=>{ const k=el.dataset.i18n; el.innerHTML = lang==='he' ? (i18n.he[k] ?? enDefaults[k]) : enDefaults[k]; });
  $('.lang').textContent = lang==='he' ? 'EN' : 'עב';
  document.title = lang==='he' ? 'ספיר פלד — מעצבת גרפית ו-UX/UI' : 'Sapir Peled — Graphic & UX/UI Designer';
  buildPicker(); buildDeck(); buildMarquee(); playPalette();
  if(current!==null) fillProject(current);
}
$('.lang').addEventListener('click',()=>{ lang = lang==='en'?'he':'en'; applyLang(); });
$$('.invert,.m-inv').forEach(b=>b.addEventListener('click',()=>document.documentElement.classList.toggle('light')));

/* ---------- sound: removed at the user's request (2026-12-19) ---------- */
function tick(){}

/* ---------- loader ---------- */
(function(){
  const c = $('.ld-count'); let n = 0; const t0 = performance.now();
  const imgs = projects.filter(p=>p.img).map(p=>{const i=new Image(); i.src=p.img; return i;});
  (function step(t){
    const loaded = imgs.filter(i=>i.complete).length/imgs.length;
    n = Math.min(100, Math.max(n, Math.min((t-t0)/26, loaded*100)));
    c.textContent = String(Math.floor(n)).padStart(3,'0');
    if(n<100 && t-t0<6000) requestAnimationFrame(step);
    else setTimeout(()=>document.body.classList.remove('loading'), 250);
  })(t0);
})();

/* ---------- cursor ---------- */
const cur = $('.cursor'), curLabel = $('.cursor-label');
let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;});
(function loop(){ cx+=(mx-cx)*.22; cy+=(my-cy)*.22; cur.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); })();
function bindCursor(el,label){
  el.addEventListener('pointerenter',()=>{cur.classList.add('big');curLabel.textContent=typeof label==='function'?label():(label||'');});
  el.addEventListener('pointerleave',()=>cur.classList.remove('big'));
}

/* ---------- title ---------- */
$$('[data-split]').forEach(r=>{ r.innerHTML=[...r.textContent].map(c=>`<span class="ch">${c}</span>`).join(''); });
const chars = $$('.title .ch'), slab = $('.slab');
/* name: letters lift and tilt toward the cursor; idle = slow traveling wave; click = bounce */
(function(){
  const st=chars.map(()=>({y:0,r:0,s:1}));
  let mxT=-1e4,myT=-1e4,last=0,kick=0;
  addEventListener('pointermove',e=>{ if(view!=='home'||current!==null) return; mxT=e.clientX; myT=e.clientY; last=performance.now(); });
  $('.title').addEventListener('pointerleave',()=>{ last=0; });
  $('.title').addEventListener('click',()=>{ kick=performance.now(); });
  (function tick(now){
    if(view==='home'&&current===null&&!document.body.classList.contains('np')){
      const active=fine&&now-last<1600;
      chars.forEach((ch,i)=>{
        let ty=0,tr=0,ts=1;
        if(active){
          const r=ch.getBoundingClientRect(), dx=mxT-(r.left+r.width/2), dy=myT-(r.top+r.height/2), k=Math.max(0,1-Math.hypot(dx,dy)/240);
          ty=-k*16; tr=Math.max(-1,Math.min(1,dx/160))*k*-10; ts=1+k*.14;
        }else{
          const k=Math.sin(now/700-i*.6); ty=k*4;
        }
        const kt=(now-kick)/1000; if(kt<1.2){ ty-=Math.sin(Math.max(0,kt-i*.05)*9)*Math.exp(-Math.max(0,kt-i*.05)*3)*18; }
        const s=st[i]; s.y+=(ty-s.y)*.14; s.r+=(tr-s.r)*.14; s.s+=(ts-s.s)*.14;
        ch.style.transform=`translateY(${s.y.toFixed(2)}px) rotate(${s.r.toFixed(2)}deg) scale(${s.s.toFixed(3)})`;
        ch.style.fontVariationSettings='';
      });
    }
    requestAnimationFrame(tick);
  })(performance.now());
})();

/* ---------- type playground ---------- */
const play = $('.play'), glyph = $('.pl-glyph'), cross = $('.pl-cross');
const GLYPHS = ['S','a','P','&','g','R','e','Q','y'];
let gi = 0, wT = 700, dT = 100, wC = 700, dC = 100, px = .5, py = .5, lastMove = 0, colorIdx = 0;
function bestColor(cols){
  const lum = h => { const n=parseInt(h.slice(1),16), r=(n>>16&255)/255, g=(n>>8&255)/255, b=(n&255)/255; return .2126*r+.7152*g+.0722*b; };
  const k = cols.findIndex(c=>{ const l=lum(c); return l>.22 && l<.8; });
  return k<0?0:k;
}
function playPalette(){
  const p = projects[idxOf(target)];
  const cols = p.colors.length ? p.colors : ['#5B213A'];
  $('.pl-sw').innerHTML = cols.map((c,k)=>`<button type="button" style="background:${c}" data-c="${c}" aria-label="${c}" class="${k===colorIdx%cols.length?'on':''}"></button>`).join('');
  $$('.pl-sw button').forEach((b,k)=>b.addEventListener('click',e=>{ e.stopPropagation(); colorIdx=k; setGlyphColor(); }));
  $('.pl-proj').textContent = p[lang].name;
  setGlyphColor();
}
function setGlyphColor(){
  const p = projects[idxOf(target)], cols = p.colors.length ? p.colors : ['#5B213A'];
  const c = cols[colorIdx%cols.length];
  play.style.setProperty('--gc', c); $('#left').style.setProperty('--gc', c);
  $$('.pl-sw button').forEach((b,k)=>b.classList.toggle('on',k===colorIdx%cols.length));
}
const nameEl = $('.title');
const isNP = () => document.body.classList.contains('np');
$('#left').addEventListener('pointermove',e=>{
  if(!isNP()) return;
  const r = play.getBoundingClientRect(), L = $('#left').getBoundingClientRect();
  px = Math.min(1,Math.max(0,(e.clientX-L.left)/L.width)); py = Math.min(1,Math.max(0,(e.clientY-L.top)/L.height));
  lastMove = performance.now();
});
function setNP(on){
  document.body.classList.toggle('np',on);
  $('.pl-cta').innerHTML = on ? 'Back to my name <span>✕</span>' : 'Play with my name <span>↗</span>';
  if(on){ chars.forEach(ch=>ch.style.transform=''); playPalette(); }
  else { nameEl.style.webkitTextStroke=''; nameEl.style.transform=''; nameEl.style.letterSpacing=''; chars.forEach(ch=>{ch.style.webkitTextStroke='';ch.style.paintOrder='';ch.dataset.w=0;}); }
}
$('.pl-cta').addEventListener('click',e=>{ e.stopPropagation(); setNP(!isNP()); });
const nextColour = ()=>{
  const p = projects[idxOf(target)], cols = p.colors.length ? p.colors : ['#5B213A'];
  colorIdx = (colorIdx+1)%cols.length; setGlyphColor();
  nameEl.animate([{opacity:.4,filter:'blur(3px)'},{opacity:1,filter:'blur(0)'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'});
};
play.addEventListener('click',()=>{ if(isNP()) nextColour(); });
nameEl.addEventListener('click',()=>{ if(isNP()) nextColour(); });
bindCursor($('.pl-cta'), '');
(function playLoop(t){
  if(view==='home' && current===null){
    if(t-lastMove>2500){ px = .5+Math.sin(t/1700)*.42; py = .5+Math.cos(t/2300)*.38; }
    wT = 100 + px*800; dT = 125 - py*63;
    wC += (wT-wC)*.12; dC += (dT-dC)*.12;
    // ABeeZee has a single weight: weight = same-color stroke under the fill, width = horizontal stretch
    if(isNP()){
      // whole name: x = overall weight, y = width; each letter also gets its own weight from its distance to the cursor
      const wN = (wC-100)/800, sx = .8 + (dC-62)/63*.42;
      nameEl.style.transform = `scaleX(${sx.toFixed(3)})`;
      nameEl.style.letterSpacing = `${(.02+(sx-1)*.05).toFixed(3)}em`;
      const L = $('#left').getBoundingClientRect(), cxp = L.left+px*L.width, cyp = L.top+py*L.height;
      chars.forEach((ch,i)=>{
        const r = ch.getBoundingClientRect(), d = Math.hypot(cxp-(r.left+r.width/2), cyp-(r.top+r.height/2));
        const k = Math.max(0,1-d/280);                       // 1 near the cursor, 0 far
        const w = (wN-.5)*1.1 + k*1.1;                       // -0.55 .. 1.65  (negative = thinner than regular)
        const prev = +(ch.dataset.w||0), cur = prev+(w-prev)*.15; ch.dataset.w = cur.toFixed(3);
        if(cur>=0){ ch.style.paintOrder='stroke fill'; ch.style.webkitTextStroke=`${(cur*.06).toFixed(3)}em var(--gc)`; }
        else { ch.style.paintOrder='fill stroke'; ch.style.webkitTextStroke=`${(-cur*.035).toFixed(3)}em var(--tint)`; }
      });
    }
    $('.ax-w').textContent = Math.round(wC); $('.ax-d').textContent = Math.round(dC);
    cross.style.left = px*100+'%'; cross.style.top = py*100+'%';
  }
  requestAnimationFrame(playLoop);
})(0);

/* ---------- picker ---------- */
const strip = $('#strip'), pk = $('#picker'), rWork = $('.r-work');
let pos = 0, target = 0, lastIdx = -1;
const wrap = d => { d = ((d % N) + N) % N; return d > N/2 ? d - N : d; };
const idxOf = v => ((Math.round(v) % N) + N) % N;
function media(p, mini){
  if(p.screens) return phoneStage(p, mini?'mini':'');
  return `<img src="${p.img}" alt="${p[lang].name} — ${p[lang].sub}">`;
}
function buildPicker(){
  strip.innerHTML = projects.map((p,i)=>`<div class="shot" data-i="${i}">${media(p,true)}</div>`).join('');
  $('.pk-cat',pk).innerHTML = projects.map(p=>`<span>${p[lang].catS||p[lang].cat}</span>`).join('');
  $('.pk-name',pk).innerHTML = projects.map(p=>`<span>${p[lang].name}</span>`).join('');
  $('.pk-ticks',pk).innerHTML = Array.from({length:9},(_,i)=>`<i class="${i===4?'mid':''}"></i>`).join('');
  lastIdx = -1;
}
function renderPicker(){
  pos += (target-pos)*.1;
  if(Math.abs(target-pos)<.0005) pos = target;
  const H = rWork.clientHeight || innerHeight;
  const shots = strip.children, cats = $('.pk-cat',pk).children, names = $('.pk-name',pk).children;
  for(let i=0;i<N;i++){
    const d = wrap(i-pos), a = Math.min(Math.abs(d),1.6);
    const sc = 1 - Math.min(Math.abs(d),1)*.62;
    shots[i].style.transform = `translateY(calc(-50% + ${d*H*.56}px)) scale(${sc})`;
    shots[i].style.zIndex = 10-Math.round(Math.abs(d)*3);
    shots[i].style.opacity = Math.abs(d)>1.7?0:1;
    shots[i].classList.toggle('on', Math.abs(d)<.5);
    const ty = d*36, op = Math.max(0,1-Math.abs(d)*.5), s2 = 1+Math.max(0,1-Math.abs(d))*(innerWidth<700?.1:.32);
    cats[i].style.transform = names[i].style.transform = `translateY(${ty}px) scale(${s2})`;
    cats[i].style.opacity = names[i].style.opacity = Math.abs(d)>2.4?0:op;
    cats[i].style.transformOrigin = isRTL()?'left center':'right center';
    names[i].style.transformOrigin = isRTL()?'right center':'left center';
  }
  const idx = idxOf(pos);
  if(idx!==lastIdx){ lastIdx = idx; colorIdx = bestColor(projects[idx].colors); $('.pk-idx',pk).textContent = pad(idx+1); $('.pk-year',pk).textContent = projects[idx].year; tick(); playPalette(); }
  const off = (pos-Math.round(pos))*7;
  $$('.pk-ticks i',pk).forEach((t,k)=>t.style.transform=`translateY(${-off}px)`);
  requestAnimationFrame(renderPicker);
}
let wheelAcc = 0, wheelT = 0;
rWork.addEventListener('wheel',e=>{
  e.preventDefault();
  wheelAcc += e.deltaY;
  const now = Date.now();
  if(Math.abs(wheelAcc)>40 && now-wheelT>260){ target += Math.sign(wheelAcc); wheelAcc = 0; wheelT = now; }
},{passive:false});
let dragY=null, dragStartT=0, dragMoved=0;
const coarse = matchMedia('(pointer:coarse)').matches;
rWork.addEventListener('pointerdown',e=>{ if(e.target.closest('.pk-mnav')) return; dragY=e.clientY; dragStartT=target; dragMoved=0; try{rWork.setPointerCapture(e.pointerId);}catch(_){} });
rWork.addEventListener('pointermove',e=>{ if(dragY===null) return; const dy=e.clientY-dragY; dragMoved=Math.abs(dy); target = dragStartT - dy/(rWork.clientHeight*.4); });
rWork.addEventListener('pointercancel',()=>{ dragY=null; target=Math.round(target); });
rWork.addEventListener('pointerup',e=>{
  if(dragY===null) return; dragY=null; target=Math.round(target);
  if(dragMoved<6){
    const r = rWork.getBoundingClientRect(), y = (e.clientY-r.top)/r.height;
    if(y<.25) target-=1; else if(y>.75) target+=1; else openProject(idxOf(target));
  }
});
bindCursor(rWork, ()=>lang==='he'?L.he.open:L.en.open);
$$('.pk-mnav button').forEach(b=>b.addEventListener('click',e=>{ e.stopPropagation(); const d=b.dataset.d; if(d==='open') openProject(idxOf(target)); else target=Math.round(target)+(+d); }));
addEventListener('keydown',e=>{
  if(current!==null){
    if(e.key==='Escape') closeProject();
    if(e.key==='ArrowRight') step(isRTL()?-1:1);
    if(e.key==='ArrowLeft') step(isRTL()?1:-1);
    return;
  }
  if(view!=='home') return;
  if(e.key==='ArrowDown') target+=1;
  if(e.key==='ArrowUp') target-=1;
  if(e.key==='Enter') openProject(idxOf(target));
});

/* ---------- phone mockups (Helm) ---------- */
const phone = (src,alt='') => `<div class="phone${src==='06-support'?' ph-cam':''}"><img src="assets/helm/${src}-soft.webp" alt="${alt}" loading="lazy"><span class="ph-badge"><img class="ph-logo" src="${HELM_LOGO}" alt=""></span></div>`;
function phoneStage(p,mode){
  const s = p.screens;
  return `<div class="stage ${mode||''}"><div class="stage-glow"></div><img class="stage-logo" src="${HELM_LOGO}" alt="">
    <div class="stage-phones">
      <div class="ph ph-l">${phone(s[2][0])}</div>
      <div class="ph ph-c">${phone(s[0][0],'Helm home screen')}</div>
      <div class="ph ph-r">${phone(s[5][0])}</div>
    </div></div>`;
}
function showcase(p){
  const t = L[lang];
  return `<section class="showcase">
    <div class="sc-head"><p class="mono">06 — ${t.inside}</p><h3>${t.insideH}</h3></div>
    <div class="sc-strip">${p.screens.map((x,i)=>`<figure>${phone(x[0],lang==='he'?x[2]:x[1])}<figcaption><span class="mono">${pad(i+1)}</span>${lang==='he'?x[2]:x[1]}</figcaption></figure>`).join('')}</div>
    <div class="sc-ctrl"><button type="button" class="sc-pv" aria-label="Previous screens">←</button><input type="range" class="sc-range" min="0" max="1000" value="0" aria-label="Scroll the screens"><button type="button" class="sc-nx" aria-label="Next screens">→</button></div>
  </section>`;
}


/* ---------- Helm case study ---------- */
const HC = {
  en:{
    brief:'The brief', briefT:'Create a distinct visual identity for HELM, TechSee’s smart home assistance app.<br>The goal was to build a brand that feels reliable, approachable, and innovative, while maintaining a visual connection to TechSee’s<br>existing identity.',
    briefFacts:[['Client','TechSee'],['Product','HELM, home-assistance<br>app (iOS and Android)'],['Scope','Logo, Visual Identity, Typography,<br>Color Palette, App Icon']],
    process:'Process', processT:'From TechSee’s Eye<br>to HELM’s Home',
    steps:[['The TechSee eye','It starts with the parent brand. HELM comes from TechSee’s Home division so the mark begins inside the TechSee logo, with its eye.'],
           ['A quarter turn','The center of the eye is left behind, while its outer contours rotate 90°. What was once an eye becomes an arch: a roof and an upward-pointing arrow.'],
           ['Between two pillars','Framed by two strong pillars, the arrow symbolizes stability, confidence, and smart support - a foundation you can rely on.'],
           ['Three readings','The mark tells three stories: an H for HELM, an upward arrow representing a user experience upgrade, and a house revealed through the negative space below.'],
           ['HELM','HELM’s identity connects TechSee’s original design with the world of smart home support. A familiar symbol transformed into a new identity, bringing together trust, progress, and AI-powered assistance under one roof. The logo reflects our vision of making home support smarter, more accessible, and intuitive.']],
    tap:'Tap a step or let it play',
    lock:'Logo', lockT:'Logo Usage<br>on Backgrounds',
    lockC:['Stacked, on white','Horizontal, on cream #F0EDE6','Horizontal, on navy #16263F'],
    color:'Color', colorT:'A palette from cyan<br>to green', copy:'Click to copy', copied:'Copied',
    cnames:['Helm Green','Signal Cyan','Deep Teal','Night Navy'],
    type:'Typography', typeT:'Exo 2 for character, Montserrat for clarity',
    typeH:'Primary font · Exo 2 Semi Bold', typeB:'Body copy · Montserrat Regular', typeTry:'Help starts with your home.', typeEdit:'Click the line and type your own',
    typeDesc:'The primary typeface, chosen for its balance of open character structure and streamlined design, which infuses expressiveness into the messaging without compromising on legibility or professionalism.',
    store:'On the App Store', storeT:'The identity in the wild', storeD:'HELM by TechSee on the App Store: the mark as the app icon, the store listing and the product screens, all in one system.'
  },
  he:{
    brief:'הבריף', briefT:'זהות ל-Helm, אפליקציית התמיכה הטכנולוגית הביתית של TechSee שמופעלת על ידי Sophie AI. היא הייתה צריכה לשדר אמינות, להתחבר למותג TechSee ולהישאר ברורה גם בגודל אייקון.',
    briefFacts:[['לקוח','TechSee'],['מוצר','Helm, אפליקציית iOS'],['היקף','לוגו, לוקאפים, צבע, טיפוגרפיה, נוכחות בחנות']],
    process:'תהליך', processT:'מהעין של TechSee לבית של Helm',
    steps:[['העין של TechSee','הכול מתחיל ממותג האם. Helm הוא מוצר חדש של TechSee, ולכן הסמל נולד מתוך הלוגו של TechSee, מהעין שלו.'],
           ['רבע סיבוב','האישון נשאר מאחור והעפעפיים מסתובבים ב־90 מעלות. מה שהיה עין הופך לקשת: גג, וחץ שמצביע למעלה.'],
           ['בין שני עמודים','החץ נכנס בין שני עמודים חזקים: היציבות והאמינות של פלטפורמת תמיכה פרימיום.'],
           ['שלוש קריאות','מסתכלים שוב והסמל נקרא בשלוש דרכים: H של Helm, חץ שעולה למעלה, ובית שהחלל השלילי משרטט מתחתיו.'],
           ['Helm','עמודים וסרט בגרדיאנט מטורקיז לירוק, עם טיל כהה בצללים. ילד של TechSee עם בית משלו.']],
    tap:'לוחצים על שלב או נותנים לו לרוץ',
    lock:'לוקאפים', lockT:'סמל אחד, שלוש סביבות',
    lockC:['אנכי, על לבן','אופקי, על שמנת #F0EDE6','אופקי, על נייבי #16263F'],
    color:'צבע', colorT:'פלטה מטורקיז לירוק', copy:'לחיצה להעתקה', copied:'הועתק',
    cnames:['ירוק Helm','טורקיז','טיל עמוק','נייבי לילה'],
    type:'טיפוגרפיה', typeT:'Exo 2 לאופי, Montserrat לבהירות',
    typeH:'ראשי · Exo 2 Semi Bold', typeB:'גוף · Montserrat Regular', typeTry:'Help starts with your home.', typeEdit:'לוחצים על השורה וכותבים משהו משלכם',
    typeDesc:'ל-Exo 2 מבנה פתוח ונקי שמוסיף הבעה בלי לפגוע בקריאות. Montserrat נושא את טקסט הגוף.',
    store:'ב-App Store', storeT:'הזהות בעולם האמיתי', storeD:'הסמל כאייקון האפליקציה, דף החנות ומסכי המוצר, הכול במערכת אחת.'
  }
};
function helmCase(p){
  const t = HC[lang], A = 'assets/helm/';
  const cols = [['#00A959',t.cnames[0]],['#35C0D1',t.cnames[1]],['#015D67',t.cnames[2]],['#16263F',t.cnames[3]]];
  return `<div class="hc">
  <section class="hc-sec hc-brief">
    <p class="mono hc-k">01 — ${t.brief}</p>
    <p class="hc-lead">${t.briefT}</p>
    <dl class="hc-facts">${t.briefFacts.map(([k,v])=>`<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  </section>

  <section class="hc-sec hc-process">
    <p class="mono hc-k">02 — ${t.process}</p>
    <h3 class="hc-h">${t.processT}</h3>
    <div class="build">
      <div class="build-vis hb" aria-hidden="true">
        <div class="eye"><img class="ts-pupil" src="assets/helm/eye-pupil.svg" alt=""><img class="ts-lids" src="assets/helm/eye-lids.svg" alt=""></div>
        <div class="hm">
          <img class="hm-l" src="assets/helm/hm-left.png" alt=""><img class="hm-r" src="assets/helm/hm-right.png" alt="">
          <img class="hm-sh" src="assets/helm/hm-shadow.png" alt=""><img class="hm-a" src="assets/helm/hm-arrow.png" alt=""><img class="hm-f" src="assets/helm/hm-fold.png" alt="">
          <svg class="hb-g" viewBox="0 0 800 800">
            <path class="g-h" d="M689 22 L631 22 L612 26 L593 35 L572 53 L562 67 L554 85 L550 106 L550 719 L554 735 L559 745 L567 755 L594 773 L622 780 L649 778 L677 769 L700 757 L725 738 L743 719 L754 703 L767 672 L771 649 L771 105 L769 92 L764 77 L749 53 L728 35 L714 28 Z M109 21 L83 28 L63 40 L48 55 L35 77 L29 99 L29 653 L34 677 L44 700 L57 719 L81 743 L102 758 L129 771 L160 779 L184 779 L206 773 L228 760 L244 742 L251 722 L251 100 L245 77 L235 59 L218 41 L205 32 L186 24 L171 21 Z"/>
            <path class="g-a" d="M30 447 L27 460 L27 640 L31 663 L70 615 L96 589 L125 564 L388 375 L400 369 L406 369 L418 375 L671 552 L698 575 L728 605 L750 631 L770 659 L774 639 L770 431 L758 414 L735 386 L713 365 L592 277 L448 198 L427 189 L412 186 L394 186 L370 192 L216 276 L110 352 L82 375 L63 395 L36 432 Z"/>
            <path class="g-house" d="M252 474 L252 718 L549 718 L549 468 L412 372 L400 370 L388 376 Z"/>
          </svg>
        </div>
        <span class="mono bv-eq"><b>H</b> + <b>↑</b> = <b>⌂</b></span>
      </div>
      <ol class="build-steps">${t.steps.map(([h,d],i)=>`<li data-s="${i}"><button type="button"><span class="mono">${pad(i+1)}</span><b>${h}</b></button><p>${d}</p><i class="bar"></i></li>`).join('')}</ol>
    </div>
    <p class="mono hc-note">${t.tap}</p>
  </section>

  <section class="hc-sec hc-lock">
    <p class="mono hc-k">03 — ${t.lock}</p>
    <h3 class="hc-h">${t.lockT}</h3>
    <div class="lock-grid">
      <figure class="lk tall"><img src="${A}lock-white.webp" alt="${t.lockC[0]}" loading="lazy"><figcaption class="mono">${t.lockC[0]}</figcaption></figure>
      <figure class="lk"><img src="${A}lock-cream.webp" alt="${t.lockC[1]}" loading="lazy"><figcaption class="mono">${t.lockC[1]}</figcaption></figure>
      <figure class="lk"><img src="${A}lock-navy.webp" alt="${t.lockC[2]}" loading="lazy"><figcaption class="mono">${t.lockC[2]}</figcaption></figure>
    </div>
  </section>

  <section class="hc-sec hc-color">
    <p class="mono hc-k">04 — ${t.color}</p>
    <h3 class="hc-h">${t.colorT}</h3>
    <div class="chips">${cols.map(([c,n])=>`<button type="button" class="chip" data-c="${c}" style="--c:${c}"><span class="mono">${n}</span><b class="mono">${c}</b><em class="mono">${t.copy}</em></button>`).join('')}</div>
    <div class="grad" aria-hidden="true"></div>
  </section>

  <section class="hc-sec hc-type">
    <p class="mono hc-k">05 — ${t.type}</p>
    <h3 class="hc-h">${t.typeT}</h3>
    <div class="spec">
      <div class="spec-a"><span class="mono">${t.typeH}</span><div class="aa exo">Aa</div><div class="glyphs exo"><span style="font-weight:400">PQRSTUVWXYZ</span><br><span style="font-weight:500">abcdefghijklmn</span><br><span style="font-weight:600">pqrstuvwxyz</span><br><span style="font-weight:700">0123456789!?</span></div></div>
      <div class="spec-a"><span class="mono">${t.typeB}</span><div class="aa mont">Aa</div><div class="glyphs mont"><span style="font-weight:400">ABCDEFGHIJKLM</span><br><span style="font-weight:500">pqrstuvwxyz</span><br><span style="font-weight:600">0123456789!?</span></div></div>
    </div>
    <p class="hc-body">${t.typeDesc}</p>
  </section>
</div>`;
}
function helmStore(p){
  return `<div class="hc-cta"><a class="pill dark" href="${p.link}" target="_blank" rel="noopener">${L[lang].store} ↗</a>${p.play?`<a class="pill dark" href="${p.play}" target="_blank" rel="noopener">${L[lang].play} ↗</a>`:''}</div>`;
}
function bindHelm(root){
  /* screens slider: arrows, range bar and drag to scroll sideways */
  (function(){
    const st=$('.sc-strip',root||document); if(!st) return;
    const rg=$('.sc-range',st.parentNode), pv=$('.sc-pv',st.parentNode), nx=$('.sc-nx',st.parentNode);
    const max=()=>Math.max(1,st.scrollWidth-st.clientWidth);
    const step=()=>{const f=st.querySelector('figure');return f?f.getBoundingClientRect().width+28:300;};
    const sync=()=>{ rg.value=Math.round(st.scrollLeft/max()*1000); pv.disabled=st.scrollLeft<4; nx.disabled=st.scrollLeft>max()-4; };
    st.addEventListener('scroll',sync,{passive:true});
    rg.addEventListener('input',()=>{ st.style.scrollSnapType='none'; st.scrollLeft=rg.value/1000*max(); });
    rg.addEventListener('change',()=>{ st.style.scrollSnapType=''; });
    pv.addEventListener('click',()=>st.scrollBy({left:-step(),behavior:'smooth'}));
    nx.addEventListener('click',()=>st.scrollBy({left:step(),behavior:'smooth'}));
    let down=false,x0=0,s0=0;
    st.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse') return; down=true; x0=e.clientX; s0=st.scrollLeft; st.style.scrollSnapType='none'; st.classList.add('drag'); });
    addEventListener('pointermove',e=>{ if(!down) return; st.scrollLeft=s0-(e.clientX-x0); });
    addEventListener('pointerup',()=>{ if(!down) return; down=false; st.style.scrollSnapType=''; st.classList.remove('drag'); });
    [pv,nx].forEach(b=>bindCursor(b,''));
    setTimeout(sync,50);
  })();

  const steps = $$('.build-steps li',root), vis = $$('.bv',root);
  if(!steps.length) return;
  let s = 0, timer = null;
  const show = k => { s = k; steps.forEach((li,i)=>li.classList.toggle('on',i===k)); vis.forEach(v=>v.classList.toggle('on',+v.dataset.s===k)); root.querySelector('.build').dataset.step = k; };
  const bld = root.querySelector('.build'); let done = false, t2 = null;
  const play = () => { if(done) return; clearTimeout(t2); const cb=steps[s]&&steps[s].querySelector('.bar'); if(cb){ cb.style.animation='none'; cb.offsetWidth; cb.style.animation=''; cb.style.animationDuration=k3()+'ms'; } clearInterval(timer); timer = setInterval(()=>{ const n=s+1; if(n>=steps.length-1){ show(steps.length-1); clearInterval(timer); t2=setTimeout(()=>{ done=true; bld.classList.add('done'); }, k3()); } else show(n); }, k3()); };
  function k3(){ return 5500; }
  steps.forEach(li=>{ const b=li.querySelector('.bar'); if(b) b.style.animationDuration=k3()+'ms'; });
  steps.forEach((li,i)=>{ li.querySelector('button').addEventListener('click',()=>{ li.dispatchEvent(new Event('mouseenter')); }); li.addEventListener('mouseenter',()=>{ if(s===i) return; const last=steps.length-1; if(i===last){ clearInterval(timer); clearTimeout(t2); show(i); done=true; bld.classList.add('done'); return; } done=false; bld.classList.remove('done'); show(i); play(); }); });
  show(0);
  const io2 = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ play(); } else clearInterval(timer); }),{root:rProject,threshold:.3});
  io2.observe(root.querySelector('.build'));
  $$('.chip',root).forEach(ch=>ch.addEventListener('click',async()=>{
    try{ await navigator.clipboard.writeText(ch.dataset.c); }catch(_){}
    const em = ch.querySelector('em'); em.textContent = HC[lang].copied; ch.classList.add('done');
    setTimeout(()=>{ em.textContent = HC[lang].copy; ch.classList.remove('done'); },1400);
  }));
  $$('.chip,.build-steps button',root).forEach(el=>bindCursor(el,''));
}


/* ---------- case studies (non-Helm) ---------- */
const CSL = {en:{story:'The story',challenge:'The challenge',people:'Who it’s for',close:'Up close',color:'Color',type:'Typography',out:'Outcome',copy:'Click to copy',copied:'Copied',view:'Click to enlarge'},
             he:{story:'הסיפור',challenge:'האתגר',people:'למי זה מיועד',close:'מקרוב',color:'צבע',type:'טיפוגרפיה',out:'תוצאה',copy:'לחיצה להעתקה',copied:'הועתק',view:'לחיצה להגדלה'}};
const CS = {
  modulart:{ac:'#CA2D61', bg:'#FBF6F8', bg2:'#F3E4EB', ink:'#0B0B0B',
    cols:[['#060909','Gallery black','שחור גלריה'],['#CA2D61','Raspberry','פטל'],['#EFD2E2','Blush','ורוד עדין'],['#FBF8F5','Paper','נייר']],
    type:[['Logo','לוגו','Bauhaus 93',''],['Headlines','כותרות','DM Sans Bold',''],['Details','פרטים','Space Mono','']],
    mod:true, shots:['m1','m2','m3','m4','m5','m6'],
    en:{lead:'The brief: start from one basic shape, turn it into a logo, then build a brand around it. I chose the circle and gave it to Modulart, a contemporary art gallery.',
        facts:[['Project','Design exercise'],['Role','Logo, identity'],['Deliverables','Mark, wordmark, pattern, stationery, merch']],
        chH:'One circle, four quarters, one gallery.', chB:'A gallery is a place where separate works come together into one story. The mark does the same: a single circle is cut into four quarters, and each quarter is turned and placed in a grid. The pieces never touch, yet they read as one square, one work.',
        steps:[['The circle','The base shape of the exercise: whole, calm and complete.'],['Four quarters','The circle is cut into four equal pieces, each one a small work of its own.'],['A quarter turn','The quarters are turned and placed on a 2×2 grid, the way works are hung on a wall.'],['The mark','Color sets the rhythm: gallery black, raspberry and blush, with the MODULART wordmark below.']],
        tap:'Tap a step or let it play',
        logoH:'The logo on every surface', logoC:['On paper','On black','On blush'],
        patH:'A pattern that never repeats', patB:'The same quarter circle becomes a whole visual language. Click any tile to give it a quarter turn, or shuffle the wall.', shuffle:'Shuffle',
        appH:'Applications', appB:'Business cards, letterhead and envelope, mugs, a tote bag, wall signage and an exhibition poster series.',
        quote:'Separate pieces, one work.<br>That’s a gallery, and that’s the logo.',
        shots:['Stationery: letterhead, envelope and cards','Business cards, front and back','Mugs','Tote bag','Gallery wall signage','Exhibition poster series'],
        out:['A mark built from one circle and four quarter turns','A modular pattern made from the same quarter','A full stationery and merch system in three colors']},
    he:{lead:'הבריף: להתחיל מצורת בסיס אחת, להפוך אותה ללוגו ולבנות סביבו מותג. בחרתי בעיגול ונתתי אותו ל-Modulart, גלריה לאמנות עכשווית.',
        facts:[['פרויקט','תרגיל עיצוב'],['תפקיד','לוגו, זהות, יישומים'],['תוצרים','סמל, לוגוטייפ, דוגמה, ניירת, מרצ׳נדייז, שילוט']],
        chH:'עיגול אחד, ארבעה רבעים, גלריה אחת.', chB:'גלריה היא מקום שבו עבודות נפרדות מתחברות לסיפור אחד. הסמל עושה את אותו הדבר: עיגול אחד נחתך לארבעה רבעים, וכל רבע מסתובב ומונח על גריד. החלקים לא נוגעים זה בזה, ובכל זאת נקראים כריבוע אחד, כיצירה אחת.',
        steps:[['העיגול','צורת הבסיס של התרגיל: שלמה, רגועה ומלאה.'],['ארבעה רבעים','העיגול נחתך לארבעה חלקים שווים, וכל אחד מהם הוא יצירה קטנה בפני עצמה.'],['רבע סיבוב','הרבעים מסתובבים ומונחים על גריד של 2×2, כמו עבודות שנתלות על קיר.'],['הסמל','הצבע קובע את הקצב: שחור גלריה, פטל וורוד עדין, עם הלוגוטייפ MODULART מתחת.']],
        tap:'לוחצים על שלב או נותנים לו לרוץ',
        logoH:'הלוגו על כל משטח', logoC:['על נייר','על שחור','על ורוד'],
        patH:'דוגמה שאף פעם לא חוזרת על עצמה', patB:'אותו רבע עיגול הופך לשפה חזותית שלמה. לוחצים על אריח כדי לסובב אותו ברבע, או מערבבים את כל הקיר.', shuffle:'ערבוב',
        appH:'יישומים', appB:'כרטיסי ביקור, נייר מכתבים ומעטפה, ספלים, תיק בד, שילוט לקיר הגלריה וסדרת כרזות לתערוכות.',
        quote:'חלקים נפרדים, יצירה אחת. זו גלריה, וזה הלוגו.',
        shots:['ניירת: נייר מכתבים, מעטפה וכרטיסים','כרטיסי ביקור, חזית וגב','ספלים','תיק בד','שילוט על קיר הגלריה','סדרת כרזות לתערוכות'],
        out:['סמל שנבנה מעיגול אחד וארבעה רבעי סיבוב','דוגמה מודולרית מאותו רבע עיגול','מערכת ניירת ומרצ׳נדייז מלאה בשלושה צבעים']}},
  teena:{ac:'#5B213A', bg:'#F6F2EC', bg2:'#EEEBDD', ink:'#2B1422',
    cols:[['#E5AEA7','Blush','סומק'],['#5B213A','Plum','שזיף'],['#909853','Sage','מרווה'],['#E8EAD8','Cream','קרם']],
    type:[['Hebrew · classic','עברית · קלאסי','Hadassah Friedlaender',''],['Hebrew · playful','עברית · שובב','FtPilKahol',''],['English · luxury','אנגלית · יוקרה','Amandine',''],['English · handwritten','אנגלית · כתב יד','Homemade Apple','Homemade Apple']],
    shots:['t2','cards','hangers','t7'], fig:true,
    secs:[{id:'mood',img:['mood']},{id:'room',img:['amen1','bottles','merch']},{id:'social',img:['social']}],
    en:{lead:"Te'ena is a boutique hotel for food lovers and seekers of deep experiences, set in the quiet desert landscape of southern Israel. It isn’t just a place to sleep: it’s where<br>the land, taste and story meet.",
        facts:[['Year','2025'],['Role','Brand identity,<br>art direction'],['Type','Boutique hotel<br>for foodies']],
        chH:'Food isn’t an extra here. It’s the heart of the story.', chB:'Every stay is a curated culinary journey through the world’s kitchens, Italian, Asian, Mediterranean, French, interpreted through local ingredients from the surroundings. Wild desert herbs grow around the hotel and flow into its kitchen. Every dish connects to the land, carries culture and memory, and every stay becomes a lasting sensory journey long after check-out.',
        people:[['Foodies','Food lovers who travel for taste'],['Couples','Looking for<br>a getaway with added value'],['Creators','<span style="white-space:nowrap">Content creators,</span> chefs and local food makers'],['Explorers','People looking<br>for a new kind<br>of hospitality']],
        secs:{mood:{k:'Moodboard',h:'Desert, figs and slow mornings',b:'Sand textures, cracked earth, figs, dates, coffee and quiet pools:<br>the warm, earthy world the identity grows from.'},
              lang:{k:'Graphic language',h:'Every color is a fig',b:'Blush for softness, emotion and aesthetics. Plum for luxury, strength and mystery. Sage for nature, the local kitchen and herbs. Cream for cleanliness, simplicity, calm and authenticity. Two patterns, fig leaves and whole figs, carry the brand across every surface.',cap:['The palette as figs','Fig-leaf pattern','Fig pattern']},
              logo:{k:'Logo',h:'A name rooted in the land',b:'The name: a biblical fruit, rooted and local. The fig leaf: a sense of calm and vacation. Warm brown: a connection to the earth. The Hebrew tagline is a wordplay on a vacation that stays in your memory, and in your taste.',cap:['The logo explained','Black and white, color with and without tagline']},
              room:{k:'In the room',h:'Merchandise',b:'From the welcome kit to the water bottle, the patterns move into the room itself: toiletries, bottles and staff merch.',cap:['Toiletries','Water bottles','T-shirt and phone case']},
              social:{k:'Social media',h:'Beyond the Ordinary',b:'Every post tells its own story with its own concept: bread that becomes a pair of slippers, a coffee cup that turns into a pool, croissants gathered into a bouquet. Familiar food, seen differently, just as the hotel invites guests to experience it.',bOld:'Instagram posts that turn breakfast into a story: an experience that begins with the first step, a morning coffee you won’t want to leave, and doing things differently from the very first second.',cap:['Instagram posts']}},
        tn:{pilK:'Three pillars',pilH:'Not a stop on the way<br>to the vacation.<br>It is the vacation.',
            pil:[['Culinary journey','A world-spanning journey that goes deeper with every plate.','figleaf'],['True quality','Local ingredients, premium linen and handmade serveware.','jug'],['High aesthetics','Clean, natural design that creates quiet and sharpens the senses.','leaf']],
            vision:'On every stay, a different journey waits on the plate. Food isn’t just part of the vacation. It’s the reason to go.', visionBy:'Te’ena brand vision',
            anaK:'Anatomy',anaH:'Four ideas in one mark',ana:[['The name','A biblical fruit, rooted and local'],['The leaf','Calm, ease and freedom'],['Warm brown','A connection to the earth'],['The tagline','A wordplay: an experience that stays in memory, and in taste']],
            colK:'Color',colH:'A palette picked from the fruit itself',colB:'The process began with a photo of a real fig. With the eyedropper I sampled its hidden tones one by one, from the deep skin through the flesh to the soft cream inside. The result is warm, earthy and quietly luxurious.',
            colM:['Softness, emotion, aesthetics','Luxury, strength, mystery','Nature, herbs, the local kitchen','Cleanliness, calm, authenticity'],
            elK:'Elements',elH:'Organic minimalism',elB:'Illustrations and soft amorphous silhouettes of the local raw ingredients: fig and fig leaf, pomegranate, wild desert olives and traditional clay jugs. No hard outlines, just visual quiet that lets the guest focus on the essence.',
            typeRoles:['Leading font, headlines. Classic serif with a traditional scent: stability, roots, quiet luxury.','Accent font. Wide, round letters that break the formality.','Leading font, headlines. Light, open sans serif: modern, airy, international.','Accent font. Free handwriting, like a quick note: menus, chef notes, personal touches.']},
        steps:[['The fruit','A biblical fruit, rooted and local. The name says where the hotel comes from before it says anything else.'],['The leaf','The fig leaf brings shade, calm and a sense of a real vacation. It becomes the heart of the mark.'],['The letters','Warm, earthy brown letters hold the leaf between them, the way the hotel holds its guests in the desert.'],['The tagline','A handwritten wordplay: a vacation that stays in your memory, and in your taste.']],
        tap:'Tap a step or let it play',
        logoH:'The logo on every surface', logoC:['On paper','On plum','English version'], varC:'Official versions: black and white, color with and without the tagline',
        patH:'Figs and leaves', patB:'Blush for softness, plum for luxury, sage for the local kitchen and herbs, cream for calm and authenticity. The fig and the leaf become two patterns for linen, packaging and walls.', ways:['Figs','Leaves','Together'], patTip:'Switch the colorway, move over the pattern, click a fig to turn it',
        appH:'Brand in use', appH2:'Hotel Stationery', appB:'Stationery, business cards, packaging and a poster series for the kitchen’s seasonal evenings, all speaking the same warm language.',
        quote:'At Te’ena, food isn’t an addition to the experience. It’s the heart of the story.',
        shots:['Stationery: letterhead, envelope and business cards','Business cards','Branded door hangers','Seasonal kitchen evenings, poster series'],
        out:['Culinary experience: a different journey on every plate','Quality: from the bed linen to the plate, every detail chosen with care','Aesthetics: clean, natural and inspiring design']},
    he:{lead:'מלון תאנה הוא מלון בוטיק ייחודי לאוהבי קולינריה ולחובבי חוויות עומק, הממוקם בדרום הארץ, בלב נוף מדברי עוצמתי ושקט. המלון אינו רק מקום לינה, אלא מרחב של חיבור בין אדמה, טעם וסיפור.',
        facts:[['שנה','2025'],['תפקיד','זהות מותגית, ניהול אמנותי'],['סוג','מלון בוטיק לפודיז']],
        chH:'האוכל הוא לא תוספת לחוויה. הוא לב הסיפור.', chB:'כל שהות במלון היא מסע קולינרי מתוכנן, החוגג מטבחים מרחבי העולם, איטלקי, אסייתי, ים תיכוני, צרפתי ועוד, דרך פרשנות מקומית הנשענת על חומרי גלם מהסביבה הקרובה. סביב המלון גדלים גידולי תבלין מדבריים טבעיים שמשתלבים במטבח. כל מנה מחוברת לאדמה, כל טעם נושא עמו תרבות וזיכרון, וכל אירוח הוא מסע רב חושי שנשאר הרבה אחרי הצ׳ק־אאוט.',
        people:[['חובבי אוכל','פודיז שנוסעים בשביל הטעם'],['זוגות','שמחפשים חופשה עם ערך מוסף'],['יוצרים','אנשי תוכן, שפים ויצרני אוכל מקומי'],['מגלים','אנשים שמחפשים חוויית אירוח חדשנית']],
        secs:{mood:{k:'לוח השראה',h:'מדבר, תאנים ובקרים איטיים',b:'מרקמי חול, אדמה סדוקה, תאנים, תמרים, קפה ובריכות שקטות: העולם החם והאדמתי שממנו הזהות צומחת.'},
              lang:{k:'שפה גרפית',h:'כל צבע הוא תאנה',b:'סומק לרוך, רגש ואסתטיקה. שזיף ליוקרה, עוצמה ומסתורין. מרווה לחיבור לטבע, למטבח המקומי ולעשבי התיבול. קרם לניקיון, פשטות, רוגע ואותנטיות. שתי דוגמאות, עלי תאנה ותאנים שלמות, נושאות את המותג על כל משטח.',cap:['הפלטה כתאנים','דוגמת עלי תאנה','דוגמת תאנים']},
              logo:{k:'לוגו',h:'שם שמחובר לאדמה',b:'השם: פרי מקראי, שורשי ומקומי. עלה התאנה: תחושת שלווה וחופש. צבע חום: חיבור לאדמה ושורשיות. הסלוגן "חופשה שנשארת בזיכרון" הוא משחק מילים שמדגיש שהחוויה נשארת בזיכרון וגם בטעם.',cap:['הסבר הלוגו','שחור לבן, צבעוני עם טג ליין ובלי']},
              room:{k:'בחדר',h:'מרצ׳נדייז',b:'מערכת קבלת הפנים ועד בקבוק המים, הדוגמאות נכנסות לתוך החדר עצמו: מוצרי טואלטיקה, בקבוקים ומרצ׳נדייז לצוות.',cap:['מוצרי טואלטיקה','בקבוקי מים','חולצה וכיסוי לטלפון']},
              social:{k:'רשתות חברתיות',h:'מעבר לרגיל',b:'כל פוסט מספר סיפור אחר בקונספט משלו: לחם שהופך לזוג נעלי בית, כוס קפה שהופכת לבריכה וקרואסונים שנאספים לזר. אוכל מוכר במבט אחר, בדיוק כמו שהמלון מזמין את האורחים לחוות אותו.',bOld:'פוסטים לאינסטגרם שהופכים ארוחת בוקר לסיפור: חוויה שמתחילה מהצעד הראשון, קפה של בוקר שלא תרצו לצאת ממנו, ועושים את זה אחרת כבר מהשנייה הראשונה.',cap:['פוסטים לאינסטגרם']}},
        tn:{pilK:'שלושה עמודי תווך',pilH:'מלון תאנה הוא לא מקום לעצור בו בדרך לחופשה. הוא החופשה עצמה.',
            pil:[['חוויה קולינרית','מסלול שלם וחובק עולם, המזמין את האורח למסע עמוק ומפתיע בכל צלחת.','figleaf'],['איכות ללא פשרות','חומרי גלם מקומיים, מצעי פרימיום וכלי הגשה בעבודת יד.','jug'],['אסתטיקה גבוהה','עיצוב נקי, טבעי ומעורר השראה, המייצר שקט ויזואלי ומחדד את החושים.','leaf']],
            vision:'בכל לינה מחכה לאורחים מסע אחר בצלחת. האוכל הוא לא רק חלק מהחופשה, הוא הסיבה לצאת אליה.', visionBy:'חזון המותג תאנה',
            anaK:'רכיבי הלוגו',anaH:'ארבעה רעיונות בסמל אחד',ana:[['השם','פרי מקראי, שורשי ומקומי'],['עלה התאנה','שלווה, נינוחות וחופש'],['צבע חום','חיבור לאדמה ולמקומיות'],['הסלוגן','משחק מילים: חוויה שנשארת בזיכרון ובטעם']],
            colK:'צבע',colH:'פלטה שנדגמה מהפרי עצמו',colB:'תהליך העיצוב החל ברגע של השראה אורגנית: צילמתי פרי תאנה והעליתי אותו למחשב. בעזרת כלי הפיפטה דגמתי אחד־אחד את הגוונים החבויים בפרי, מהקליפה העמוקה, דרך בשר הפרי ועד לניואנסים הרכים של הקרם שבתוכו. התוצאה: פלטה חמה, ארצית ואסתטית, של רוגע, שורשיות ויוקרה שקטה.',
            colM:['רוך, רגש, אסתטיקה','יוקרה, עוצמה, מסתורין','טבע, עשבי תיבול, המטבח המקומי','ניקיון, רוגע, אותנטיות'],
            elK:'אלמנטים',elH:'מינימליזם אורגני',elB:'איורים, צלליות וצורות אמורפיות מרוככות של חומרי הגלם המרכזיים: פרי ועלה התאנה, הרימון, זיתי הבר המדבריים וכדי החימר המסורתיים. בלי קווי מתאר נוקשים, רק שקט ויזואלי שמאפשר לאורח להתמקד במהות.',
            typeRoles:['פונט מוביל לכותרות. סריף קלאסי עם ניחוח מסורתי: יציבות, שורשיות ויוקרה שקטה.','פונט משלים לדגשים. אותיות רחבות ועגולות ששוברות את הרשמיות.','פונט מוביל לכותרות. סן־סריף דק ופתוח: מודרני, אוורירי ובינלאומי.','פונט משלים לדגשים. כתב יד חופשי כמו פתק מהיר: תפריטים, הערות שף ונגיעות אישיות.']},
        steps:[['הפרי','פרי מקראי, שורשי ומקומי. השם מספר מאיפה המלון בא עוד לפני שהוא אומר משהו אחר.'],['העלה','עלה התאנה מביא צל, שלווה ותחושה של חופש אמיתי. הוא הופך ללב של הסמל.'],['האותיות','אותיות בחום אדמתי מחזיקות את העלה ביניהן, כמו שהמלון מחזיק את האורחים שלו בלב המדבר.'],['הסלוגן','משחק מילים בכתב יד: חופשה שנשארת בזיכרון, וגם בטעם.']],
        tap:'לוחצים על שלב או נותנים לו לרוץ',
        logoH:'הלוגו על כל משטח', logoC:['על נייר','על שזיף','גרסה באנגלית'], varC:'הגרסאות הרשמיות: שחור לבן, צבעוני עם טג ליין ובלי',
        patH:'תאנים ועלים', patB:'סומק לרוך, שזיף ליוקרה, מרווה למטבח המקומי ולעשבי התיבול, קרם לרוגע ולאותנטיות. התאנה והעלה הופכים לשתי דוגמאות למצעים, לאריזות ולקירות.', ways:['תאנים','עלים','ביחד'], patTip:'מחליפים צבעוניות, עוברים עם העכבר על הדוגמה, לוחצים על תאנה כדי לסובב אותה',
        appH:'המותג בשימוש', appH2:'Hotel Stationery', appB:'ניירת, כרטיסי ביקור, אריזות וסדרת כרזות לערבים העונתיים של המטבח, כולם מדברים באותה שפה חמה.',
        quote:'במלון תאנה, האוכל הוא לא התוספת לחוויה, הוא לב הסיפור.',
        shots:['ניירת: נייר מכתבים, מעטפה וכרטיסי ביקור','כרטיסי ביקור','תלי דלת ממותגים','ערבי המטבח העונתיים, סדרת כרזות'],
        out:['חוויה קולינרית: בכל לינה מחכה מסע אחר בצלחת','איכות: מהמצעים ועד הצלחת, כל פרט נבחר בקפידה','אסתטיקה: עיצוב נקי, טבעי ומעורר השראה']}},
  oasis:{ac:'#44649D', bg:'#F3F5FB', bg2:'#E6EBF6', ink:'#14202C',
    cols:[['#2A3E62','Deep navy','כחול עמוק'],['#44649D','Accent','הדגשה'],['#A5BEEA','Sky','שמיים'],['#CBCFE3','Periwinkle','פריווינקל'],['#EAEDFF','Mist','ערפל']],
    type:[['Interface · Hebrew & English','ממשק · עברית ואנגלית','Ploni ML v2 AAA','']], typeW:['Black','UltraBold','Bold','DemiBold','Medium','Regular','Light','UltraLight'],
    persona:{img:'maya',en:['Maya Bandel, 27','Shift manager','<span class="ql">“I need to see at a glance what’s</span><span class="ql">happening today, otherwise I drown</span><span class="ql">in the small details.”</span>'],he:['מאיה בנדל, 27','מנהלת משמרת','“אני צריכה לראות במבט אחד מה בוער היום, אחרת אני טובעת בפרטים הקטנים.”']},
    shots:['proto','dash','staff','wire'], noGal:true,
    icons:['night','morning','day','alert','calendar','hours','search','team','staff','notify','help','more','language','add','rooms','departments','filter','settings','hotel','checkin','logout'],
    secs:[{id:'why',rows:true},{id:'goals',nums:true},{id:'sol',run:true},{id:'icons',icons:true,late:true},{id:'wire',img:['wire']},{id:'dash',img:['dash']},{id:'staff',img:['staff']}],
    en:{typeB:'The font strikes a precise balance between luxury, calm and high readability. Its clean, modern letterforms convey balance and tranquility, core values of the system’s identity. It allows a precise typographic hierarchy between headings, body text and descriptions, and works in both Hebrew and English, reinforcing a clean, calm design language with a sense of natural luxury that is pleasant to the eye.',
        lead:'Urban Oasis was built to answer the real needs of a hotel shift manager: managing people, tasks and a dynamic day in a simple, clear way. The goal is full control over the shift, staff allocation, real-time problem solving and quick decisions, all inside a calm, clean interface.',
        facts:[['Year','2025'],['Role','UX/UI design'],['Platform','Desktop system']],
        chH:'One system for the whole shift.', chB:'A hotel shift never stands still. Guests check in and out, rooms change status by the minute, and reception, housekeeping, maintenance and the spa all need the same manager at once. The information was scattered across notebooks, WhatsApp groups and several screens that didn’t talk to each other.<br><br>The challenge was to bring all of it into one place: team management (who’s working, where, key notes), real-time tasks, shift allocation and issue reports, around a clear central dashboard that the manager opens at the start of every day, and that stays calm even when the lobby isn’t.',
        pB:'Maya is a new department shift manager, responsible for running the shift, welcoming guests, coordinating between hotel departments, solving problems in real time and keeping the atmosphere positive.<br>She needs a system that works fast and clearly, especially at busy hours or when something unexpected comes up.',
        secs:{why:{k:'The challenges',h:'Where the old way broke down',probs:['Notes, rooms, tasks and alerts all shouted at once, with no order or priority.','Reception, housekeeping, maintenance and the spa lived in separate places, with no shared view.','Too many screens and hidden menus: simple actions took several clicks.'],three:[['Information overload','A clear hierarchy, with information split into categories and sub-categories and intuitive icons that put the user at ease.'],['Many departments','A new, clear structure with a different color per department, and clear menus that keep things tidy and navigation intuitive.'],['Complex navigation','One simple navigation menu, shortcuts to key pages, a search bar, and clear action buttons and icons.']]},
              goals:{k:'Goals',h:'What the system had to achieve',three:[['Order','Organized shift management for the person running it.'],['Early warning','Spot problems in the first minutes of a shift.'],['One calm place','Tasks, staff, hours and notes in one focused interface.']]},
              sol:{k:'Our solutions',h:'Built around Maya’s day',list:['Full real-time control<br>of the shift','Time saved','Fast response under pressure, using priorities','Smooth coordination between departments','All information in one place','Live team management']},
              icons:{k:'Icons',h:'An icon for every action in the shift',b:'One consistent set for shifts, rooms, staff and alerts, so each action reads at a glance in Hebrew or English.',names:['Night','Morning','Day','Warning','Calendar','Hours','Search','Team','Staff','Alerts','Help','More','Language','Add','Rooms','Departments','Filter','Settings','Hotel','Check-in','Log out']},
              wire:{k:'Wireframes',h:'From paper to structure',cap:['Sketches and low-fidelity wireframes']},
              dash:{k:'Central dashboard',h:'The whole shift on one screen',b:'Reception team by shift, live shift notes, room overview by floor with status alerts,<br>and a color-coded task board with filters, owners and due times.',cap:['The central dashboard, annotated']},
              staff:{k:'Staff page',h:'Who’s on, where, and when',b:'A staff list with role, station and notes per employee, filters by department,<br>and a monthly calendar of morning, evening and night shifts.',cap:['Staff management, annotated']},
              proto:{k:'Prototype',h:'The working system',cap:['The high-fidelity prototype']}},
        quote:'One screen, no chaos.',
        out:['All shift information in one interface','Issues surface in the first minutes of a shift','Departments color-coded for reading at a glance']},
    he:{typeB:'הפונט משיג איזון מדויק בין יוקרה, רוגע וקריאות גבוהה. האותיות הנקיות והמודרניות משדרות איזון ושלווה, ערכים מרכזיים בזהות של המערכת. הוא מאפשר היררכיה טיפוגרפית מדויקת בין כותרות, טקסט גוף ותיאורים, ומתאים גם לעברית וגם לאנגלית. כך הוא מחזק שפה עיצובית נקייה ורגועה, עם תחושה של יוקרה טבעית שנעימה לעין.',
        lead:'מערכת Urban Oasis נבנתה כמענה לצורך ממשי של מנהלת משמרת במלון: לנהל כוח אדם, משימות ודינמיקה יומיומית בצורה פשוטה וברורה. מטרת המערכת היא לאפשר שליטה מלאה במשמרת, הקצאת עובדים, פתרון בעיות בזמן אמת ויכולת קבלת החלטות מהירה, הכול בתוך ממשק רגוע ונקי.',
        facts:[['שנה','2025'],['תפקיד','עיצוב חוויית משתמש וממשק'],['פלטפורמה','מערכת לדסקטופ']],
        chH:'מערכת אחת לכל המשמרת.', chB:'משמרת במלון אף פעם לא עומדת במקום. אורחים נכנסים ויוצאים, חדרים משנים סטטוס כל דקה, והקבלה, משק הבית, האחזקה והספא צריכים את אותה מנהלת משמרת באותו רגע. המידע היה מפוזר בין מחברות, קבוצות וואטסאפ וכמה מסכים שלא מדברים זה עם זה.<br><br>האתגר היה לרכז הכול במקום אחד: ניהול צוות (מי עובד, איפה, הערות חשובות), משימות בזמן אמת, חלוקת משמרות ומידע על תקלות, סביב דשבורד מרכזי וברור שנפתח בתחילת כל יום, ונשאר רגוע גם כשהלובי לא.',
        pB:'מאיה היא מנהלת משמרת יחסית חדשה, שאחראית על ניהול השוטף של המשמרת, קבלת אורחים, תיאום בין מחלקות המלון, פתרון בעיות בזמן אמת ושמירה על אווירה חיובית ונעימה בלובי ובצוות. היא צריכה שהכול יעבוד בצורה זורמת וברורה, במיוחד בשעות עומס או כשצצות בעיות בלתי צפויות.',
        secs:{why:{k:'האתגרים',h:'איפה הדרך הישנה נשברה',probs:['הערות, חדרים, משימות והתראות צעקו בבת אחת, בלי סדר ובלי תעדוף.','קבלה, משק בית, אחזקה וספא ישבו כל אחד במקום אחר, בלי תמונה משותפת.','יותר מדי מסכים ותפריטים נסתרים: פעולות פשוטות דרשו כמה קליקים.'],three:[['ריבוי מידע','היררכיית מידע ברורה, חלוקה לקטגוריות ותתי קטגוריות, ושימוש באייקונים ויזואליים שמניחים את המשתמש ומפחיתים עומס.'],['ריבוי מחלקות','ארגון מחדש במבנה מאוחד וברור, צבעוניות שונה לכל תחום, ותפריטים ברורים שמכילים חלוקה הגיונית ומאפשרים ניווט אינטואיטיבי.'],['ניווט מסורבל','תפריט ניווט אחיד ופשוט, קיצורי דרך לדפים חשובים, סרגל חיפוש, כפתורי פעולה ברורים וסימנים ויזואליים.']]},
              goals:{k:'המטרות',h:'מה המערכת הייתה צריכה להשיג',three:[['סדר וארגון','ניהול משמרות מסודר שמקל על האחראי משמרת.'],['זיהוי בעיות מוקדם','זיהוי בעיות כבר בדקות הראשונות של המשמרת.'],['ממשק אחד מרוכז ונוח','משימות, עובדים, שעות והערות בממשק אחד מרוכז.']]},
              sol:{k:'הפתרונות שלנו',h:'נבנה סביב היום של מאיה',list:['שליטה מלאה<br>במשמרת בזמן אמת','חיסכון בזמן','תגובה מהירה בעומס באמצעות תעדוף','תיאום חלק ושוטף בין המחלקות','כל המידע במקום אחד','ניהול הצוות בזמן אמת']},
              icons:{k:'אייקונים',h:'אייקון לכל פעולה במשמרת',b:'סט אחד ועקבי למשמרות, חדרים, צוות והתראות, כך שכל פעולה נקראת במבט אחד, בעברית ובאנגלית.',names:['לילה','בוקר','יום','אזהרה','לוח שנה','שעות','חיפוש','צוות','עובדים','התראות','עזרה','עוד','שפה','הוספה','חדרים','מחלקות','סינון','הגדרות','מלון','צ׳ק־אין','יציאה']},
              wire:{k:'Wireframes',h:'מהנייר למבנה',cap:['סקיצות ו-wireframes']},
              dash:{k:'דשבורד מרכזי',h:'כל המשמרת במסך אחד',b:'צוות הקבלה לפי משמרת, הערות בזמן המשמרת, סקירת חדרים לפי קומה עם התראות סטטוס, ולוח משימות בקוד צבע עם פילטרים, אחראים ושעות יעד.',cap:['הדשבורד המרכזי, עם הסברים']},
              staff:{k:'עמוד צוות',h:'מי במשמרת, איפה ומתי',b:'רשימת עובדים עם תפקיד, עמדה והערות לכל עובד, סינון לפי מחלקה, ולוח שנה חודשי של משמרות בוקר, ערב ולילה.',cap:['ניהול צוות, עם הסברים']},
              proto:{k:'Prototype',h:'המערכת בפעולה',cap:['הפרוטוטייפ']}},
        quote:'מסך אחד, בלי כאוס.',
        out:['כל מידע המשמרת מאוחד בממשק אחד','תקלות עולות בדקות הראשונות של המשמרת','מחלקות מקודדות בצבע לקריאה במבט אחד']}},
  yoga:{ac:'#004238', bg:'#F4F2EC', bg2:'#E8EEF2', ink:'#16263A',
    cols:[['#004238','Forest','ירוק יער'],['#A68A6B','Clay','חימר'],['#FFFFFF','White','לבן']],
    cols2:[['#B2B39D','Sage','מרווה'],['#FADC8D','Sun','שמש'],['#CFE1E5','Mist','ערפל']],
    type:[['Headings','כותרות','Index DL v1 AAA',''],['Body','גוף','Ploni ML v2 AAA',''],['Logo','לוגו','Cedarville Cursive','Cedarville Cursive']],
    people:{en:[['Gil Nagar, 25','Recently discharged','A combat veteran coping with post-trauma. Wants to find classes in his community or join a support group.'],['Yael Keren, 32','Yoga instructor','Wants to specialize<br>in trauma therapy.<br>Her goal: check dates, sign up for the program, and register.'],['Ran Gross, 50','Community supporter','Looking for organizations with added value and social impact he can donate to. Wants to donate or start a partnership.']],
            he:[['גיל נגר, 25','לוחם משוחרר','מתמודד עם פוסט טראומה. מטרתו באתר: למצוא שיעורים בקהילה או להצטרף לקבוצת תמיכה.'],['יעל קרן, 32','מורה ליוגה','מדריכת יוגה שמעוניינת להתמקצע בטיפול בטראומות. מטרתה באתר: לבדוק מועדים, להתרשם מהתכנית ולהירשם.'],['רן גרוס, 50','תומך ביוזמות קהילתיות','מחפש עמותות בעלי ערך מוסף ובעלי השפעה שיוכל לתרום להם. מטרתו באתר: לתרום או ליצור שיתוף פעולה.']]},
    shots:['hero','proto'], noGal:true,
    secs:[{id:'prog'},{id:'old',img:['old']},{id:'goals',three:true},{id:'map',img:['sitemap']},{id:'mood',img:['mood']},{id:'lang',img:['palette','icons']},{id:'logo',img:['logo']},{id:'merch',img:['merch-1','merch-2','merch-3','merch-4']},{id:'site',img:['hero','proto']}],
    en:{lead:'Brothers in Yoga has operated since 2022 to give discharged soldiers<br>and combat veterans tools for coping with emotional distress and post-trauma, through guided, therapeutic yoga adapted to people after military service. It focuses on connecting body and mind, yoga as a way of life,<br>a safe and inviting space, and a supportive community that stays with them through healing.',
        facts:[['Year','2025'],['Role','UX/UI design,<br>art direction'],['Scope','Website, logo,<br>visual language']],
        chH:'An organization about calm and trust, on a site that felt neither.', chB:'Three main problems on the existing site: an inconsistent user experience, information that was hard to find, and a visual language that didn’t match the organization.',
        pB:'One site had to serve all three without making any of them work for it.',
        secs:{prog:{k:'Programs',h:'Five ways onto the mat',cards:[['The Journey','The flagship: 8–10 group sessions of breath, body and community.'],['Community classes','Weekly yoga in community centers nationwide.'],['Instructor training','Teaching yoga teachers to work with trauma.'],['Personal support','1:1 sessions with certified instructors.'],['Community events','Breathing workshops, awareness days, gatherings.']]},
              old:{k:'The current site',h:'Where we started',b:'Inconsistent UX, hard-to-find information and a dated visual language.',cap:['The previous website']},
              goals:{k:'Site goals',h:'What the new site had to do',three:[['Grow donations','Make it easy and inviting to give.'],['Raise awareness','Tell the organization’s story clearly.'],['Simple registration','A short path to classes and programs.']]},
              map:{k:'Sitemap',h:'Before and after',b:'A tangled structure became a clear tree with fewer, better-named paths.',cap:['Sitemap, before and after']},
              mood:{k:'Moodboard',h:'Soft, natural and grounded',cap:['Moodboard']},
              lang:{k:'Graphic language',h:'Color, icons and a sun pattern',b:'Forest green for nature, clay for warmth and humanity, soft blues for calm, and a sun-flower pattern taken from the new mark.',cap:['Palette','Icons and pattern']},
              logo:{k:'New logo',h:'Two brothers, looking up',b:'Two figures in downward dog, looking up: openness, breath and resilience. The flower radiates light, healing and growth. White stands for a safe, therapeutic space, dark green for nature, and warm tones for warmth and humanity. Cedarville Cursive adds a soft, personal touch.',cap:['The new logo']},
              merch:{k:'Merchandise',h:'The brand, off the screen',b:'The things a class actually uses. The mat and the tote carry the sun pattern; the bottle and the tee carry the mark.',cap:['Yoga mat','Tote bag','Water bottle','T-shirt']},
              site:{k:'The result',h:'The site, after the redesign',cap:['The homepage on desktop','The homepage hero']}},
        quote:'A space for breath, movement and healing through yoga.',
        out:['Three visitor paths served by one clear structure','A simpler path to registration and donations','A new mark and a calmer visual language']},
    he:{lead:'עמותת אחים ליוגה פועלת מאז 2022 ומטרתה לספק כלים להתמודדות עם מצוקה נפשית ופוסט־טראומה באמצעות תרגול יוגה בשיטה טיפולית, מונחית ומותאמת לחיילים משוחררים וללוחמים שנפגעו נפשית בעקבות שירותם הצבאי.<br>העמותה שמה דגש על חיבור בין גוף לנפש, על יוגה כדרך חיים, על מרחב מוגן ומאפשר, ועל בניית קהילה תומכת שמלווה את הלוחמים לאורך תהליך ההחלמה.',
        facts:[['שנה','2025'],['תפקיד','עיצוב חוויית משתמש וממשק, ניהול אמנותי'],['היקף','אתר, לוגו, שפה חזותית']],
        chH:'עמותה שכולה רוגע ואמון, באתר שלא שידר אף אחד מהם.', chB:'שלוש בעיות עיקריות באתר הקיים: חוויית משתמש לא אחידה, קושי במציאת מידע, ושפה ויזואלית מיושנת.',
        pB:'אתר אחד היה צריך לשרת את שלושתם בלי שאף אחד מהם יצטרך להתאמץ.',
        secs:{prog:{k:'תכניות מרכזיות',h:'חמש דרכים לעלות על המזרן',cards:[['מסע לחיים','תכנית הדגל: 8–10 מפגשים קבוצתיים של נשימה, גוף וקהילה.'],['שיעורים בקהילה','יוגה שבועית במתנ״סים ברחבי הארץ.'],['הכשרת מורים','הכשרת מורי יוגה לעבודה עם טראומה.'],['ליווי אישי','מפגשי 1:1 עם מדריכים מוסמכים.'],['אירועי קהילה','סדנאות נשימה, ימי מודעות וכנסים.']]},
              old:{k:'האתר הנוכחי',h:'מאיפה התחלנו',b:'חוויית משתמש לא אחידה, קושי במציאת מידע ושפה ויזואלית מיושנת.',cap:['האתר הקודם']},
              goals:{k:'מטרות האתר',h:'מה האתר החדש היה צריך לעשות',three:[['להגדיל תרומות ותמיכה','לתת דרך קלה ומזמינה לתרום.'],['להעלות מודעות לעמותה','לספר את הסיפור של העמותה בבהירות.'],['לאפשר הרשמה פשוטה','דרך קצרה לשיעורים ולתכניות.']]},
              map:{k:'מפת אתר',h:'לפני ואחרי',b:'מבנה סבוך הפך לעץ ברור, עם פחות מסלולים ושמות ברורים יותר.',cap:['מפת אתר, לפני ואחרי']},
              mood:{k:'לוח השראה',h:'רך, טבעי ומקורקע',cap:['לוח השראה']},
              lang:{k:'שפה גרפית',h:'צבע, אייקונים ודוגמת שמש',b:'ירוק כהה לחיבור לטבע, חום לחום ואנושיות, כחולים רכים לרוגע, ודוגמת פרח־שמש שנלקחה מהסימן החדש.',cap:['פלטה','אייקונים ודוגמה']},
              logo:{k:'לוגו חדש',h:'שני אחים, מביטים למעלה',b:'שתי דמויות אחים בתנוחת כלב מביט מעלה: פתיחות, נשימה וחוסן. הפרח משדר אור, ריפוי וצמיחה. לבן: מרחב טיפולי בטוח. ירוק כהה: חיבור לטבע. חום: חום ואנושיות. פונט Cedarville Cursive מוסיף טאץ׳ רך ואישי.',cap:['הלוגו החדש']},
              merch:{k:'מרצ׳נדייז',h:'המותג, מחוץ למסך',b:'החפצים שמלווים כל שיעור. המזרן ותיק הבד נושאים את דוגמת השמש, והבקבוק והחולצה את הלוגו.',cap:['מזרן יוגה','תיק בד','בקבוק מים','חולצה']},
              site:{k:'התוצאה',h:'איך האתר נראה אחרי השינוי',cap:['דף הבית בדסקטופ','פתיח דף הבית']}},
        quote:'מרחב של נשימה, תנועה והחלמה דרך יוגה.',
        out:['שלושה מסלולי מבקרים במבנה אחד וברור','דרך קצרה יותר להרשמה ולתרומה','סימן חדש ושפה חזותית רגועה יותר']}},
  tarbut:{ac:'#421047', bg:'#FBF6F7', bg2:'#F4E6EE', ink:'#2A0B2E',
    cols:[['#421047','Plum','שזיף'],['#F4D8E9','Blush','סומק'],['#F8F1E5','Sand','חול'],['#87CCA8','Mint','מנטה'],['#FFFFFF','White','לבן']],
    type:[['Display','תצוגה','Anomalia ML v2 AAA',''],['Headline','כותרת','Ploni Yad v2 AAA','']],
    shots:['posters','street','brochure','phones'],
    secs:[{id:'values',three:true,words:true},{id:'lang',img:['colors','logos']},{id:'old',img:['old']}],
    words:{en:['Music','Language','Food','Art','History','Values','Cinema','Roots','Holidays','Creation','Heritage','Education','Theater','Tradition','Clothing','Festival','Religion','Message'],
      he:['מוזיקה','שפה','אוכל','אומנות','היסטוריה','ערכים','קולנוע','עדות','חגים','יצירה','מורשת','חינוך','תיאטרון','מסורת','ביגוד','פסטיבל','דת','מסר']},
    en:{lead:'Tnuat Tarbut is a national movement of artists, cultural entrepreneurs and educators working to strengthen cultural and social life in Israel’s periphery. It leads deep, long-term processes for real change in urban and social spaces, through culture as a driver of growth, connection and hope.',
        facts:[['Year','2025'],['Role','Branding, concept, design, typography'],['Medium','Posters, print, digital']],
        chH:'Culture isn’t a luxury.<br>It’s a basic right.', chB:'The movement works from the belief that culture is a basic right and a core tool for community, educational and economic development.<br>It focuses on bringing art, creation and cultural life to areas that need it most, from geographic and social periphery towns to struggling neighborhoods. Over more than 15 years it has led dozens of projects: community culture centers, festivals and outdoor events, youth education programs, training for local artists,<br>and urban art initiatives.',
        secs:{values:{k:'Core values',h:'What the movement stands for',three:[['Equality and access to culture','Opening doors and allowing equal access to creation, consumption and participation in culture, especially in the periphery.'],['Community and social resilience','Work rooted in the community as a driver of growth, strength and belonging, and a stronger, more united society.'],['Culture and art for social change','Creative power as a driver of educational, social and economic renewal.']],cap:['The movement’s worlds: music, language, food, art, history, values and more']},
              lang:{k:'Graphic language',h:'Plum, blush and a bold mark',b:'A deep plum anchors the identity, with blush, sand and mint for warmth.<br>The mark appears in three colorways for posters, digital and merch.',cap:['Palette','Logo colorways']},
              old:{k:'The current visual language',h:'Where it started',b:'Before: many styles, many voices, no shared system.',cap:['The movement’s existing materials']}},
        quote:'Culture as a driving force for growth, connection and hope.',
        shots:['The new campaign: three posters','Posters in the street','Trifold brochure','The campaign on mobile'],
        out:['A unified campaign system across print and digital','Paper-craft illustrations with handmade warmth','Connecting people through relatable design that resonates across all generations']},
    he:{lead:'תנועת תרבות היא תנועה ארצית של אמנים, יזמי תרבות ואנשי חינוך, הפועלת לחיזוק החיים התרבותיים והחברתיים בפריפריה הישראלית. הארגון מוביל תהליכי עומק ארוכי־טווח שמטרתם ליצור שינוי ממשי במרחבים עירוניים וחברתיים, באמצעות תרבות ככוח מניע לצמיחה, חיבור ותקווה.',
        facts:[['שנה','2025'],['תפקיד','מיתוג, קונספט, עיצוב, טיפוגרפיה'],['מדיום','כרזות, דפוס, דיגיטל']],
        chH:'תרבות היא לא מותרות.<br>היא זכות בסיסית.', chB:'התנועה פועלת מתוך תפיסה שתרבות אינה מותרות, אלא זכות בסיסית וכלי מרכזי לפיתוח קהילתי, חינוכי וכלכלי.<br>פעילותה מתמקדת בהנגשת אומנות, יצירה וחיי תרבות לאזורים הזקוקים לכך במיוחד: ערים בפריפריה הגיאוגרפית והחברתית, שכונות מוחלשות וקהילות בעלות נגישות מוגבלת למשאבים תרבותיים. במהלך למעלה מ־15 שנות פעילות הובילה עשרות פרויקטים: מרכזי תרבות קהילתיים, פסטיבלים ואירועי חוצות, תכניות חינוכיות לבני נוער, הכשרות לאמנים מקומיים<br>ויוזמות של התחדשות עירונית דרך אומנות.',
        secs:{values:{k:'ערכי ליבה',h:'במה התנועה מאמינה',three:[['שוויון ונגישות לתרבות','חתירה לצמצום פערים ולאפשר לכלל האוכלוסייה גישה שווה ליצירה, צריכה והשתתפות תרבותית, במיוחד בפריפריה.'],['קהילתיות וחוסן חברתי','עבודה שורשית עם הקהילה כמנוע לצמיחה, חיזוק תחושת השייכות, ולבניית חברה עמידה ומלוכדת.'],['תרבות ואומנות ככלי לשינוי חברתי','שימוש ביצירה ככוח מניע להתחדשות חינוכית, חברתית וכלכלית.']],cap:['העולמות של התנועה: מוזיקה, שפה, אוכל, אומנות, היסטוריה, ערכים ועוד']},
              lang:{k:'שפה גרפית',h:'שזיף, סומק וסימן נועז',b:'שזיף עמוק מעגן את הזהות, וסומק, חול ומנטה מוסיפים חום. הסימן מופיע בשלוש גרסאות צבע לכרזות, לדיגיטל ולמוצרים.',cap:['פלטה','גרסאות צבע ללוגו']},
              old:{k:'השפה החזותית הנוכחית',h:'מאיפה התחלנו',b:'לפני: הרבה סגנונות, הרבה קולות, בלי מערכת משותפת.',cap:['החומרים הקיימים של התנועה']}},
        quote:'תרבות ככוח מניע לצמיחה, לחיבור ולתקווה.',
        shots:['הקמפיין החדש: שלוש כרזות','כרזות ברחוב','עלון מתקפל','הקמפיין בנייד'],
        out:['מערכת קמפיין אחידה לדפוס ולדיגיטל','איורי נייר עם חום של עבודת יד','טיפוגרפיה עברית נועזת וגאומטרית עם נגיעה אישית של כתב יד']}}
};
const inkOn = h => { const n=parseInt(h.slice(1),16); return (.2126*(n>>16&255)+.7152*(n>>8&255)+.0722*(n&255))/255 > .6 ? '#1A1A1A' : '#fff'; };

const MQ = ['M0 0L100 0A100 100 0 0 1 0 100Z','M0 0L0 100A100 100 0 0 1 -100 0Z','M0 0L-100 0A100 100 0 0 1 0 -100Z','M0 0L0 -100A100 100 0 0 1 100 0Z'];
const MCOL = ['#060909','#EFD2E2','#CA2D61','#060909'];
function modSections(p,c,t,k){
  const A='assets/modulart/';
  const tiles = Array.from({length:48},()=>[Math.floor(Math.random()*4),Math.floor(Math.random()*4)]);
  const PC = ['#060909','#CA2D61','#EFD2E2','#FBF8F5'];
  return `<section class="hc-sec hc-process mod-proc">${k(lang==='he'?'תהליך':'Process')}
    <h3 class="hc-h">${t.chH}</h3>
    <div class="build">
      <div class="build-vis mvis"><svg viewBox="40 40 320 360" aria-hidden="true">${MQ.map((d,i)=>`<path class="mq mq${i}" d="${d}" style="--f:${MCOL[i]}"/>`).join('')}<image class="mword" href="${A}word.png" x="100" y="322" width="200" height="29"/></svg></div>
      <ol class="build-steps">${t.steps.map(([h,d],i)=>`<li data-s="${i}"><button type="button"><span class="mono">${pad(i+1)}</span><b>${h}</b></button><p>${d}</p><i class="bar"></i></li>`).join('')}</ol>
    </div>
    <p class="mono hc-note">${t.tap}</p>
    <p class="hc-body" style="margin-top:28px">${t.chB}</p>
  </section>
  <section class="hc-sec alt">${k(lang==='he'?'לוגו':'Logo')}
    <h3 class="hc-h">${t.logoH}</h3>
    <div class="lock-grid">
      <figure class="lk tall" style="background:#FBF8F5"><img src="${A}logo.png" alt="${t.logoC[0]}" style="width:46%"><figcaption class="mono">${t.logoC[0]}</figcaption></figure>
      <figure class="lk" style="background:#060909;color:#fff"><img src="${A}logo-t-w.png" alt="${t.logoC[1]}" style="width:38%"><figcaption class="mono">${t.logoC[1]}</figcaption></figure>
      <figure class="lk" style="background:#EFD2E2"><img src="${A}logo.png" alt="${t.logoC[2]}" style="width:38%"><figcaption class="mono">${t.logoC[2]}</figcaption></figure>
    </div>
  </section>
  <section class="hc-sec">${k(lang==='he'?'דוגמה':'Pattern')}
    <h3 class="hc-h">${t.patH}</h3>
    <p class="hc-body">${t.patB}</p>
    <div class="mpat" role="group">${tiles.map(([o,ci])=>`<button type="button" class="mt" data-r="${o}" style="--r:${o*90}deg;--f:${PC[ci]}" aria-label="tile"><svg viewBox="0 0 100 100"><path d="M0 0L100 0A100 100 0 0 1 0 100Z"/></svg></button>`).join('')}</div>
    <button type="button" class="pill dark mshuffle">${t.shuffle} ↻</button>
  </section>`;
}
function bindMod(root){
  const b = $('.mod-proc .build',root); if(!b) return;
  const steps = $$('.build-steps li',b); let s=0,timer=null;
  const show=k=>{s=k;b.dataset.step=k;steps.forEach((li,i)=>li.classList.toggle('on',i===k));};
  const play=()=>{clearInterval(timer);timer=setInterval(()=>show((s+1)%4),2800);};
  steps.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>{show(i);play();}));
  show(0);
  new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) play(); else clearInterval(timer); }),{root:rProject,threshold:.3}).observe(b);
  const PC=['#060909','#CA2D61','#EFD2E2','#FBF8F5'];
  $$('.mt',root).forEach(t=>t.addEventListener('click',()=>{ const r=+t.dataset.r+1; t.dataset.r=r; t.style.setProperty('--r',r*90+'deg'); }));
  $('.mshuffle',root).addEventListener('click',()=>$$('.mt',root).forEach((t,i)=>setTimeout(()=>{ const r=+t.dataset.r+1+Math.floor(Math.random()*3); t.dataset.r=r; t.style.setProperty('--r',r*90+'deg'); t.style.setProperty('--f',PC[Math.floor(Math.random()*4)]); },i*12)));
  $$('.mt,.mshuffle,.mod-proc .build-steps button',root).forEach(el=>bindCursor(el,''));
}
function figField(){
  let out=''; const C=10;
  for(let j=-1;j<6;j++) for(let i=-1;i<=C;i++){
    const x=(i+(j%2?0.5:0))*10, y=j*17.2+8, alt=(i+j)%2!==0;
    const rf=(alt?-28:152)+((i*7+j*13)%17-8), rl=((i*37+j*53)%90)-45;
    out+=`<i class="fe" data-k="${alt?'fig':'leaf'}" style="left:${x}%;top:${y}%;--rf:${rf}deg;--rl:${rl}deg"></i>`;
  }
  return out;
}
function figSections(p,c,t,k){
  const A='assets/teena/';
  const m = (f,col,cls='') => `<i class="fm ${cls}" style="--m:url(${A}${f});--c:${col}"></i>`;
  return `<section class="hc-sec hc-process fig-proc">${k(lang==='he'?'תהליך':'Process')}
    <h3 class="hc-h">${t.chH}</h3>
    <div class="build">
      <div class="build-vis fvis" aria-hidden="true">
        ${m('fig.png','#5B213A','f-fig')}
        <div class="flogo">${m('he-leaf.png','#BCC39A','f-leaf')}${m('he-letters.png','#4F2A1A','f-let')}${m('he-tag.png','#4F2A1A','f-tag')}</div>
        <svg class="fguide" viewBox="0 0 100 105" preserveAspectRatio="none">
          <g class="g0"><line x1="50" y1="6" x2="50" y2="99"/><line x1="6" y1="55" x2="94" y2="55"/><circle cx="50" cy="58" r="22"/><text x="8" y="10">FIG · Ø 1:1</text></g>
          <g class="g1"><circle cx="50" cy="52.5" r="30"/><line x1="20" y1="22.5" x2="80" y2="82.5"/><line x1="80" y1="22.5" x2="20" y2="82.5"/><text x="8" y="10">LEAF · 5 LOBES</text></g>
          <g class="g2"><line x1="3" y1="36.2" x2="97" y2="36.2"/><line x1="3" y1="58" x2="97" y2="58"/><text x="4" y="34.6">CAP</text><text x="4" y="62">BASE</text></g>
          <g class="g3"><line x1="3" y1="66.6" x2="97" y2="66.6"/><text x="4" y="74">HANDWRITTEN</text></g>
        </svg>
      </div>
      <ol class="build-steps">${t.steps.map(([h,d],i)=>`<li data-s="${i}"><button type="button"><span class="mono">${pad(i+1)}</span><b>${h}</b></button><p>${d}</p><i class="bar"></i></li>`).join('')}</ol>
    </div>
    <p class="mono hc-note">${t.tap}</p>
    <p class="hc-body" style="margin-top:28px">${t.chB}</p>
  </section>
  <section class="hc-sec alt">${k(lang==='he'?'לוגו':'Logo')}
    <h3 class="hc-h">${t.logoH}</h3>
    <div class="lock-grid">
      <figure class="lk tall" style="background:#FBF8F3"><img src="${A}logo-he.png" alt="${t.logoC[0]}" style="width:72%"><figcaption class="mono">${t.logoC[0]}</figcaption></figure>
      <figure class="lk" style="background:#5B213A"><div class="flogo st">${m('he-leaf.png','#E5AEA7')}${m('he-letters.png','#F6F2EC')}${m('he-tag.png','#F6F2EC')}</div><figcaption class="mono">${t.logoC[1]}</figcaption></figure>
      <figure class="lk" style="background:#E8EAD8"><img src="${A}logo-en.png" alt="${t.logoC[2]}" style="width:62%"><figcaption class="mono">${t.logoC[2]}</figcaption></figure>
    </div>
    <figure class="fvar"><button type="button" class="zoom" aria-label="${CSL[lang].view}"><img src="assets/work/teena-logo-var.webp" alt="${t.varC}" loading="lazy"></button><figcaption class="mono">${t.varC}</figcaption></figure>
  </section>
  <section class="hc-sec">${k(lang==='he'?'דוגמה':'Pattern')}
    <h3 class="hc-h">${t.patH}</h3>
    <p class="hc-body">${t.patB}</p>
    <div class="fway" role="tablist">${t.ways.map((w,i)=>`<button type="button" data-w="${i}" class="${i?'':'on'}">${w}</button>`).join('')}</div>
    <div class="ffield" data-w="0">${figField()}</div>
    <p class="mono hc-note">${t.patTip}</p>
  </section>`;
}
function bindFig(root){
  const b = $('.fig-proc .build',root); if(!b) return;
  const steps = $$('.build-steps li',b); let s=0,timer=null;
  const show=k=>{s=k;b.dataset.step=k;steps.forEach((li,i)=>li.classList.toggle('on',i===k));};
  const play=()=>{clearInterval(timer);timer=setInterval(()=>show((s+1)%4),2800);};
  steps.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>{show(i);play();}));
  show(0);
  new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) play(); else clearInterval(timer); }),{root:rProject,threshold:.3}).observe(b);
  const f=$('.ffield',root);
  $$('.fway button',root).forEach(bt=>bt.addEventListener('click',()=>{ $$('.fway button',root).forEach(x=>x.classList.toggle('on',x===bt)); f.dataset.w=bt.dataset.w; }));
  $$('.fe',f).forEach(e=>e.addEventListener('click',()=>{ e.dataset.s=((+e.dataset.s||0)+1); e.style.setProperty('--sp',(+e.dataset.s*180)+'deg'); }));
  if(fine){ let raf=0; f.addEventListener('pointermove',ev=>{ cancelAnimationFrame(raf); raf=requestAnimationFrame(()=>{ const r=f.getBoundingClientRect(); $$('.fe',f).forEach(e=>{ const b=e.getBoundingClientRect(); const dx=b.left+b.width/2-ev.clientX, dy=b.top+b.height/2-ev.clientY; const d=Math.hypot(dx,dy); const k=Math.max(0,1-d/170); e.style.setProperty('--h',k.toFixed(3)); }); }); });
    f.addEventListener('pointerleave',()=>$$('.fe',f).forEach(e=>e.style.setProperty('--h',0))); }
  $$('.fe,.fway button,.fig-proc .build-steps button',root).forEach(el=>bindCursor(el,''));
}
function teenaPage(p,c,t){
  const l=CSL[lang], he=lang==='he', T=t.tn, A='assets/teena/', E=A+'el/';
  let n=0; const k=x=>`<p class="mono hc-k">${pad(++n)} — ${x}</p>`;
  const m=(f,col,cls='')=>`<i class="fm ${cls}" style="--m:url(${A}${f});--c:${col}"></i>`;
  const fig=(s,cap)=>`<figure><button type="button" class="zoom" aria-label="${l.view}"><img src="${s}" alt="${cap||''}" loading="lazy"></button>${cap?`<figcaption class="mono">${cap}</figcaption>`:''}</figure>`;
  const src=x=>/^t\d$/.test(x)?`${A}${x}.webp`:`assets/work/teena-${x}.webp`;
  const sec=id=>{const st=t.secs[id], sd=c.secs.find(x=>x.id===id); return `<section class="hc-sec tn-s">${k(st.k)}<h3 class="hc-h">${st.h}</h3><p class="hc-body">${st.b}</p>${sd.img?`<div class="simgs n${sd.img.length}">${sd.img.map((x,i)=>fig(src(x),(st.cap||[])[i])).join('')}</div>`:''}</section>`;};
  const fl=(f,x,y,w,sp,r)=>`<img class="tn-fl" src="${E}${f}.png" alt="" style="--x:${x}%;--y:${y}px;--w:${w}px;--r:${r}deg" data-sp="${sp}">`;
  const ppl=t.people;
  const swatch=c.cols.map(([h,en,hb],i)=>`<button type="button" class="tn-sw chip" data-c="${h}" style="--c:${h};color:${inkOn(h)}"><i class="tn-swf"></i><span class="mono">${he?hb:en}</span><b class="mono">${h}</b><small>${T.colM[i]}</small><em class="mono cp">${l.copy}</em></button>`).join('');
  const anaPts=[[73.7,27.5,'let'],[57.6,23.6,'leaf'],[26.6,27.5,'let'],[46.4,37.2,'tag']], anaLab=[[81,23.9,'r'],[57.6,1.8,'t'],[3,23.9,'l'],[46.4,43.2,'b']], anaSt=[[80,27.5],[57.6,12.2],[20,27.5],[46.4,43]];
  return `<div class="hc cs tn" style="--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--ac:${c.ac}">
  <section class="hc-sec tn-intro">
    ${fl('fig',87,70,96,-.22,-14)}${fl('olive',84,300,96,-.1,8)}${fl('pomegranate',90,470,70,.15,10)}
    ${k(l.story)}<p class="hc-lead">${t.lead}</p>
    <dl class="hc-facts">${t.facts.map(([a,b])=>`<div><dt class="mono">${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
  </section>
  <section class="hc-sec tn-pill">${k(T.pilK)}<h3 class="hc-h">${T.pilH}</h3>
    <div class="tn-cards">${T.pil.map(([h,d,e],i)=>`<article><img src="${E}${e}.png" alt=""><span class="mono">${pad(i+1)}</span><b>${h}</b><p>${d}</p></article>`).join('')}</div>
  </section>
  <section class="tn-vision"><blockquote>${T.vision}</blockquote><p class="mono">— ${T.visionBy}</p></section>
  ${figProc(t,k,m)}
  <section class="hc-sec tn-ana">${k(T.anaK)}<h3 class="hc-h">${T.anaH}</h3>
    <div class="anat" data-h="">
      <div class="flogo an">${m('he-leaf.png','#BCC39A','a-leaf')}${m('he-letters.png','#4F2A1A','a-let')}${m('he-tag.png','#4F2A1A','a-tag')}</div>
      <svg viewBox="0 0 100 62.5" preserveAspectRatio="none">${anaPts.map(([x,y],i)=>`<g data-i="${i}"><line x1="${anaSt[i][0]}" y1="${anaSt[i][1]}" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r=".75"/></g>`).join('')}</svg>
      ${T.ana.map(([h,d],i)=>`<button type="button" class="al al-${anaLab[i][2]}" data-p="${anaPts[i][2]}" data-i="${i}" style="left:${anaLab[i][0]}%;top:${anaLab[i][1]/62.5*100}%"><span class="mono">${pad(i+1)}</span><b>${h}</b><em>${d}</em></button>`).join('')}
    </div>
    <ol class="al-legend">${T.ana.map(([h,d],i)=>`<li><span class="mono">${pad(i+1)}</span><b>${h}</b><em>${d}</em></li>`).join('')}</ol>
    <div class="tn-surf">
      <figure style="background:#FBF8F3"><img src="${A}logo-he.png" alt=""><figcaption class="mono">${t.logoC[0]}</figcaption></figure>
      <figure style="background:#5B213A"><div class="flogo st">${m('he-leaf.png','#E5AEA7')}${m('he-letters.png','#F6F2EC')}${m('he-tag.png','#F6F2EC')}</div><figcaption class="mono">${t.logoC[1]}</figcaption></figure>
      <figure style="background:#E8EAD8"><img src="${A}logo-en.png" alt=""><figcaption class="mono">${t.logoC[2]}</figcaption></figure>
    </div>
  </section>
  <section class="hc-sec tn-col">${k(T.colK)}<h3 class="hc-h">${T.colH}</h3><p class="hc-body">${T.colB}</p>
    <div class="tn-sws">${swatch}</div></section>
  <section class="hc-sec tn-el">${k(T.elK)}<h3 class="hc-h">${T.elH}</h3><p class="hc-body">${T.elB}</p>
    <div class="tn-els">${['fig','pomegranate','olive','jug','leaf','figleaf'].map((e,i)=>`<span style="--d:${i*.6}s"><img src="${E}${e}.png" alt=""></span>`).join('')}</div></section>
  <section class="hc-sec tn-pat">${k(lang==='he'?'דוגמה':'Pattern')}<h3 class="hc-h">${t.patH}</h3><p class="hc-body">${t.patB}</p>
    <div class="fway" role="tablist">${t.ways.map((w,i)=>`<button type="button" data-w="${i}" class="${i?'':'on'}">${w}</button>`).join('')}</div>
    <div class="ffield" data-w="0">${figField()}</div><p class="mono hc-note">${t.patTip}</p></section>
  <section class="hc-sec tn-s">${k(l.people)}<div class="ppl" style="--pc:${ppl.length}">${ppl.map((x,i)=>`<article tabindex="0"><span class="mono">${pad(i+1)}</span><b>${x[0]}</b><em>${x[1]}</em></article>`).join('')}</div></section>
  ${sec('mood')}
  <section class="hc-sec tn-app">${k(t.appH)}${t.appH2?`<h3 class="hc-h">${t.appH2}</h3>`:''}<p class="hc-body" style="margin-bottom:30px">${t.appB}</p>
    <div class="gal many">${c.shots.map((s,i)=>`<figure class="g${i}"><button type="button" class="zoom" aria-label="${l.view}"><img src="${src(s)}" alt="${t.shots[i]}" loading="lazy"></button><figcaption class="mono">${t.shots[i]}</figcaption></figure>`).join('')}</div></section>
  ${sec('room')}${sec('social')}
  <section class="hc-sec tn-type">${k(l.type)}<div class="tn-tl">${c.type.map(([en,hb,name,ff],i)=>`<div><span class="mono">${he?hb:en}</span><b style="${ff?`font-family:'${ff}',cursive;font-weight:400`:''}">${name}</b><p>${T.typeRoles[i]}</p></div>`).join('')}</div></section>
  <section class="hc-sec tn-out">${k(l.out)}<ul class="outs">${t.out.map((o,i)=>`<li style="--i:${i}"><span class="mono">${pad(i+1)}</span>${o}</li>`).join('')}</ul></section>
</div>`;
}
function figProc(t,k,m){
  return `<section class="hc-sec hc-process fig-proc">${k(lang==='he'?'תהליך':'Process')}
    <h3 class="hc-h">${t.chH}</h3>
    <div class="build">
      <div class="build-vis fvis" aria-hidden="true">
        ${m('fig.png','#5B213A','f-fig')}
        <div class="flogo">${m('he-leaf.png','#BCC39A','f-leaf')}${m('he-letters.png','#4F2A1A','f-let')}${m('he-tag.png','#4F2A1A','f-tag')}</div>
        <svg class="fguide" viewBox="0 0 100 105" preserveAspectRatio="none">
          <g class="g0"><line x1="50" y1="6" x2="50" y2="99"/><line x1="6" y1="55" x2="94" y2="55"/><circle cx="50" cy="58" r="22"/><text x="8" y="10">FIG · Ø 1:1</text></g>
          <g class="g1"><circle cx="50" cy="52.5" r="30"/><line x1="20" y1="22.5" x2="80" y2="82.5"/><line x1="80" y1="22.5" x2="20" y2="82.5"/><text x="8" y="10">LEAF · 5 LOBES</text></g>
          <g class="g2"><line x1="3" y1="36.2" x2="97" y2="36.2"/><line x1="3" y1="58" x2="97" y2="58"/><text x="4" y="34.6">CAP</text><text x="4" y="62">BASE</text></g>
          <g class="g3"><line x1="3" y1="66.6" x2="97" y2="66.6"/><text x="4" y="74">HANDWRITTEN</text></g>
        </svg>
      </div>
      <ol class="build-steps">${t.steps.map(([h,d],i)=>`<li data-s="${i}"><button type="button"><span class="mono">${pad(i+1)}</span><b>${h}</b></button><p>${d}</p><i class="bar"></i></li>`).join('')}</ol>
    </div>
    <p class="mono hc-note">${t.tap}</p>
    <p class="hc-body" style="margin-top:28px">${t.chB}</p>
  </section>`;
}
function bindTeena(root){
  const an=$('.anat',root); if(!an) return;
  $$('.al',an).forEach(b=>{ const on=()=>{an.dataset.h=b.dataset.p;an.dataset.i=b.dataset.i;}, off=()=>{an.dataset.h='';an.dataset.i='';};
    b.addEventListener('mouseenter',on); b.addEventListener('focus',on); b.addEventListener('mouseleave',off); b.addEventListener('blur',off); b.addEventListener('click',on); });
  const fls=$$('.tn-fl',root);
  const upd=()=>{ const st=rProject.scrollTop; fls.forEach(f=>{ const sec=f.closest('section'); const d=st-sec.offsetTop; f.style.setProperty('--py',(d*+f.dataset.sp).toFixed(1)+'px'); }); };
  rProject.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true}); upd();
  $$('.tn-cards article,.tn-sw,.al,.tn-els span',root).forEach(el=>bindCursor(el,''));
  const out=$('.tn-out',root); if(out) new IntersectionObserver((es,o)=>es.forEach(e=>{ if(e.isIntersecting){ out.classList.add('in'); o.disconnect(); } }),{root:rProject,threshold:.25}).observe(out);
}
function dashBg(){
  const st = ['ok','busy','clean','alert','ok','ok','clean','busy'];
  let rooms=''; for(let i=0;i<24;i++) rooms+=`<i style="--d:${(i*0.37)%4}s;--s:${(i*7)%5}"></i>`;
  let tasks=''; for(let i=0;i<8;i++) tasks+=`<i class="t${i%4}"><b></b><b></b></i>`;
  let bars=''; for(let i=0;i<7;i++) bars+=`<i style="--h:${[40,70,55,90,65,80,50][i]}%;--d:${i*0.25}s"></i>`;
  return `<div class="dbg" aria-hidden="true"><div class="db-rooms">${rooms}</div><div class="db-tasks"><div>${tasks}${tasks}</div></div><div class="db-bars">${bars}</div><div class="db-clock"><i></i><i></i></div></div>`;
}
function caseStudy(p){
  const c = CS[p.id]; if(!c) return '';
  if(c.fig) return teenaPage(p,c,c[lang]);
  const t = c[lang], l = CSL[lang], he = lang==='he';
  let n = 0; const k = s => `<p class="mono hc-k">${pad(++n)} — ${s}</p>`;
  let alt = 0; const A = () => (alt++%2 ? ' alt' : '');
  const src = x => c.mod || (c.fig && /^t\d$/.test(x)) ? `assets/${p.id}/${x}.webp` : `assets/work/${p.id}-${x}.webp`;
  const shots = c.shots ? c.shots.map(src) : [1,2,3].map(i=>`assets/work/${p.id}-${i}.webp`);
  const fig = (s,cap,cls='') => `<figure class="${cls}"><button type="button" class="zoom" aria-label="${l.view}"><img src="${s}" alt="${cap||''}" loading="lazy"></button>${cap?`<figcaption class="mono">${cap}</figcaption>`:''}</figure>`;
  const ppl = c.people ? c.people[lang] : (t.people||null), per = c.persona ? c.persona[lang] : null;
  const secHTML = (late=false) => (c.secs||[]).filter(sd=>!!sd.late===late).map(sd=>{ const st = t.secs[sd.id]; return `<section class="hc-sec${A()}" data-sec="${sd.id}">${k(st.k)}<h3 class="hc-h">${st.h}</h3>
      ${st.b?`<p class="hc-body">${st.b}</p>`:''}
      ${st.three&&!sd.rows&&!sd.nums?`<div class="three">${st.three.map((x,i)=>`<article><span class="mono">${pad(i+1)}</span><b>${x[0]}</b><p>${x[1]}</p></article>`).join('')}</div>`:''}
      ${sd.rows?`<div class="ch-rows">${st.three.map((x,i)=>`<article tabindex="0"><span class="mono">${pad(i+1)}</span><b>${x[0]}</b><div class="ch-flip"><p class="ch-p"><em class="mono">${he?'הבעיה':'Problem'}</em>${st.probs[i]}</p><p class="ch-s"><em class="mono">${he?'הפתרון':'Fix'}</em>${x[1]}</p></div><i class="ch-tg" aria-hidden="true"></i></article>`).join('')}</div>`:''}
      ${sd.nums?`<div class="g-step" style="--n:${st.three.length}"><div class="g-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="g-arc" cx="60" cy="60" r="52"/></svg><span class="g-n"><b>1</b><small>/${st.three.length}</small></span></div><ol>${st.three.map((x,i)=>`<li class="${i?'':'on'}"><button type="button"><span class="mono">${pad(i+1)}</span><b>${x[0]}</b><p>${x[1]}</p></button></li>`).join('')}</ol></div>`:''}
      ${sd.run?`<div class="sol-run"><ol class="sr-list">${st.list.map((o,i)=>`<li><button type="button" class="${i?'':'on'}"><span class="mono">${pad(i+1)}</span>${o.replace('<br>',' ')}</button></li>`).join('')}</ol><div class="sr-stage" aria-live="polite"><span class="mono sr-n">01 / ${pad(st.list.length)}</span><div class="sr-win"><div class="sr-track">${st.list.concat([st.list[0]]).map((o,i)=>`<p class="${i?'':'on'}">${o}</p>`).join('')}</div></div><i class="sr-bar"></i></div></div>`:''}
      ${sd.icons?`<div class="ico-grid">${c.icons.map((n,i)=>`<figure><i style="--m:url(assets/oasis-icons/i${pad(i<4?i:i+1)}.png)"></i><figcaption class="mono">${st.names[i]}</figcaption></figure>`).join('')}</div>`:''}
      ${st.cards?`<div class="mat-run" style="--n:${st.cards.length}"><div class="mr-track"><div class="mr-mat"><i class="mr-roll"></i></div>${st.cards.map((x,i)=>`<button type="button" class="mr-st${i?'':' on'}" style="--x:${he?1-i/(st.cards.length-1):i/(st.cards.length-1)}"><span class="mono">${pad(i+1)}</span><b>${x[0]}</b></button>`).join('')}</div><div class="mr-txt">${st.cards.map((x,i)=>`<p class="${i?'':'on'}"><b>${x[0]}</b>${x[1]}</p>`).join('')}</div></div>`:''}
      ${st.list&&!sd.run?`<ul class="outs">${st.list.map((o,i)=>`<li><span class="mono">${pad(i+1)}</span>${o}</li>`).join('')}</ul>`:''}
      ${sd.words?`<figure class="wgrid"><div>${c.words[lang].map((w,i)=>`<span class="w${[0,2,1,0,2,1,2,1,0,2,1,0,1,0,2,1,0,2][i]}">${w}</span>`).join('')}</div></figure>`:''}
      ${sd.img?`<div class="simgs n${sd.img.length}">${sd.img.map((x,i)=>fig(src(x),(st.cap||[])[i])).join('')}</div>`:''}
    </section>`; }).join('');
  return `<div class="hc cs" data-cs="${p.id}" style="--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--ac:${c.ac}">
  <section class="hc-sec hc-story${A()}">${k(l.story)}<p class="hc-lead">${t.lead}</p>
    <dl class="hc-facts">${t.facts.map(([a,b])=>`<div><dt class="mono">${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
  ${c.quoteTop ? `<section class="hc-sec hc-qsec"><blockquote class="cs-quote" style="margin-top:0">${t.quote}</blockquote></section>` : ''}
  ${c.mod ? modSections(p,c,t,k) : c.fig ? figSections(p,c,t,k) : `<section class="hc-sec hc-chal${A()}">${c.chalBg?dashBg():''}${k(l.challenge)}<h3 class="hc-h">${t.chH}</h3><p class="hc-body">${t.chB}</p></section>`}
  ${ppl||per ? `<section class="hc-sec${A()}">${k(l.people)}
    ${per ? `<div class="persona">${c.persona.img?`<img class="pa" src="${src(c.persona.img)}" alt="${per[0]}">`:`<div class="pa">${per[0].split(' ')[0][0]}</div>`}<div><b>${per[0]}</b><span class="mono">${per[1]}</span><blockquote>${per[2]}</blockquote><p class="hc-body">${t.pB}</p></div></div>` : ''}
    ${ppl ? `<div class="ppl" style="--pc:${ppl.length}">${ppl.map((x,i)=>`<article tabindex="0"><span class="mono">${pad(i+1)}</span><b>${x[0]}</b><em class="mono">${x[1]}</em>${x[2]?`<p>${x[2]}</p>`:''}</article>`).join('')}</div>${t.pB?`<p class="hc-body" style="margin-top:24px">${t.pB}</p>`:''}` : ''}
  </section>` : ''}
  ${secHTML()}
  ${c.noGal ? (c.quoteTop ? '' : `<section class="hc-sec hc-qsec${A()}"><blockquote class="cs-quote" style="margin-top:0">${t.quote}</blockquote></section>`) : `<section class="hc-sec${A()}">${k(c.mod||c.fig?(t.appH):l.close)}${t.appH2?`<h3 class="hc-h">${t.appH2}</h3>`:''}${c.mod||c.fig?`<p class="hc-body" style="margin-bottom:30px">${t.appB}</p>`:''}
    <div class="gal${c.mod||c.fig||shots.length>3?' many':''}">${shots.map((s,i)=>fig(s,t.shots[i],'g'+i)).join('')}</div>
    <blockquote class="cs-quote">${t.quote}</blockquote>
  </section>`}
  <section class="hc-sec${A()}">${k(l.color)}
    ${c.cols2?`<p class="mono pal-k">${he?'צבעים ראשיים':'Primary'}</p>`:''}
    <div class="chips" style="--n:${Math.min(c.cols.length,5)}">${c.cols.map(([h,en,hb])=>`<button type="button" class="chip" data-c="${h}" style="--c:${h};color:${inkOn(h)}"><span class="mono">${he?hb:en}</span><b class="mono">${h}</b><em class="mono">${l.copy}</em></button>`).join('')}</div>
    ${c.cols2?`<p class="mono pal-k">${he?'צבעים משניים':'Secondary'}</p><div class="chips sec" style="--n:${c.cols2.length}">${c.cols2.map(([h,en,hb])=>`<button type="button" class="chip" data-c="${h}" style="--c:${h};color:${inkOn(h)}"><span class="mono">${he?hb:en}</span><b class="mono">${h}</b><em class="mono">${l.copy}</em></button>`).join('')}</div>`:''}
    <div class="grad" style="background:linear-gradient(90deg,${c.cols.concat(c.cols2||[]).map(x=>x[0]).join(',')})" aria-hidden="true"></div>
  </section>
  ${secHTML(true)}
  <section class="hc-sec${A()}">${k(l.type)}
    <div class="tlist">${c.type.map(([en,hb,name,ff,fn])=>`<div><span class="mono">${he?hb:en}</span>${name==='MODULART'?`<img class="tl-word" src="assets/modulart/word.png" alt="MODULART">${fn?`<b class="tl-fn">${fn}</b>`:''}`:`<b style="${ff?`font-family:'${ff}',cursive;font-weight:400`:''}">${name}</b>`}</div>`).join('')}</div>
    ${c.typeW?`<p class="t-weights">${c.typeW.map((w,i)=>`<span style="--w:${900-i*100}">${w}</span>`).join('')}</p><p class="hc-body t-note">${t.typeB}</p>`:''}
  </section>
  <section class="hc-sec${A()}">${k(l.out)}
    <ul class="outs">${t.out.map((o,i)=>`<li><span class="mono">${pad(i+1)}</span>${o}</li>`).join('')}</ul>
  </section>
</div>`;
}
function bindCase(root){
  $$('.cs .chip',root).forEach(ch=>ch.addEventListener('click',async()=>{
    try{ await navigator.clipboard.writeText(ch.dataset.c); }catch(_){}
    const em = ch.querySelector('em'); em.textContent = CSL[lang].copied; ch.classList.add('done');
    setTimeout(()=>{ em.textContent = CSL[lang].copy; ch.classList.remove('done'); },1400);
  }));
  const NOZOOM=/(tarbut-colors|tarbut-logos|yoga-palette|yoga-icons|yoga-logo|yoga-mood|teena-mood|teena-social)\./;
  $$('.zoom',root).forEach(b=>{ const im=b.querySelector('img'); { b.classList.add('nz'); b.classList.remove('zoom'); }  /* no zoom anywhere (2026-12-19) */ });
  $$('.zoom',root).forEach(b=>b.addEventListener('click',()=>{
    const lb = document.createElement('div'); lb.className = 'lbx';
    lb.innerHTML = `<img src="${b.querySelector('img').src}" alt="">`;
    lb.addEventListener('click',()=>{ lb.classList.remove('on'); setTimeout(()=>lb.remove(),300); });
    document.body.appendChild(lb); requestAnimationFrame(()=>lb.classList.add('on'));
  }));
  if(fine) $$('.zoom',root).forEach(b=>{
    const im = b.querySelector('img');
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;});
  });
  $$('.cs .chip,.zoom,.ppl article',root).forEach(el=>bindCursor(el,''));
  bindMod(root); bindFig(root); bindTeena(root); bindMat(root); bindSol(root);
}
function bindSol(root){
  const r = $('.sol-run',root); if(!r) return;
  const bs = $$('.sr-list button',r), tr = $('.sr-track',r), N = bs.length, n = $('.sr-n',r); let i=0, tm=null;
  const go = (j,step) => { const wrap = step && j===0 && i===N-1; i=j; bs.forEach((b,k)=>b.classList.toggle('on',k===i)); n.textContent = pad(i+1)+' / '+pad(N);
    if(wrap){ tr.style.setProperty('--k',N); setTimeout(()=>{ tr.style.transition='none'; tr.style.setProperty('--k',0); void tr.offsetWidth; tr.style.transition=''; },900); } else tr.style.setProperty('--k',i);
    r.classList.remove('tick'); void r.offsetWidth; r.classList.add('tick'); };
  const run = () => { clearInterval(tm); tm = setInterval(()=>{ if(!document.body.contains(r)) return clearInterval(tm); go((i+1)%N,true); },3200); };
  bs.forEach((b,k)=>{ b.addEventListener('click',()=>{go(k);run();}); b.addEventListener('pointerenter',()=>{go(k);run();}); });
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ go(i); run(); io.disconnect(); } }),{root:rProject,threshold:.4}); io.observe(r);
  $$('.ch-rows article',root).forEach(a=>a.addEventListener('click',()=>a.classList.toggle('on')));
  const gs = $('.g-step',root); if(gs){ const li = $$('li',gs), nb = $('.g-n b',gs); let g=0, gt=null;
    const gg = j => { g=j; gs.style.setProperty('--p',(g+1)/li.length); li.forEach((x,k)=>{x.classList.toggle('on',k===g); x.classList.toggle('done',k<g);}); nb.textContent = g+1; };
    const grun = () => { clearInterval(gt); gt = setInterval(()=>{ if(!document.body.contains(gs)) return clearInterval(gt); gg((g+1)%li.length); },2600); };
    li.forEach((x,k)=>{ x.addEventListener('click',()=>{gg(k);grun();}); x.addEventListener('pointerenter',()=>{gg(k);grun();}); });
    gs.style.setProperty('--p',0);
    const io2 = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ gg(0); grun(); io2.disconnect(); } }),{root:rProject,threshold:.3}); io2.observe(gs); }
}
function bindMat(root){
  const mr = $('.mat-run',root); if(!mr) return;
  const st = $$('.mr-st',mr), tx = $$('.mr-txt p',mr); let i = 0, tm = null, seen = false;
  const go = j => { i = j; mr.style.setProperty('--p', st.length>1 ? i/(st.length-1) : 1); st.forEach((b,k)=>{b.classList.toggle('on',k===i); b.classList.toggle('past',k<i);}); tx.forEach((p,k)=>p.classList.toggle('on',k===i)); };
  const run = () => { clearInterval(tm); tm = setInterval(()=>{ if(!document.body.contains(mr)) return clearInterval(tm); go((i+1)%st.length); },2800); };
  st.forEach((b,k)=>{ b.addEventListener('click',()=>{go(k);run();}); b.addEventListener('pointerenter',()=>{go(k);run();}); });
  mr.style.setProperty('--p',0);
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting && !seen){ seen = true; mr.classList.add('in'); go(0); run(); } }),{root:rProject,threshold:.4}); io.observe(mr);
}

/* ---------- project ---------- */
const left = $('#left'), rProject = $('#rProject');
function setView(v){
  view = v;
  $$('.view',left).forEach(el=>el.classList.toggle('on', el.classList.contains('v-'+(current!==null?'project':v))));
  $$('.rview').forEach(el=>el.classList.toggle('on', el.classList.contains('r-'+(current!==null?'project':(v==='home'?'work':v)))));
  $$('.rnav nav a').forEach(a=>a.classList.toggle('on', a.dataset.view===v && current===null));
  const tint = current!==null ? TINT[projects[current].id] : null;
  left.style.setProperty('--tint', tint?tint[0]:'var(--panel)');
  left.dataset.p = current!==null ? projects[current].id : '';
  left.style.setProperty('--tink', tint?tint[1]:'var(--ink)');
  document.body.classList.toggle('project', current!==null);
  document.body.classList.toggle('helm-on', current!==null && !!projects[current].screens);
  document.body.classList.toggle('v-contact-on', v==='contact' && current===null);
  document.body.dataset.v = current!==null ? 'project' : v;
}
function fillProject(i){
  const p = projects[i], t = p[lang], l = L[lang];
  $('.p-title',left).innerHTML = `${t.name}<small>${t.sub}</small>`;
  const rows = [[l.info,t.desc],[l.year,p.year],[l.cat,t.cat],...t.facts];
  if(p.colors.length) rows.push([l.palette,`<span class="sw">${p.colors.map(c=>`<span style="background:${c}" title="${c}"></span>`).join('')}</span>`]);
  $('.v-project .p-rows',left).innerHTML = rows.map(([k,v])=>`<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('');
  $('.p-actions',left).innerHTML = p.link ? `<a class="pill" href="${p.link}" target="_blank" rel="noopener">${l.store} ↗</a>${p.play?`<a class="pill" href="${p.play}" target="_blank" rel="noopener">${l.play} ↗</a>`:''}` : '';
  rProject.innerHTML = p.screens
    ? `<div class="hero-img">${phoneStage(p,'big')}</div>${helmCase(p)}${showcase(p)}${helmStore(p)}`
    : (p.video?`<div class="hero-img vid" style="--vbg:${CS[p.id]?CS[p.id].ac:'#111'}"><img class="vblur" src="${p.img}" alt=""><div class="bframe"><span class="bdots"><i></i><i></i><i></i></span><video src="${p.video}" poster="${p.poster||p.img}" autoplay muted loop playsinline preload="auto" aria-label="${t.name}"></video></div></div>`:(p.intro?`<div class="hero-img intro"><video src="${p.intro}" poster="${p.introPoster}" autoplay muted ${p.once?'':'loop'} playsinline preload="auto" aria-label="${t.name}"></video></div>`:`<div class="hero-img"><img src="${p.hero||p.img}" alt="${t.name} — ${t.sub}"></div>`))+caseStudy(p);
  rProject.scrollTop = 0;
  $$('.zoom',rProject).forEach(b=>{ b.classList.add('nz'); b.classList.remove('zoom'); });  /* no zoom anywhere */
  if(p.screens) bindHelm(rProject); else bindCase(rProject);
  if(matchMedia('(max-width:900px)').matches) mobileSwaps(rProject);
  const st = $('.stage',rProject);
  if(st){
    st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();st.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-8+'deg');st.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*12+'deg');});
    st.addEventListener('pointerleave',()=>{st.style.setProperty('--rx','0deg');st.style.setProperty('--ry','0deg');});
  }
  $('.v-project',left).scrollTop = 0;
}
/* mobile only: images that rely on mix-blend-mode get transparent versions, and the Yoga sitemap is split into Before / After */
function mobileSwaps(root){
  ['teena-merch','teena-amen1','teena-bottles','teena-cards','teena-social','teena-hangers'].forEach(n=>{
    $$(`img[src$="${n}.webp"]`,root).forEach(im=>{ im.src = im.getAttribute('src').replace(n+'.webp', n+'-c.webp'); im.classList.add('mswap'); });
  });
  /* Te'ena anatomy: 04's dot sits just under the tagline instead of on it */
  const g4 = root.querySelector('.anat g[data-i="3"]');
  if(g4){ const ln=g4.querySelector('line'), ci=g4.querySelector('circle'); ci.setAttribute('cy','41.2'); ln.setAttribute('y2','41.2'); ln.setAttribute('y1','46.5');
    const l4 = root.querySelector('.anat .al[data-i="3"]'); if(l4) l4.style.top = (46.6/62.5*100)+'%'; }
  $$('img[src$="yoga-sitemap.webp"]',root).forEach(im=>{
    const base = im.getAttribute('src').replace('yoga-sitemap.webp','');
    const box = document.createElement('div'); box.className = 'sm-stack';
    box.innerHTML = `<img src="${base}yoga-sitemap-before.webp" alt="Sitemap before"><img src="${base}yoga-sitemap-after.webp" alt="Sitemap after">`;
    im.replaceWith(box);
  });
}
function openProject(i){
  current = i; target = i; pos = i;
  rProject.classList.remove('on');
  fillProject(i); setView(view==='home'?'home':view);
  requestAnimationFrame(()=>rProject.classList.add('on'));
  if(innerWidth<900) scrollTo({top:0,behavior:'smooth'});
}
function closeProject(){ current = null; setView(view); }
function step(d){ openProject(((current+d)%N+N)%N); }
$('.close').addEventListener('click',closeProject);
$('.p-nav .pv').addEventListener('click',()=>step(-1));
$('.p-nav .nx').addEventListener('click',()=>step(1));

/* ---------- nav / hash ---------- */
const routes = {work:'home',about:'about',contact:'contact'};
$$('.rnav nav a').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault(); current = null; setView(a.dataset.view);
  history.replaceState(null,'','#'+a.getAttribute('href').slice(1));
}));
const startHash = location.hash.slice(1);
if(routes[startHash]) setView(routes[startHash]);

/* ---------- deck (about) ---------- */
const deck = $('#deck');
let dOff = 2, dTarget = 2, dDrag = false, dStart = 0, dFrom = 0, dMoved = 0;
function buildDeck(){
  deck.innerHTML = projects.map((p,i)=>`<article class="card ${p.helm?'helm':''}${p.card?' nb':''}" data-i="${i}">
    ${p.helm?`<img src="assets/helm/helm-card.webp" alt="Helm app">`:`<img src="${p.card||p.img}" alt="${p[lang].name}">`}
    <div class="card-tag"><span>${pad(i+1)}</span><span>${p.year}</span></div><div class="card-name">${p.helm?p[lang].name+(lang==='he'?' אפליקציה':' App'):(p.id==='tarbut'&&lang==='en'?'Tarbut':p[lang].name)}</div></article>`).join('');
  $$('.card',deck).forEach(c=>{
    bindCursor(c, ()=>L[lang].open);
    c.addEventListener('click',()=>{ if(dMoved<6) openProject(+c.dataset.i); });
    c.addEventListener('pointerenter',()=>{ if(!dDrag) dTarget=+c.dataset.i; });
  });
}
(function deckLoop(){
  if(view==='about'){
    dOff += (dTarget-dOff)*.12;
    const dir = isRTL()?-1:1;
    $$('.card',deck).forEach((c,i)=>{
      const d=(i-dOff)*dir, f=Math.max(0,1-Math.abs(d));
      c.style.transform=`rotate(${d*13}deg) translateY(${-f*36}px) scale(${1+f*.06})`;
      c.style.zIndex=100-Math.round(Math.abs(d)*10);
    });
    const hn=$('.hub-name'), _hp=projects[Math.round(Math.min(N-1,Math.max(0,dOff)))], nm=(_hp.id==='oasis'?'Oasis':_hp[lang].name.split(' ')[0]).toUpperCase();
    if(hn.textContent!==nm) hn.textContent=nm;
  }
  requestAnimationFrame(deckLoop);
})();
$('.r-about').addEventListener('pointerdown',e=>{dDrag=true;dStart=e.clientX;dFrom=dTarget;dMoved=0;});
addEventListener('pointermove',e=>{ if(!dDrag) return; const dx=e.clientX-dStart; dMoved=Math.abs(dx); dTarget=Math.min(N-1,Math.max(0,dFrom-(isRTL()?-1:1)*dx/130)); });
addEventListener('pointerup',()=>{ if(dDrag){dDrag=false;dTarget=Math.round(dTarget);} });

/* ---------- contact wave ---------- */
function buildMarquee(){
  const tp=$('#wvp'), unit=`Have a project in mind? <tspan class="wv-a">Let\u2019s talk.</tspan> `;
  tp.innerHTML=unit.repeat(8);
  const path=$('#wv'); let L=0, t0=performance.now();
  const meas=()=>{L=tp.getComputedTextLength()/8;};
  function wave(ph){let d='';for(let x=-900;x<=1900;x+=20){const y=380+95*Math.sin(x/250+ph)+30*Math.sin(x/97-ph*1.6);d+=(x===-900?'M':'L')+x+' '+y.toFixed(1);}return d;}
  function loop(now){
    if($('.r-contact').classList.contains('on')||!L){
      const t=(now-t0)/1000;
      path.setAttribute('d',wave(t*.35));
      if(!L)meas();
      if(L)tp.setAttribute('startOffset',(-((t*70)%L)).toFixed(1));
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

/* ---------- cursor bindings ---------- */
$$('.rnav a,.left-foot button,.close,.p-nav button,.c-big,.p-rows a').forEach(el=>bindCursor(el,''));

buildPicker(); buildDeck(); buildMarquee(); renderPicker(); setView(view);
})();

// CV download: inside the Claude viewer use the downloads capability; elsewhere the plain link works.
(() => {
  let dl = null;
  if (window.claude && claude.use) claude.use('downloads').then(n => { dl = n; }).catch(() => {});
  document.addEventListener('click', async e => {
    const a = e.target.closest('a[href$="Sapir_Peled_CV.pdf"]');
    if (!a || !dl) return;
    e.preventDefault();
    try {
      const blob = await (await fetch(a.getAttribute('href'))).blob();
      await dl.save({ filename: 'Sapir_Peled_CV.pdf', data: blob });
    } catch (err) {
      if (err && err.code !== 'declined') window.open(a.href, '_blank', 'noopener');
    }
  });
})();
