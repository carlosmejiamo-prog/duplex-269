(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
// barra superior
const barra=$('.barra');
const tope=()=>barra.classList.toggle('solida',$('.titulo').getBoundingClientRect().top<barra.offsetHeight+12);addEventListener('scroll',tope,{passive:true});addEventListener('resize',tope);tope();
// videos mudos: cargan y corren solo cuando se ven
const rotulo=(b,v)=>{b.textContent=v.paused?'Reproducir':'Pausar'};
const mudo=(v,b,cargar)=>{let manual=quieto;const ir=()=>{cargar();v.play().catch(()=>{})};
 ['play','pause'].forEach(t=>v.addEventListener(t,()=>rotulo(b,v)));rotulo(b,v);
 b.addEventListener('click',()=>{if(v.paused){manual=false;ir()}else{manual=true;v.pause()}});
 return new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!manual)ir()}else v.pause()},{threshold:.35}).observe(v)};
$$('.clip').forEach(c=>{const v=$('video',c);mudo(v,$('.pausa',c),()=>{if(!v.src)v.src=v.dataset.src})});
const pv=$('.portada>video'),pb=$('.portada .pausa');pb.hidden=false;
pv.addEventListener('playing',()=>pv.classList.add('listo'),{once:true});
const inicio=()=>mudo(pv,pb,()=>{if(!pv.src)pv.src=innerWidth<innerHeight?pv.dataset.v:pv.dataset.h});
document.readyState==='complete'?inicio():addEventListener('load',inicio);
const vp=$('#principal-video');if(innerWidth<=innerHeight)vp.poster=vp.dataset.posterV;
// indice del recorrido
const enl=new Map($$('.indice a').map(a=>[a.hash.slice(1),a]));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;enl.forEach(a=>a.removeAttribute('aria-current'));const a=enl.get(e.target.id);a.setAttribute('aria-current','true');const u=a.closest('ul');u.scrollTo({left:a.offsetLeft-u.clientWidth/2+a.offsetWidth/2,behavior:quieto?'auto':'smooth'})}),{rootMargin:'-35% 0px -60%'});
$$('.espacio').forEach(e=>io.observe(e));
// visor de fotos
const F=JSON.parse($('#fotos').textContent),d=$('.visor'),im=$('img',d),pie=$('.pie',d);let n=0,x0=null,y0=0;
const ver=i=>{n=(i+F.length)%F.length;const f=F[n];im.onerror=()=>{im.onerror=null;im.src=f.j};im.src=f.a;im.alt=f.t;pie.textContent=`${f.t} (${n+1} de ${F.length})`;[1,-1].forEach(k=>{new Image().src=F[(n+k+F.length)%F.length].a})};
$$('[data-foto]').forEach(b=>b.addEventListener('click',()=>{ver(+b.dataset.foto);d.showModal();document.documentElement.style.overflow='hidden'}));
d.addEventListener('close',()=>{document.documentElement.style.overflow=''});
$('.cerrar',d).onclick=()=>d.close();$('.ant',d).onclick=()=>ver(n-1);$('.sig',d).onclick=()=>ver(n+1);
d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')ver(n+1);if(e.key==='ArrowLeft')ver(n-1)});
d.addEventListener('pointerdown',e=>{x0=e.isPrimary?e.clientX:null;y0=e.clientY});
d.addEventListener('pointerup',e=>{if(x0===null)return;const x=e.clientX-x0;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(e.clientY-y0))ver(n+(x<0?1:-1));x0=null});
im.draggable=false;
})();
