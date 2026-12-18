
const fmt=n=>new Intl.NumberFormat(LOCALE,{style:'currency',currency:CURRENCY}).format(n),fmt0=n=>new Intl.NumberFormat(LOCALE,{style:'currency',currency:CURRENCY,maximumFractionDigits:0}).format(n);
const qty=D.map(()=>0),$=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),E=x=>{x=cl(x,0,1);return 1-Math.pow(1-x,3)},lp=(a,b,v)=>a+(b-a)*v;
const N=D.length,step=360/N,TX='translate(-50%,-50%) ',mod=(a,n)=>((a%n)+n)%n;
let MX=0,MY=0,SX=0,SY=0,ang=0,target=0,vel=0,drag=false,moved=0,lastX=0,cur=-1,vis=false,tilt=6,P=300,lastW=0;
// Hero floaters
const EM=['🐟','🥕','🍅','🧅','🍋','🌶️','🥜','🍗','🦐','🍚','🌿','🧄'],hero=$('hero');
// Hero : assiette principale, photos en orbite, bulle de prix, vapeur, liens WhatsApp
const stg=$('stage'),fls=[];let HX=0,HY=0,hx=0,hy=0;
for(let i=1;i<=9;i++){const s=document.createElement('div');s.className='slab';s.style.translate=`0 0 ${-i*2}px`;s.style.filter=`brightness(${1-i*.05})`;stg.insertBefore(s,document.querySelector('.bigp'))}
for(let i=0;i<7;i++){const e=document.createElement('i');e.style.setProperty('--x',(-22+Math.random()*44)+'%');e.style.setProperty('--dx',(-30+Math.random()*60)+'px');e.style.setProperty('--dl',(-Math.random()*6)+'s');e.style.setProperty('--du',(4.5+Math.random()*3)+'s');$('smoke').appendChild(e)}
document.querySelector('.bigp').style.backgroundImage=`url(${D[0][3]})`;
D.slice(1).forEach(d=>{const f=document.createElement('div');f.className='fl';f.style.backgroundImage=`url(${d[3]})`;stg.appendChild(f);fls.push(f)});
$('minp').textContent=fmt(Math.min(...D.map(d=>d[2])));
for(let i=0;i<12;i++){const e=document.createElement(i%3?'i':'b');e.style.setProperty('--x',(8+Math.random()*84)+'%');e.style.setProperty('--dl',(-Math.random()*5)+'s');e.style.setProperty('--du',(3+Math.random()*2.5)+'s');$('hsteam').appendChild(e)}
const waL=t=>'https://wa.me/'+PH+'?text='+encodeURIComponent(t);
// ===== TRAITEUR : demande de devis intelligente envoyée sur WhatsApp =====
(function(){
 const touched=new Set();let tried=false;const st={ev:'',sv:'',pl:new Set(),any:false},td=new Date(),iso=new Date(td-td.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 $('tdate').min=iso;
 const chip=(box,lab,fn)=>{const b=document.createElement('button');b.type='button';b.className='tc';b.textContent=lab;b.setAttribute('aria-pressed','false');b.onclick=()=>{fn(b);up()};box.appendChild(b);return b};
 const pr=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)};
 const single=(box,key,items)=>{const bs=items.map(v=>chip(box,v,b=>{st[key]=st[key]===v?'':v;touched.add(key);bs.forEach((x,i)=>pr(x,items[i]===st[key]))}))};
 single($('tev'),'ev',['Mariage','Baptême','Anniversaire','Dîner privé','Entreprise','Autre']);
 single($('tsv'),'sv',['Retrait','Livraison','Service sur place']);
 const pb=D.map((d,i)=>chip($('tpl'),d[0],b=>{st.any=false;st.pl.has(i)?st.pl.delete(i):st.pl.add(i);sync()}));
 const ab=chip($('tpl'),'Je ne sais pas, conseillez-moi',b=>{st.any=!st.any;if(st.any)st.pl.clear();sync()});
 function sync(){pb.forEach((b,i)=>pr(b,st.pl.has(i)));pr(ab,st.any)}
 [25,50,100,200].forEach(n=>chip($('tpre'),n+' pers.',()=>{$('tguests').value=n}));
 const gv=()=>Math.max(0,Math.floor(+$('tguests').value||0));
 $('gm').onclick=()=>{$('tguests').value=Math.max(1,gv()-5);up()};
 $('gp').onclick=()=>{$('tguests').value=Math.min(5000,(gv()||0)+5);up()};
 ['tdate','tguests','tplace','tname','tnote'].forEach(id=>$(id).addEventListener('input',up));
 function up(){
  const g=gv(),nm=$('tname').value.trim(),pl=$('tplace').value.trim(),dt=$('tdate').value,note=$('tnote').value.trim();
  document.querySelectorAll('#tpre .tc').forEach((b,i)=>pr(b,g===[25,50,100,200][i]));
  const pool=st.pl.size?[...st.pl]:D.map((_,i)=>i),avg=pool.reduce((s,i)=>s+D[i][2],0)/pool.length;
  const est=g?Math.round(g*avg/10)*10:0;$('est').hidden=!g;
  if(g){$('estv').textContent='≈ '+fmt0(est);$('estd').textContent=`${g} invité${g>1?'s':''} × ~${fmt(avg)} (${st.pl.size?'prix moyen des plats choisis':'prix moyen du menu'}). Le devis final est confirmé par SADIYA.`}
  const days=dt?Math.round((new Date(dt+'T00:00')-new Date(iso+'T00:00'))/864e5):99;$('tsoon').hidden=!(dt&&days<7);
  const bad={ev:!st.ev,date:!dt||days<0,guests:!g,place:!pl,name:!nm},lbl={ev:'le type d’événement',date:'la date',guests:'le nombre d’invités',place:'le lieu',name:'votre nom'};
  document.querySelectorAll('#traiteur .fg[data-f]').forEach(el=>{const k=el.dataset.f;el.classList.toggle('err',!!bad[k]&&(tried||touched.has(k)))});
  const miss=Object.keys(bad).filter(k=>bad[k]).map(k=>lbl[k]);
  const wa=$('twa');
  if(miss.length){wa.classList.add('off');wa.href='#traiteur';$('thint').textContent='Il manque : '+miss.join(', ')+'.';$('thint').style.display='block';return}
  wa.classList.remove('off');$('thint').style.display='none';
  const dd=new Date(dt+'T00:00').toLocaleDateString(LOCALE,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const plats=st.any||!st.pl.size?'À conseiller':[...st.pl].sort((a,b)=>a-b).map(i=>D[i][0]).join(', ');
  wa.href=waL(['Bonjour Les Délices de SADIYA, je souhaite un devis traiteur.','',`🎉 Événement : ${st.ev}`,`📅 Date : ${dd}`,`👥 Invités : ${g}`,`📍 Lieu : ${pl}`,st.sv?`🛵 Service : ${st.sv}`:'',`🍽️ Plats : ${plats}`,`💰 Estimation indicative : ≈ ${fmt(est)}`,`👤 Nom : ${nm}`,note?`📝 Remarques : ${note}`:''].filter((l,i)=>l!==''||i===1).join('\n'));
 }
 [['tdate','date'],['tguests','guests'],['tplace','place'],['tname','name']].forEach(([id,k])=>$(id).addEventListener('blur',()=>{touched.add(k);up()}));
 $('twa').addEventListener('click',e=>{if(!$('twa').classList.contains('off'))return;e.preventDefault();tried=true;up();const f=document.querySelector('#traiteur .fg.err');if(f){f.scrollIntoView({behavior:'smooth',block:'center'});const i=f.querySelector('input');i&&i.focus({preventScroll:true})}});
 up();
})();


