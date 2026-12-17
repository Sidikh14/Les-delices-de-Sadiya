
const fmt=n=>new Intl.NumberFormat('fr-CA',{style:'currency',currency:'CAD'}).format(n);
const qty=D.map(()=>0),$=id=>document.getElementById(id),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),E=x=>{x=cl(x,0,1);return 1-Math.pow(1-x,3)},lp=(a,b,v)=>a+(b-a)*v;
const N=D.length,step=360/N,TX='translate(-50%,-50%) ',mod=(a,n)=>((a%n)+n)%n;
let MX=0,MY=0,SX=0,SY=0,ang=0,target=0,vel=0,drag=false,moved=0,lastX=0,cur=-1,vis=false,tilt=6,P=300,lastW=0;
// Hero floaters
const EM=['🐟','🥕','🍅','🧅','🍋','🌶️','🥜','🍗','🦐','🍚','🌿','🧄'],hero=$('hero');
// Hero : assiette principale, photos en orbite, bulle de prix, vapeur, liens WhatsApp
const stg=$('stage'),fls=[];
document.querySelector('.bigp').style.backgroundImage=`url(${D[0][3]})`;
D.slice(1).forEach(d=>{const f=document.createElement('div');f.className='fl';f.style.backgroundImage=`url(${d[3]})`;stg.appendChild(f);fls.push(f)});
$('minp').textContent=fmt(Math.min(...D.map(d=>d[2])));
for(let i=0;i<12;i++){const e=document.createElement(i%3?'i':'b');e.style.setProperty('--x',(8+Math.random()*84)+'%');e.style.setProperty('--dl',(-Math.random()*5)+'s');e.style.setProperty('--du',(3+Math.random()*2.5)+'s');$('hsteam').appendChild(e)}
const waL=t=>'https://wa.me/'+PH+'?text='+encodeURIComponent(t);
$('hwa').href=waL('Bonjour Les Délices de SADIYA, je souhaite passer une commande.');
// ===== TRAITEUR : demande de devis intelligente envoyée sur WhatsApp =====
(function(){
 const st={ev:'',sv:'',pl:new Set(),any:false},td=new Date(),iso=new Date(td-td.getTimezoneOffset()*6e4).toISOString().slice(0,10);
 $('tdate').min=iso;
 const chip=(box,lab,fn)=>{const b=document.createElement('button');b.type='button';b.className='tc';b.textContent=lab;b.setAttribute('aria-pressed','false');b.onclick=()=>{fn(b);up()};box.appendChild(b);return b};
 const pr=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)};
 const single=(box,key,items)=>{const bs=items.map(v=>chip(box,v,b=>{st[key]=st[key]===v?'':v;bs.forEach((x,i)=>pr(x,items[i]===st[key]))}))};
 single($('tev'),'ev',['Mariage','Baptême','Anniversaire','Entreprise','Cérémonie','Autre']);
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
  if(g){$('estv').textContent='≈ '+est.toLocaleString('fr-CA')+' $';$('estd').textContent=`${g} invité${g>1?'s':''} × ~${fmt(avg)} (${st.pl.size?'prix moyen des plats choisis':'prix moyen du menu'}). Le devis final est confirmé par SADIYA.`}
  const days=dt?Math.round((new Date(dt+'T00:00')-new Date(iso+'T00:00'))/864e5):99;$('tsoon').hidden=!(dt&&days<7);
  const miss=[];if(!st.ev)miss.push('le type d’événement');if(!dt||days<0)miss.push('la date');if(!g)miss.push('le nombre d’invités');if(!pl)miss.push('le lieu');if(!nm)miss.push('votre nom');
  const wa=$('twa');
  if(miss.length){wa.classList.add('off');wa.href='#traiteur';$('thint').textContent='Il manque : '+miss.join(', ')+'.';$('thint').style.display='block';return}
  wa.classList.remove('off');$('thint').style.display='none';
  const dd=new Date(dt+'T00:00').toLocaleDateString('fr-CA',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  const plats=st.any||!st.pl.size?'À conseiller':[...st.pl].sort((a,b)=>a-b).map(i=>D[i][0]).join(', ');
  wa.href=waL(['Bonjour Les Délices de SADIYA, je souhaite un devis traiteur.','',`🎉 Événement : ${st.ev}`,`📅 Date : ${dd}`,`👥 Invités : ${g}`,`📍 Lieu : ${pl}`,st.sv?`🛵 Service : ${st.sv}`:'',`🍽️ Plats : ${plats}`,`💰 Estimation indicative : ≈ ${fmt(est)}`,`👤 Nom : ${nm}`,note?`📝 Remarques : ${note}`:''].filter((l,i)=>l!==''||i===1).join('\n'));
 }
 up();
})();


