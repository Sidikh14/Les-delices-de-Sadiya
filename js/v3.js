(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mk=c=>{const e=document.createElement('div');e.className=c;document.body.appendChild(e);return e};
// ===== Défilement 3D : tout est incurvé comme un tambour, les sections se redressent en arrivant =====
const T=[...document.querySelectorAll('#commande h2.t,#commande .sub,#commande>div:last-child,.mc,.tr-intro,.tf,.ft-in')];T.forEach(e=>e.classList.add('d3'));
const S=[$('plats'),$('commande'),$('traiteur'),document.querySelector('footer')],ids=['hero','plats','commande','traiteur'],sp=document.createElement('i');sp.className='sp';document.body.appendChild(sp);
const nv=document.createElement('nav');nv.className='dn';nv.setAttribute('aria-label','Sections');nv.innerHTML=ids.map((a,i)=>`<a href="#${a}" aria-label="${['Accueil','Plats','Commande','Traiteur'][i]}"><span>${['Accueil','Plats','Commande','Traiteur'][i]}</span></a>`).join('');document.body.appendChild(nv);
(function tick(){requestAnimationFrame(tick);const h=innerHeight,m=document.documentElement.scrollHeight-h;sp.style.transform=`scaleX(${m>0?cl(scrollY/m,0,1):0})`;
 if(!calm){T.forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)return;const d=cl((r.top+r.height/2-h/2)/(h/2+r.height/2),-1,1),a=d*d;e.style.setProperty('--d',(d<0?-a:a).toFixed(3));e.style.setProperty('--a',a.toFixed(3))});
  S.forEach(s=>{const r=s.getBoundingClientRect(),k=E((h-r.top)/(h*.75));s.style.transformOrigin='50% 0';s.style.transform=k>.995||r.top>h?'':`perspective(1500px) rotateX(${(1-k)*14}deg) scale(${.94+.06*k})`})}
 let c=0;ids.forEach((id,i)=>{if($(id).getBoundingClientRect().top<h*.5)c=i});[...nv.children].forEach((a,i)=>a.classList.toggle('on',i===c))})();
// ===== Ajout au panier : plat qui vole + étincelles + carte « ajouté » + toast =====
const burst=(x,y,n)=>{if(calm)return;for(let i=0;i<n;i++){const e=mk('bp'),a=i/n*6.283+Math.random(),r=40+Math.random()*50;e.style.left=x+'px';e.style.top=y+'px';e.style.background=i%3?'#f3b45f':'#ba282d';
 e.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(0)`,opacity:0}],{duration:700+Math.random()*300,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=()=>e.remove()}};
fly=function(src,img){if(calm)return;const to=$('fcart'),a=src.getBoundingClientRect(),b=to.getBoundingClientRect();if(!a.width||!b.width)return;
 const x0=a.left+a.width/2,y0=a.top+a.height/2,dx=b.left+b.width/2-x0,dy=b.top+b.height/2-y0,e=mk('fly');e.style.left=x0-28+'px';e.style.top=y0-28+'px';e.style.backgroundImage=`url(${img})`;burst(x0,y0,8);
 const iv=setInterval(()=>{const r=e.getBoundingClientRect(),g=mk('gh');g.style.cssText+=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;g.animate({opacity:[.5,0],scale:[1,.3]},{duration:420}).onfinish=()=>g.remove()},55);
 e.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${dx*.45}px,${dy*.45-110}px) scale(1.25) rotate(200deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.2) rotate(540deg)`,opacity:.4}],{duration:900,easing:'cubic-bezier(.45,0,.25,1)'}).onfinish=()=>{clearInterval(iv);e.remove();to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump');burst(b.left+b.width/2,b.top+b.height/2,14)}};
let tt,jl=-1;const ts=mk('tst');ts.setAttribute('role','status');ts.innerHTML='<img alt=""><div><b></b><small></small></div><button type="button">Voir le panier</button>';ts.querySelector('button').onclick=()=>{ts.classList.remove('on');openD(true)};
function pop(i,src){const c=src.closest&&src.closest('.mc'),el=c?c.querySelector('.ff'):$('add'),d=D[i],q=qty[i];el.classList.remove('ok');void el.offsetWidth;el.classList.add('ok');setTimeout(()=>el.classList.remove('ok'),1400);
 ts.querySelector('img').src=d[3];ts.querySelector('b').textContent=d[0]+' ajouté ✓';ts.querySelector('small').textContent=`${q} au panier · ${fmt(q*d[2])}`;ts.classList.remove('on');void ts.offsetWidth;ts.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>ts.classList.remove('on'),3200)}
const _add=add;add=function(i,d,src){const o=qty[i];if(d>0)jl=i;_add(i,d,src);if(d>0&&src&&qty[i]!==o)pop(i,src)};
const _ui=ui;ui=function(){_ui();dec()};
function dec(){let n=0,t=0;qty.forEach((q,i)=>{n+=q;t+=q*D[i][2]});const f=$('fcart');f.hidden=false;f.dataset.n=n;f.dataset.t=n?fmt(t):'Panier';
 document.querySelectorAll('.mc').forEach((c,i)=>{c.classList.toggle('has',qty[i]>0);c.querySelector('.ff').dataset.q=qty[i]});
 document.querySelectorAll('#lines .ln').forEach(l=>{const b=l.querySelector('button[data-i]');if(!b)return;const i=+b.dataset.i;l.insertAdjacentHTML('afterbegin',`<img class="lth" src="${D[i][3]}" alt="">`);if(i===jl)l.classList.add('new')});
 if(!n)$('lines').innerHTML='<div class="emp"><span>🍽️</span><p>Votre panier est vide</p><a class="btn" href="#plats">Découvrir nos plats</a></div>';jl=-1}
$('lines').addEventListener('click',e=>{if(e.target.closest('.emp a'))openD(false)});ui();
// ===== Traiteur : icônes, progression, inclinaison 3D =====
const em={Mariage:'💍',Baptême:'👶',Anniversaire:'🎂',Entreprise:'💼',Cérémonie:'🎊',Autre:'✨',Retrait:'🛍️',Livraison:'🛵','Service sur place':'🍽️'};
document.querySelectorAll('#tev .tc,#tsv .tc').forEach(b=>b.textContent=em[b.textContent]+' '+b.textContent);
const tf=document.querySelector('.tf'),bar=document.createElement('div');bar.className='tp';bar.innerHTML='<i></i><small></small>';tf.prepend(bar);
const pg=()=>{const n=[!!document.querySelector('#tev .tc.on'),!!$('tdate').value,+$('tguests').value>0,!!$('tplace').value.trim(),!!$('tname').value.trim()].filter(Boolean).length;bar.firstChild.style.width=n*20+'%';bar.lastChild.textContent=n===5?'Prête à envoyer 🎉':`Étape ${n} sur 5`};
tf.addEventListener('input',()=>setTimeout(pg));tf.addEventListener('click',()=>setTimeout(pg));pg();
if(!calm&&matchMedia('(hover:hover)').matches){tf.addEventListener('pointermove',e=>{const r=tf.getBoundingClientRect();tf.style.setProperty('--ty',((e.clientX-r.left)/r.width-.5)*4+'deg');tf.style.setProperty('--tx',(.5-(e.clientY-r.top)/r.height)*3+'deg')});tf.addEventListener('pointerleave',()=>{tf.style.setProperty('--tx','0deg');tf.style.setProperty('--ty','0deg')})}
})();