function heroDraw(){const p=cl(scrollY/innerHeight,0,1),t=performance.now()/700,mob=innerWidth<700;
 $('hdr').classList.toggle('sc',scrollY>24);$('cue').style.opacity=cl(.6-p*2.4,0,.6);if(document.body.classList.contains('ready'))$('iw').querySelector('h1').classList.toggle('in',scrollY<innerHeight*.8);
 const iw=$('iw');iw.style.opacity=1-cl((p-.3)/.5,0,1);iw.style.transform=TX+`translateY(${-p*60}px) scale(${1+p*.25})`;
  hx+=(HX-hx)*.08;hy+=(HY-hy)*.08;const fd=1-cl(p*2,0,1);
  stg.style.setProperty('--ry',((hx+Math.sin(t*.55)*.3)*13*fd+p*30).toFixed(2)+'deg');stg.style.setProperty('--rx',(24+p*45-(hy+Math.cos(t*.45)*.22)*9*fd).toFixed(2)+'deg');
  const SW=stg.offsetWidth;fls.forEach((f,i)=>{const a=i/fls.length*6.283+t*.05,k=(.75+.04*Math.sin(i*2.7))*(1+p*1.3),sn=Math.sin(a);
  f.style.transform=TX+`translate3d(${Math.cos(a)*SW*k}px,${sn*SW*k*.8+Math.sin(t*1.4+i*1.7)*6}px,${sn*SW*k*.85}px) rotate(${p*160*(i%2?1:-1)}deg)`});
 const r=$('plats').getBoundingClientRect();tilt=lp(32,6,E(1-r.top/innerHeight))}
