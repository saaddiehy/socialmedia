(()=>{
const WEBP=new Set(['ice-pick-scoops','ice-pick-lollies','ramadan-chocolate','ramadan-discount','ramadan-greeting','zt-heiwa','zt-manzoku','zt-rirakkusu','zt-yorokobi']);
const I=n=>`images/${n}.${WEBP.has(n)?'webp':'jpg'}`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* ---------- content ---------- */
const D={
  iceT:[2,3,4].map(i=>[`ice-teaser-${i}`,'Coming soon teaser '+i]),
  iceF:[['ice-flavour-1','Stay cool line art'],['ice-flavour-2','Mochi skewer'],['ice-flavour-3','Mango popsicle']],
  iceP:[['ice-pick-scoops','Take your pick: ice cream scoops menu'],['ice-pick-mango','Mango Sunshine ice lolly'],['ice-pick-lollies','Take your pick: ice lolly menu']],
  b2b:[['b2b-1','Outsourced food production ad'],['b2b-2','Plant based ice cream ad'],['b2b-3','Private label ad']],
  ram:[['ramadan-chocolate','Chocolate ice cream, Ramadan Kareem'],['ramadan-discount','Ramadan discount promotion'],['ramadan-greeting','Corporate Ramadan greeting']],
  wings:[['wings-coral','Wings post, consumer version'],['wings-blue','Wings post, trade version']],
  ali:[['aligners-square','Aligners square post'],['aligners-story','Aligners story post']],
};
const T={'ramadan-wall':'Ramadan post collection','zeitaku-brand':'Zeitaku Christmas brand board'};
const THEMES={
  hero:    ['#eaf1fa','#f4f8fd','#a9cdf5','#262626','#2f6fe0'],
  end:     ['#07061c','#1d1160','#7b4dff','#ffffff','#b49cff'],
  ice:     ['#0753b8','#1fa6ee','#8fe3ff','#ffffff','#f9d52b'],
  b2b:     ['#03241a','#0b5a3c','#19c37d','#eafff5','#8ff0bf'],
  ramadan: ['#120905','#3b241b','#e0a54b','#f6ead9','#e4b65e'],
  wings:   ['#a92f18','#e8694b','#ffb48f','#ffffff','#ffe08a'],
  dnr:     ['#143a3e','#2c5f64','#4f9aa0','#f6f1e6','#f29a7e'],
  aligners:['#040b2a','#0f2260','#3f7bff','#eaf0ff','#8fb3ff'],
  xmas:    ['#0a0a0c','#25211a','#d9b964','#f4ead0','#d9b964'],
};

const card=(n,t,k)=>{
  const b=document.createElement('div');b.className='card';b.dataset.n=n;b.style.setProperty('--k',k);
  b.innerHTML=`<span class="ci"><img src="${I(n)}" alt="${t}" loading="lazy" decoding="async"></span>`;
  return b;
};

$$('[data-set]').forEach(el=>{
  const set=D[el.dataset.set];
  if(el.classList.contains('duo')){
    const labels=el.dataset.labels.split('|');
    set.forEach(([n,t],k)=>{const w=document.createElement('div');w.className='item';
      w.innerHTML=`<span class="tag">${labels[k]}</span>`;w.append(card(n,t,k));el.append(w)});
    el.insertAdjacentHTML('beforeend','<span class="vs" aria-hidden="true">vs</span>');
  }else if(el.classList.contains('device-row')){
    const sq=card(...set[0],0);sq.classList.add('sq');
    const ph=document.createElement('div');ph.className='phone';ph.append(card(...set[1],1));
    el.append(sq,ph);
  }else set.forEach(([n,t],k)=>el.append(card(n,t,k)));
});
$$('[data-one]').forEach(el=>el.append(card(el.dataset.one,T[el.dataset.one],0)));

// hero fan
const heroFan=$('#heroFan');
const TITLE=Object.assign({},T,...Object.values(D).map(s=>Object.fromEntries(s)));
['ice-teaser-3','b2b-2','ramadan-chocolate','wings-coral','aligners-square','ice-flavour-3','ramadan-greeting']
  .forEach((n,k)=>{const c=card(n,TITLE[n],k),d=k-3;
    c.style.setProperty('--tx',d*50+'%');c.style.setProperty('--ty',d*d*3.5+'%');c.style.setProperty('--r',d*6.5+'deg');
    c.style.setProperty('--z',10-Math.abs(d));c.style.setProperty('--k',Math.abs(d));heroFan.append(c)});
const br=$('#blurRow'),bn=['b2b-1','ice-flavour-2','ramadan-discount','wings-blue','ice-teaser-2','aligners-square','b2b-3','ice-flavour-3'];
[...bn,...bn].forEach(n=>br.insertAdjacentHTML('beforeend',`<img src="${I(n)}" alt="" loading="lazy">`));

// marquee images
const mq=$('#mqImg'),names=['ice-flavour-1','b2b-1','ramadan-discount','wings-blue','ice-teaser-3','aligners-square','b2b-3','ice-flavour-2','ramadan-chocolate','ice-teaser-4','wings-coral','ice-flavour-3'];
[...names,...names].forEach(n=>mq.insertAdjacentHTML('beforeend',`<img src="${I(n)}" alt="" loading="lazy">`));

/* ---------- swatches ---------- */
$$('[data-chips]').forEach(u=>u.dataset.chips.split(',').forEach(h=>{
  const li=document.createElement('li'),b=document.createElement('button');b.type='button';
  b.style.background=h;b.setAttribute('aria-label','Copy colour '+h);b.innerHTML=`<span>${h}</span>`;
  b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(h);b.firstChild.textContent='Copied';b.classList.add('copied');
    setTimeout(()=>{b.firstChild.textContent=h;b.classList.remove('copied')},1100)};
  li.append(b);u.append(li);
}));

/* ---------- split hero letters ---------- */
$$('[data-split]').forEach(el=>{
  const txt=el.textContent;el.textContent='';el.setAttribute('aria-hidden','true');
  [...txt].forEach((c,i)=>{const s=document.createElement('span');s.className='ch';s.textContent=c===' '?'\u00a0':c;s.style.setProperty('--i',i);el.append(s)});
});

/* ---------- instagram banner ---------- */
const like=$('#igLike'),save=$('#igSave');
like.onclick=()=>{const on=!like.classList.contains('on');like.classList.toggle('on',on);like.setAttribute('aria-pressed',on);
  like.classList.remove('pop');like.offsetWidth;on&&like.classList.add('pop')};
save.onclick=()=>{const on=!save.classList.contains('on');save.classList.toggle('on',on);save.setAttribute('aria-pressed',on)};
if(fine&&!reduce){const ig=$('#ig');
  ig.addEventListener('pointermove',e=>{const r=ig.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    ig.style.setProperty('--ry',(x*6).toFixed(2)+'deg');ig.style.setProperty('--rx',(-y*6).toFixed(2)+'deg');
    ig.style.setProperty('--gx',(x+.5)*100+'%');ig.style.setProperty('--gy',(y+.5)*100+'%')});
  ig.addEventListener('pointerleave',()=>{ig.style.setProperty('--rx','0deg');ig.style.setProperty('--ry','0deg')});
}

/* ---------- Ice: teaser launch sequence ---------- */
const teaser=$('#teaser'),teaserRow=$('#teaserRow'),teaserPct=$('#teaserPct');
const TS=[['Teaser 01','Loading'],['Teaser 02','Melting'],['Teaser 03','Almost here']];
D.iceT.forEach(([n,t],k)=>{
  const it=document.createElement('figure');it.className='teaser-item';it.style.setProperty('--k',k);
  const fl=document.createElement('div');fl.className='teaser-float';fl.append(card(n,t,k));
  it.append(fl);it.insertAdjacentHTML('beforeend',`<figcaption><i></i><span>${TS[k][0]}</span><b>${TS[k][1]}</b></figcaption>`);
  teaserRow.append(it);
});
const teaserItems=[...teaserRow.children];
function teaserProgress(){
  const r=teaser.getBoundingClientRect(),vh=innerHeight;
  const q=reduce?1:Math.min(1,Math.max(0,(vh*.9-r.top)/(vh*.55)));
  teaser.style.setProperty('--q',q.toFixed(3));
  teaserPct.textContent=Math.round(q*100)+'%';
  teaser.classList.toggle('done',q>=1);
  teaserItems.forEach((it,k)=>it.classList.toggle('lit',q>=(k+.5)/3));
}
addEventListener('scroll',()=>requestAnimationFrame(teaserProgress),{passive:true});
teaserProgress();

/* ---------- Zeitaku: four featured posts ---------- */
const ztRow=$('#ztRow');
[['manzoku','Manzoku','4,230'],['yorokobi','Yorokobi','17,099'],['rirakkusu','Rirakkusu','17,999'],['heiwa','Heiwa','6,507']]
  .forEach(([n,name,price],k)=>{
    const it=document.createElement('figure');it.className='zt-item';it.style.setProperty('--k',k);
    const fl=document.createElement('div');fl.className='zt-float';fl.append(card('zt-'+n,name+' massage chair Christmas post',k));
    it.append(fl);it.insertAdjacentHTML('beforeend',`<figcaption><span>${name}</span><b>${price} AED</b></figcaption>`);
    ztRow.append(it);
  });

/* ---------- gold confetti ---------- */
if(!reduce)$$('[data-confetti]').forEach(s=>{for(let i=0;i<+s.dataset.confetti;i++){
  const e=document.createElement('i');e.className='conf';
  e.style.cssText=`left:${Math.random()*100}%;--t:${7+Math.random()*9}s;--dl:${-Math.random()*16}s;--x:${(Math.random()-.5)*160}px;--s:${.6+Math.random()*.8};--rot:${Math.random()*720}deg`;
  s.append(e)}});

/* ---------- sparkles ---------- */
$$('[data-sparkle]').forEach(s=>{for(let i=0;i<+s.dataset.sparkle;i++){
  const e=document.createElement('i');e.className='spark';const z=2+Math.random()*4;
  e.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${z}px;height:${z}px;--t:${3+Math.random()*4}s;--dl:${-Math.random()*6}s`;
  s.append(e);
}});

/* ---------- fans ---------- */
function layoutFan(f){
  const cs=[...f.children],n=cs.length;if(!n)return;
  const W=f.clientWidth,cw=cs[0].offsetWidth,ch=cs.reduce((m,c)=>Math.max(m,c.offsetHeight),cw);
  const mid=(n-1)/2,rot=+f.dataset.rot||6,drop=+f.dataset.drop||12;
  const spread=Math.min(cw*(+f.dataset.spread||.6),(W-cw*1.05)/Math.max(n-1,1));
  cs.forEach((c,i)=>{const d=i-mid;
    c.style.setProperty('--tx',(d*spread).toFixed(1)+'px');
    c.style.setProperty('--ty',(d*d*drop).toFixed(1)+'px');
    c.style.setProperty('--r',(d*rot)+'deg');
    c.style.setProperty('--z',100-Math.round(Math.abs(d)*4));
    c.style.setProperty('--k',Math.abs(d));
  });
  f.style.height=ch+mid*mid*drop+60+'px';
}
const fans=$$('.fan');
const relayout=()=>fans.forEach(layoutFan);
relayout();addEventListener('resize',relayout);
addEventListener('load',relayout);
$$('.fan img').forEach(i=>i.complete||i.addEventListener('load',()=>layoutFan(i.closest('.fan')),{once:true}));

/* ---------- hero intro ---------- */
requestAnimationFrame(()=>setTimeout(()=>{document.body.classList.add('ready');setTimeout(()=>heroFan.classList.add('in'),900)},80));

/* ---------- reveal on scroll ---------- */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
$$('[data-r],.fan:not(#heroFan),.grid,.pick,.teaser-row,.wall,.duo,.device-row,.frame,.zt-row').forEach(el=>ro.observe(el));
$$('.ph-side[data-r]').forEach(e=>e.style.setProperty('--dl','.15s'));

/* ---------- theme + nav ---------- */
const secs=$$('main [data-theme]'),nav=$('#nav'),count=$('#count'),root=document.documentElement.style;
const projs=secs.filter(s=>s.id);
projs.forEach(s=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=s.dataset.name;nav.append(a)});
const links=[...nav.children];
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const [c1,c2,g,ink,ac]=THEMES[e.target.dataset.theme];
  root.setProperty('--c1',c1);root.setProperty('--c2',c2);root.setProperty('--glow',g);root.setProperty('--ink',ink);root.setProperty('--ac',ac);
  links.forEach(l=>l.classList.toggle('on',l.hash==='#'+e.target.id));
  const i=projs.indexOf(e.target);count.textContent=String(i+1).padStart(2,'0')+' / 07';
  const on=nav.querySelector('.on');on&&on.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});
}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));

/* ---------- scroll-linked: progress bar, ghost text, parallax, wall ---------- */
const bar=$('#bar'),pEls=$$('.proj, .frame'),walls=$$('.wall');
let ticking=false;
function onScroll(){
  ticking=false;const vh=innerHeight;
  bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-vh)})`;
  if(reduce)return;
  pEls.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;
    el.style.setProperty('--p',Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height))).toFixed(3))});
  walls.forEach(w=>{const r=w.getBoundingClientRect();w.style.setProperty('--q',Math.min(1,Math.max(0,(vh-r.top)/(vh*.75))).toFixed(3))});
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();

/* ---------- pointer: cursor, tilt, hero parallax, magnetic ---------- */
if(fine&&!reduce){
  const cur=$('#cursor');let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
  (function loop(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();

  $$('.card').forEach(c=>{const ci=c.firstElementChild;
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      ci.style.setProperty('--ry',((x-.5)*14).toFixed(2)+'deg');ci.style.setProperty('--rx',((.5-y)*14).toFixed(2)+'deg');
      ci.style.setProperty('--gx',x*100+'%');ci.style.setProperty('--gy',y*100+'%')});
    c.addEventListener('pointerleave',()=>{ci.style.setProperty('--rx','0deg');ci.style.setProperty('--ry','0deg')});
  });

  addEventListener('pointermove',e=>{if(scrollY>innerHeight)return;
    const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    heroFan.style.transform=`translate(${x*-18}px,${y*-10}px)`});

}

})();