function heroDraw(){const p=cl(scrollY/innerHeight,0,1),t=performance.now()/700,mob=innerWidth<700;
 $('hdr').classList.toggle('sc',scrollY>24);$('cue').style.opacity=cl(.6-p*2.4,0,.6);if(document.body.classList.contains('ready'))$('iw').querySelector('h1').classList.toggle('in',scrollY<innerHeight*.8);
 const iw=$('iw');iw.style.opacity=1-cl((p-.3)/.5,0,1);iw.style.transform=TX+`translateY(${-p*60}px) scale(${1+p*.25})`;
  const SW=stg.offsetWidth;fls.forEach((f,i)=>{const a=i/fls.length*6.283+t*.05,k=(.75+.04*Math.sin(i*2.7))*(1+p*1.3);
  f.style.transform=TX+`translate(${Math.cos(a)*SW*k}px,${Math.sin(a)*SW*k+Math.sin(t*1.4+i*1.7)*6}px) rotate(${p*160*(i%2?1:-1)}deg)`});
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
$('add').onclick=()=>add(cur,1);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)cur=-1},{threshold:.35}).observe($('plats'));
addEventListener('scroll',heroDraw,{passive:true});addEventListener('resize',heroDraw);
// Orders
function add(i,d){qty[i]=Math.max(0,qty[i]+d);ui();const p=$('cartpill');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}
function ui(){document.querySelectorAll('.q span').forEach((s,i)=>s.textContent=qty[i]);if(cur>=0)$('add').textContent=qty[cur]?`✓ ${qty[cur]} au panier · +1`:'+ Ajouter au panier';
 let tot=0,n=0,h='',msg='';D.forEach((d,i)=>{if(qty[i]){const l=qty[i]*d[2];tot+=l;n+=qty[i];h+=`<div class="ln"><span>${qty[i]} × ${d[0]}</span><span>${fmt(l)}</span></div>`;msg+=`- ${qty[i]} × ${d[0]} (${fmt(l)})\n`}});
 $('lines').innerHTML=h||'<div class="ln"><span>Panier vide</span></div>';$('total').textContent=fmt(tot);$('cartpill').textContent=n?`Panier · ${n} · ${fmt(tot)}`:'Panier';$('fcart').hidden=!n;$('fcn').textContent=n;
 const wa=$('wa');if(!n){wa.classList.add('off');wa.href='#commande';$('hint').style.display='block';return}
 $('hint').style.display='none';wa.classList.remove('off');
 wa.href='https://wa.me/'+PH+'?text='+encodeURIComponent(`Bonjour Les Délices de SADIYA, je souhaite commander :\n${msg}Total : ${fmt(tot)}\nNom : ${$('nm').value}\nMode : ${$('md').value}\nAdresse : ${$('ad').value}\nRemarques : ${$('nt').value}`)}
$('menu').innerHTML=D.map((d,i)=>`<div class="mc"><div class="fi"><div class="ff"><img src="${d[3]}" alt="${d[0]}"><div class="b"><h3>${d[0]}</h3><small>${d[1]}</small><div class="pr" style="font-size:19px">${fmt(d[2])}</div><div class="q"><button data-d="-1" data-i="${i}">−</button><span>0</span><button data-d="1" data-i="${i}">+</button></div><button class="fl3">Ingrédients ↻</button></div></div><div class="fb"><h3 style="margin:0">${d[0]}</h3><ul>${d[4].map(c=>`<li><b>${c[0]}</b>${c[1]}</li>`).join('')}</ul><button class="fl3">↻ Retour</button></div></div></div>`).join('');
document.querySelectorAll('.q button').forEach(b=>b.onclick=()=>add(+b.dataset.i,+b.dataset.d));
['nm','md','ad','nt'].forEach(id=>$(id).addEventListener('input',ui));ui();heroDraw();frame();
function splitW(el){let k=0;(function w(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const sp=document.createElement('span');sp.className='wd';sp.style.setProperty('--i',k++);sp.textContent=t;f.append(sp)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')w(c)})})(el)}
splitW($('iw').querySelector('h1'));document.querySelectorAll('.rv').forEach(splitW);
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));document.querySelectorAll('.mc').forEach((c,i)=>{c.style.transitionDelay=(i%4)*90+'ms';io.observe(c)});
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
const dr=$('drawer'),ov=$('ov');function openD(o){dr.classList.toggle('on',o);ov.classList.toggle('on',o);document.body.style.overflow=o?'hidden':''}
$('cartpill').addEventListener('click',e=>{e.preventDefault();openD(true)});$('fcart').onclick=()=>openD(true);$('open2').addEventListener('click',e=>{e.preventDefault();openD(true)});$('cx').onclick=()=>openD(false);ov.onclick=()=>openD(false);addEventListener('keydown',e=>{if(e.key==='Escape')openD(false)});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function hl(){requestAnimationFrame(hl);if(scrollY<innerHeight)heroDraw()})();