// Wheel
const wheel=$('wheel'),scn=$('scn'),pls=[];
D.forEach((d,i)=>{const e=document.createElement('div');e.className='pl';e.style.backgroundImage=`url(${d[3]})`;e.onclick=()=>{if(moved<6)go(i)};wheel.appendChild(e);pls.push(e);
 const t=document.createElement('i');t.onclick=()=>go(i);$('dts').appendChild(t)});
function go(i){const t=-i*step,d=mod(t-target+180,360)-180;target=target+d}
function nudge(k){target=Math.round(target/step)*step+k*step}
$('prev').onclick=()=>nudge(1);$('next').onclick=()=>nudge(-1);
scn.addEventListener('pointerdown',e=>{drag=true;moved=0;lastX=e.clientX;vel=0;scn.setPointerCapture(e.pointerId)});
scn.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lastX;lastX=e.clientX;moved+=Math.abs(dx);vel=dx;ang+=dx*.3;target=ang});
const up=()=>{if(!drag)return;drag=false;target=Math.round((ang+vel*5)/step)*step};scn.addEventListener('pointerup',up);scn.addEventListener('pointercancel',up);
scn.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();const n=performance.now();if(n-lastW>380){lastW=n;nudge(e.deltaX>0?-1:1)}}},{passive:false});
addEventListener('keydown',e=>{if(!vis)return;if(e.key==='ArrowLeft')nudge(1);if(e.key==='ArrowRight')nudge(-1)});
function frame(){requestAnimationFrame(frame);if(!vis)return;
 P=pls[0].offsetWidth;const R=P*1.45;SX+=(MX-SX)*.08;SY+=(MY-SY)*.08;if(!drag){ang+=(target-ang)*.12;if(Math.abs(target-ang)<.02)ang=target}
 wheel.style.transform=`translateZ(${-R}px) rotateX(${tilt-SY*5}deg) rotateY(${ang+SX*5}deg)`;
 let best=0,bd=999;pls.forEach((p,i)=>{const da=mod(i*step+ang+180,360)-180,c=Math.cos(da*Math.PI/180),ad=Math.abs(da);if(ad<bd){bd=ad;best=i}
  p.style.opacity=cl(.25+.75*(c+.35)/1.35,.25,1);p.style.transform=`rotateY(${i*step}deg) translateZ(${R}px) scale(${1+.1*cl((c-.8)/.2,0,1)})`});
 if(best!==cur&&bd<step/2)sel(best)}
function sel(i){const first=cur===-1;cur=i;const d=D[i];$('cnt').textContent=`0${i+1} / 0${N}`;$('nm2').textContent=d[0];$('ds').textContent=d[1];$('pr').textContent=fmt(d[2]);
 const inf=$('inf');inf.classList.remove('sw');void inf.offsetWidth;inf.classList.add('sw');
 $('chips').innerHTML=d[4].map((c,j)=>`<div class="cp" style="animation-delay:${.15+j*.09}s"><b>${c[0]}</b>${c[1]}</div>`).join('');
 $('dts').querySelectorAll('i').forEach((t,k)=>t.classList.toggle('on',k===i));ui()}
function compose(i){const fx=$('fx');fx.innerHTML='';const n=D[i][4].length,r=Math.max(innerWidth,500)*.42;
 D[i][4].forEach((c,j)=>{const e=document.createElement('div');e.className='fy';e.textContent=c[0];fx.appendChild(e);const a=j*6.283/n+Math.random()*.6,s=(j%2?1:-1);
  e.animate([{transform:`translate(-50%,-50%) translate(${Math.cos(a)*r}px,${Math.sin(a)*r*.6-90}px) rotate(${s*300}deg) scale(1.7)`,opacity:0},{opacity:1,offset:.2},{transform:'translate(-50%,-50%) rotate(0) scale(.9)',opacity:1,offset:.82},{transform:'translate(-50%,-30%) scale(.2)',opacity:0}],{duration:1000,delay:j*110,easing:'cubic-bezier(.3,.6,.3,1)',fill:'both'})});
 const b=document.createElement('div');b.className='bs';fx.appendChild(b);b.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(1.5)',opacity:0}],{duration:650,delay:900,fill:'both'})}
$('add').onclick=()=>add(cur,1,pls[cur]);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)cur=-1},{threshold:.35}).observe($('plats'));
addEventListener('scroll',heroDraw,{passive:true});addEventListener('resize',heroDraw);
// Orders
function fly(src,img){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const to=$('fcart').hidden?$('cartpill'):$('fcart'),a=src.getBoundingClientRect(),b=to.getBoundingClientRect();if(!a.width||!b.width)return;
 const e=document.createElement('div');e.className='fly';e.style.left=a.left+a.width/2-28+'px';e.style.top=a.top+a.height/2-28+'px';e.style.backgroundImage=`url(${img})`;document.body.appendChild(e);
 const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+b.height/2-(a.top+a.height/2);
 e.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.55}px,${dy*.55-70}px) scale(.85)`,opacity:1,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.25)`,opacity:.3}],{duration:780,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{e.remove();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump')}}
function add(i,d,src){const o=qty[i];qty[i]=Math.max(0,Math.min(99,qty[i]+d));ui();if(d>0&&qty[i]!==o){navigator.vibrate&&navigator.vibrate(10);if(src){fly(src,D[i][3]);toast(D[i][0]+' ajouté au panier')}}}
const mode=()=>document.querySelector('input[name="md"]:checked').value;
function ui(){try{localStorage.setItem('sadiya-cart',JSON.stringify({q:qty,f:[$('nm').value,mode(),$('ad').value,$('nt').value]}))}catch(e){}
 document.querySelectorAll('.q span').forEach((s,i)=>s.textContent=qty[i]);if(cur>=0)$('add').textContent=qty[cur]?`✓ ${qty[cur]} au panier · +1`:'+ Ajouter au panier';
 let tot=0,n=0,h='',msg='';const IC=k=>`<svg class="i" aria-hidden="true"><use href="#i-${k}"/></svg>`;
 D.forEach((d,i)=>{if(qty[i]){const l=qty[i]*d[2];tot+=l;n+=qty[i];h+=`<div class="ln"><img src="${d[3]}" alt="" width="64" height="64"><div class="ln-i"><span class="lt">${d[0]}</span><span class="lu">${fmt(d[2])}</span><span class="lq"><button type="button" data-i="${i}" data-d="-1" aria-label="Retirer un ${d[0]}">${IC('minus')}</button><b>${qty[i]}</b><button type="button" data-i="${i}" data-d="1" aria-label="Ajouter un ${d[0]}">${IC('plus')}</button></span></div><div class="ln-r"><span class="lp">${fmt(l)}</span><button type="button" class="rm" data-i="${i}" data-d="-99" aria-label="Supprimer ${d[0]}">${IC('trash')}</button></div></div>`;msg+=`- ${qty[i]} × ${d[0]} (${fmt(l)})\n`}});
 $('lines').innerHTML=h||'<div class="empty"><p>Votre panier est vide.</p><a class="btn" href="#plats" data-close>Découvrir la carte</a></div>';
 $('total').textContent=fmt(tot);$('cartpill').innerHTML=n?`Panier<span class="cc">${n}</span>`:'Panier';$('fcart').hidden=!n;$('fcn').textContent=n;$('fcart').setAttribute('aria-label',`Ouvrir mon panier (${n} plat${n>1?'s':''})`);$('clr').hidden=!n;$('dform').hidden=!n;
 const liv=mode()==='Livraison';$('adw').hidden=!liv;document.body.classList.toggle('has-cart',!!n);
 const wa=$('wa'),needAd=liv&&!$('ad').value.trim();
 if(!n||needAd){wa.classList.add('off');wa.setAttribute('aria-disabled','true');wa.href='#commande';$('hint').textContent=!n?'Ajoutez au moins un plat pour activer l’envoi.':'Indiquez votre adresse ou zone pour la livraison.';$('hint').style.display='block';return}
 $('hint').style.display='none';wa.classList.remove('off');wa.setAttribute('aria-disabled','false');
 const nm=$('nm').value.trim(),nt=$('nt').value.trim();
 wa.href='https://wa.me/'+PH+'?text='+encodeURIComponent((`Bonjour Les Délices de SADIYA, je souhaite commander :\n${msg}Total : ${fmt(tot)}\n${nm?'Nom : '+nm+'\n':''}Mode : ${mode()}\n${liv?'Adresse : '+$('ad').value.trim()+'\n':''}${nt?'Remarques : '+nt:''}`).trimEnd())}
$('menu').innerHTML=D.map((d,i)=>`<div class="mc"><div class="fi"><div class="ff"><img src="${d[3]}" alt="${d[0]} : ${d[1].replace(/\.$/,'').toLowerCase()}" loading="lazy" decoding="async"><div class="b"><h3>${d[0]}</h3><small>${d[1]}</small><div class="pr" style="font-size:19px">${fmt(d[2])}</div><div class="q"><button data-d="-1" data-i="${i}">−</button><span>0</span><button data-d="1" data-i="${i}">+</button></div><button class="fl3">Ingrédients ↻</button></div></div><div class="fb"><h3 style="margin:0">${d[0]}</h3><ul>${d[4].map(c=>`<li><b>${c[0]}</b>${c[1]}</li>`).join('')}</ul><button class="fl3">↻ Retour</button></div></div></div>`).join('');
document.querySelectorAll('.q button').forEach(b=>b.onclick=()=>add(+b.dataset.i,+b.dataset.d,b.closest('.mc').querySelector('img')));
$('lines').addEventListener('click',e=>{if(e.target.closest('[data-close]')){openD(false);return}const b=e.target.closest('button[data-i]');if(!b)return;const i=b.dataset.i,d=+b.dataset.d;add(+i,d);const nb=$('lines').querySelector(`button[data-i="${i}"][data-d="${d===-99?-1:d}"]`)||$('lines').querySelector('button[data-i]');if(nb)nb.focus();else $('cx').focus()});$('clr').onclick=()=>{qty.fill(0);ui()};
try{const sv=JSON.parse(localStorage.getItem('sadiya-cart')||'null');if(sv){(sv.q||[]).forEach((v,i)=>{if(i<qty.length)qty[i]=Math.max(0,Math.min(99,v|0))});const f=sv.f||[];if(typeof f[0]==='string')$('nm').value=f[0];const r=[...document.querySelectorAll('input[name="md"]')].find(x=>x.value===f[1]);if(r)r.checked=true;if(typeof f[2]==='string')$('ad').value=f[2];if(typeof f[3]==='string')$('nt').value=f[3]}}catch(e){}
['nm','ad','nt'].forEach(id=>$(id).addEventListener('input',ui));document.querySelectorAll('input[name="md"]').forEach(r=>r.addEventListener('change',ui));ui();heroDraw();frame();
function splitW(el){let k=0;(function w(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const sp=document.createElement('span');sp.className='wd';sp.style.setProperty('--i',k++);sp.textContent=t;f.append(sp)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')w(c)})})(el)}
splitW($('iw').querySelector('h1'));document.querySelectorAll('.rv').forEach(splitW);
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));document.querySelectorAll('.mc').forEach((c,i)=>{c.style.setProperty('--dl',(i%4)*90+'ms');io.observe(c)});
document.querySelectorAll('.fl3').forEach(b=>b.onclick=()=>b.closest('.mc').classList.toggle('flip'));
$('ld').querySelector('img').src=$('hl').src;
setTimeout(()=>{$('ld').classList.add('out');document.body.classList.add('ready');$('iw').querySelector('h1').classList.add('in')},1500);setTimeout(()=>$('ld').remove(),2600);
const T='Thiebou jeun ✦ Paella ✦ Mafé ✦ Yassa guinar ✦ Soupe kandia ✦ Thiebou yapp ✦ Fouti ✦ ';$('mqd').textContent=T.repeat(6);
const st=$('steam');for(let i=0;i<14;i++){const e=document.createElement(i%3?'i':'b');e.style.setProperty('--x',(8+Math.random()*84)+'%');e.style.setProperty('--dl',(-Math.random()*5)+'s');e.style.setProperty('--du',(3+Math.random()*2.5)+'s');st.appendChild(e)}
scn.addEventListener('pointermove',e=>{const r=scn.getBoundingClientRect();MX=((e.clientX-r.left)/r.width-.5)*2;MY=((e.clientY-r.top)/r.height-.5)*2});scn.addEventListener('pointerleave',()=>{MX=0;MY=0});
addEventListener('deviceorientation',e=>{if(e.gamma!=null&&e.beta!=null){MX=cl(e.gamma/25,-1,1);MY=cl((e.beta-45)/25,-1,1)}});
document.querySelectorAll('.btn,.pill,.arr').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left-r.width/2)*.3+'px');b.style.setProperty('--my',(e.clientY-r.top-r.height/2)*.3+'px')});b.addEventListener('pointerleave',()=>{b.style.setProperty('--mx','0px');b.style.setProperty('--my','0px')})});
if(false){document.body.classList.add('hc');const c1=$('cur'),c2=$('cur2');let x=-50,y=-50,rx=-50,ry=-50;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c1.style.transform=`translate(${x}px,${y}px)`;const el=e.target.closest&&e.target.closest('a,button,select,input,textarea,.pl,.mc .ff,.dts i');c2.classList.toggle('big',!!el);c2.textContent=e.target.closest&&e.target.closest('.pl')?'‹ ›':''});
 (function l(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;c2.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(l)})()}
const dr=$('drawer'),ov=$('ov');let lastF=null;dr.inert=true;function openD(o){if(o)lastF=document.activeElement;dr.classList.toggle('on',o);ov.classList.toggle('on',o);dr.inert=!o;document.body.style.overflow=o?'hidden':'';if(o)setTimeout(()=>$('cx').focus(),60);else if(lastF&&lastF.focus){lastF.focus();lastF=null}}
$('cartpill').addEventListener('click',e=>{e.preventDefault();openD(true)});$('fcart').onclick=()=>openD(true);$('open2').addEventListener('click',e=>{e.preventDefault();openD(true)});$('cx').onclick=()=>openD(false);ov.onclick=()=>openD(false);addEventListener('keydown',e=>{if(e.key==='Escape')openD(false)});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function hl(){requestAnimationFrame(hl);if(scrollY<innerHeight)heroDraw()})();

// ===== PREMIUM : 3D, effets et fonctions modernes =====
(function(){
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 // Hero : l'assiette suit le pointeur en 3D (et le gyroscope sur téléphone), lumière douce qui suit la souris
 addEventListener('pointermove',e=>{if(scrollY>innerHeight)return;HX=(e.clientX/innerWidth-.5)*2;HY=(e.clientY/innerHeight-.5)*2;hero.style.setProperty('--sx',e.clientX+'px');hero.style.setProperty('--sy',e.clientY+'px')},{passive:true});
 addEventListener('deviceorientation',e=>{if(e.gamma!=null&&e.beta!=null){HX=cl(e.gamma/30,-1,1);HY=cl((e.beta-50)/30,-1,1)}});
 // Cartes du menu : inclinaison 3D + reflet lumineux (souris uniquement)
 if(fine&&!calm)document.querySelectorAll('.mc').forEach(c=>{
  c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   c.style.setProperty('--ty',((x-.5)*12).toFixed(2)+'deg');c.style.setProperty('--tx',((.5-y)*10).toFixed(2)+'deg');c.style.setProperty('--gx',(x*100).toFixed(1)+'%');c.style.setProperty('--gy',(y*100).toFixed(1)+'%')});
  c.addEventListener('pointerleave',()=>{c.style.setProperty('--tx','0deg');c.style.setProperty('--ty','0deg')})});
 // Bandeau défilant : accélère quand on fait défiler la page
 const mqa=$('mqd').getAnimations&&$('mqd').getAnimations()[0];
 if(mqa&&!calm){let ly=scrollY,sv=0;(function m(){requestAnimationFrame(m);const y=scrollY;sv+=(Math.abs(y-ly)-sv)*.1;ly=y;mqa.playbackRate=1+Math.min(sv*.35,6)})()}
 // Pied de page, partage, données structurées, application installable
 $('yr').textContent=new Date().getFullYear();$('fwa').href=waL('Bonjour Les Délices de SADIYA, j’ai une question.');
 $('share').onclick=async()=>{const url=location.href.split('#')[0],b=$('share'),s=b.querySelector('span');let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){try{const t=document.createElement('textarea');t.value=url;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}catch(e2){}}
  if(!ok&&navigator.share){navigator.share({title:document.title,url}).catch(()=>{});return}
  s.textContent=ok?'Lien copié':'Copiez l’adresse du navigateur';b.classList.toggle('done',ok);b.querySelector('use').setAttribute('href',ok?'#i-check':'#i-share');
  setTimeout(()=>{s.textContent='Partager le site';b.classList.remove('done');b.querySelector('use').setAttribute('href','#i-share')},2200)};
 const ld=document.createElement('script');ld.type='application/ld+json';
 ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Restaurant',name:'Les Délices de SADIYA',description:'Restaurant et traiteur événementiel sénégalais.',servesCuisine:'Sénégalaise',hasMenu:{'@type':'Menu',hasMenuSection:{'@type':'MenuSection',name:'Plats',hasMenuItem:D.map(d=>({'@type':'MenuItem',name:d[0],description:d[1],offers:{'@type':'Offer',price:d[2].toFixed(2),priceCurrency:CURRENCY}}))}}});document.head.appendChild(ld);
 if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();

// ===== Étincelles dorées (canvas) =====
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const cv=$('spark'),x=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);let W=0,H=0;
 const rs=()=>{W=cv.width=hero.clientWidth*dpr;H=cv.height=hero.clientHeight*dpr};rs();addEventListener('resize',rs);
 const ps=Array.from({length:innerWidth<700?34:70},()=>({x:Math.random(),y:Math.random(),z:Math.random(),s:Math.random()*.5+.15,ph:Math.random()*6.28}));
 (function f(){requestAnimationFrame(f);if(scrollY>innerHeight)return;x.clearRect(0,0,W,H);const t=performance.now()/1500;
  ps.forEach(p=>{p.y-=p.s*.0008*(1+p.z);p.x+=Math.sin(t+p.ph)*.0004;if(p.y<-.05){p.y=1.05;p.x=Math.random()}
   const r=(1+p.z*3.2)*dpr,px=p.x*W-hx*26*p.z*dpr,py=p.y*H,g=x.createRadialGradient(px,py,0,px,py,r*3);
   g.addColorStop(0,`rgba(255,205,120,${.3+p.z*.55})`);g.addColorStop(1,'rgba(255,150,50,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r*3,0,6.283);x.fill()})})()})();

// ===== Toast, filtres de la carte, menu mobile =====
let tt=0;function toast(t){$('toastt').textContent=t;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2600)}
$('toastb').onclick=()=>{$('toast').classList.remove('on');openD(true)};
(function(){const cats=['Tous',...CATS.filter(c=>D.some(d=>d[5]===c))],box=$('filters'),g=$('menu');let ft=0;
 box.innerHTML=cats.map((c,i)=>`<button type="button" class="tc${i?'':' on'}" data-c="${c}" aria-pressed="${!i}">${c}</button>`).join('');
 D.forEach((d,i)=>{g.children[i].dataset.c=d[5]});
 box.addEventListener('click',e=>{const b=e.target.closest('.tc');if(!b)return;box.querySelectorAll('.tc').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});g.classList.add('out');clearTimeout(ft);
  ft=setTimeout(()=>{[...g.children].forEach(el=>{el.hidden=!(b.dataset.c==='Tous'||el.dataset.c===b.dataset.c)});g.classList.remove('out')},180)});
 const mn=$('mnav'),bg=$('burger'),hd=$('hdr'),set=o=>{mn.hidden=!o;bg.setAttribute('aria-expanded',o);hd.classList.toggle('mopen',o)};
 bg.onclick=()=>set(mn.hidden);mn.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){set(false);bg.focus()}})})();
