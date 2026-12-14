const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
const body=document.body;
/* loader */
const ld=$('#ld'),ln=$('#ln'),lw=$('#lw'),LW=['Planting','Growing','Ripening','Picking','Packing','Ready'];
function start(){body.classList.add('go');ld.classList.add('out');body.style.overflow='';setTimeout(()=>ld.remove(),1100)}
if(reduce){ld.remove();body.classList.add('go')}else{body.style.overflow='hidden';let n=0;const t=setInterval(()=>{n=Math.min(document.readyState==='complete'?100:88,n+Math.ceil(Math.random()*9));ld.style.setProperty('--f',n+'%');ln.textContent=n+'%';lw.textContent=LW[Math.min(5,Math.floor(n/18))];if(n>=100){clearInterval(t);setTimeout(start,220)}},38)}
/* cursor + magnetic buttons */
if(matchMedia('(pointer:fine)').matches&&!reduce){const c=$('#cur');addEventListener('mousemove',e=>{c.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;c.classList.add('v')});document.addEventListener('mouseover',e=>c.classList.toggle('big',!!e.target.closest('a,button,.hub')));
$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')})}
/* drawer */
const mb=$('.burger'),dr=$('#drawer'),scr=$('#scrim');
function tg(o){mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');dr.classList.toggle('open',o);scr.classList.toggle('open',o);dr.setAttribute('aria-hidden',!o)}
mb.onclick=()=>tg(mb.getAttribute('aria-expanded')!=='true');scr.onclick=()=>tg(false);
addEventListener('keydown',e=>{if(e.key==='Escape')tg(false)});
/* forms */
$$('.ff').forEach(f=>f.onsubmit=e=>{e.preventDefault();const er=f.querySelector('.er'),ok=f.querySelector('.ok');er.textContent='';
const bad=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim());
if(bad){er.textContent='Please fill in your '+bad.dataset.l+'.';bad.focus();return}
const em=f.querySelector('[type=email]');if(!/^\S+@\S+\.\S+$/.test(em.value)){er.textContent='Enter a valid email, such as name@company.com.';em.focus();return}
ok.style.display='block';ok.textContent='Thank you. Your message is ready for our trade team. To finish, email the details to trade@kuravalleyagro.example.';f.reset()});
/* reveals + counters */
const fmt=n=>n.toLocaleString('en-US');
function count(el){const end=+el.dataset.n;if(reduce){el.textContent=fmt(end);return}const s=performance.now();(function f(t){const p=Math.min((t-s)/1700,1);el.textContent=fmt(Math.round(end*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)})(s)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target)}),{threshold:.15});
$$('.rv,.mk,.proc').forEach(e=>io.observe(e));
/* sectors */
const S=[
{k:'Orchards and nuts',img:'orchard',t:'Orchard',c:['#6f9a55','#d6d29a'],h:'Pomegranates, apples and hazelnuts at peak ripeness',p:'Grown on sunlit terraces where cool nights deepen colour and flavour. Fruit is picked by hand and graded by size and sugar; nuts are dried and calibrated for confectionery and retail.',l:['Hand-picked, hand-graded fruit','Sorted by size, colour and sugar level','Kernels and in-shell nuts, dried and calibrated']},
{k:'Greenhouse cultivation',img:'greenhouse',t:'Greenhouse',c:['#4f7a5a','#cfe0c4'],h:'Tomatoes, peppers and cucumbers, all year',p:'Climate-controlled glasshouses with drip feeding and natural pest control keep vegetables uniform and flavourful through the months when open fields rest.',l:['Vine-ripened and packed for a long shelf life','Water-saving drip feeding guided by soil sensors','Residue testing on every lot']},
{k:'Vineyards and processing',img:'vineyard',t:'Vineyard',c:['#6a4a63','#c9b0a0'],h:'Grapes, wine and everything in between',p:'Old vines and careful pressing supply table grapes and wine. Surplus fruit becomes juice, concentrate and molasses, so very little goes to waste.',l:['Table grapes for early and late-season windows','Wine from local and international varieties','Concentrates and molasses for food makers']},
{k:'Cold-chain logistics',img:'coldchain',t:'Cold chain',c:['#4d6b78','#d4dde0'],h:'Storage, packaging and delivery',p:'Pre-cooling, controlled-atmosphere rooms and reefer containers keep produce firm from orchard to shelf. We pack to your specification, from retail punnets to bulk cartons.',l:['Crop-specific temperature and humidity programmes','Export packaging with full lot labelling','Shipping by sea, rail and road']}];
$('#vis').innerHTML=S.map(s=>`<div class="ph" data-t="${s.t}" style="--c1:${s.c[0]};--c2:${s.c[1]}"><img src="assets/img/${s.img}.jpg" alt="${s.k} at Kura Valley Agro" loading="lazy" onerror="this.remove()"></div>`).join('');
$('#steps').innerHTML=S.map(s=>`<article class="sx"><h3>${s.k}</h3><b>${s.h}</b><p>${s.p}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul></article>`).join('');
const vs=$$('#vis .ph'),sts=$$('.sx');
function act(i){sts.forEach((s,j)=>s.classList.toggle('on',j==i));vs.forEach((v,j)=>v.classList.toggle('on',j==i))}act(0);
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(sts.indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});sts.forEach(s=>so.observe(s));
/* year dial */
const MN=['March','April','May','June','July','August','September','October','November','December','January','February'];
const SE=[['Spring','Seedlings go in, pruning ends and irrigation lines are flushed. Soil is tested parcel by parcel before anything is planted.','Planting and soil preparation'],['Summer','Long days build sugar. Irrigation follows sensors, hives pollinate the late blooms and crews scout the rows daily for pests.','Growing and daily care'],['Autumn','Harvest. Crews pick by taste and colour, not the calendar, and packhouses run day and night to cool every crate fast.','Harvest and packing'],['Winter','Orchards are pruned, compost goes back onto the fields and next year’s plan is drawn from this year’s data.','Pruning, compost and planning']];
$('#dg').innerHTML=MN.map((m,i)=>`<text transform="rotate(${i*30}) translate(0,-118)">${m[0]}</text>`).join('')+Array.from({length:72},(_,i)=>`<line x1="0" y1="-140" x2="0" y2="${i%6?-134:-128}" stroke="#9BB08A" stroke-opacity=".6" transform="rotate(${i*5})"/>`).join('');
let ls=-1;
/* origins */
const M=['J','F','M','A','M','J','J','A','S','O','N','D'];
const R=[
{n:'Soil health',s:'Feed the ground first',img:'highland',c:['#8d6a3f','#d7bd8a'],t:'Healthy fruit starts underground. We test every parcel, return compost to the rows and sow cover crops between them, so the soil stays alive, crumbly and able to hold water.',k:[['Soil testing',[1,2,9]],['Compost',[0,1,10,11]],['Cover crops',[2,3,4,9,10]]]},
{n:'Water',s:'Every drop on purpose',img:'coastal',c:['#4d6b78','#d4dde0'],t:'Drip lines deliver water to the roots, not the sky. Moisture sensors tell us when a block is thirsty, so we irrigate by need instead of habit and use a fraction of the water.',k:[['Line checks',[2,3]],['Drip irrigation',[4,5,6,7,8]],['Sensor review',[0,1,9,10,11]]]},
{n:'Pollination',s:'Let the bees do the work',img:'plains',c:['#c9a96a','#eee5d2'],t:'Hives are placed along the rows at first bloom, and hedgerows keep wild pollinators fed all season. Better pollination means bigger, evenly shaped fruit with fewer sprays.',k:[['Hive placement',[2,3]],['Bloom watch',[3,4]],['Hedgerow care',[8,9,10]]]},
{n:'Harvest',s:'Pick it when it is ready',img:'glasshouse',c:['#b5483a','#e1a57c'],t:'Crews pick by sugar level, colour and feel. Fruit goes into shaded crates and into cooling within hours, so the flavour made in the field survives the journey.',k:[['Early picks',[6,7]],['Main harvest',[8,9,10]],['Late varieties',[10,11]]]}];
const hn=$('.hubnav'),hv=$('#hubview');
function show(i){hn.querySelectorAll('.hub').forEach((h,j)=>h.setAttribute('aria-selected',j==i));const r=R[i];
hv.innerHTML=`<div class="hv"><div class="ph" data-t="${r.n}" style="--c1:${r.c[0]};--c2:${r.c[1]}"><img src="assets/img/${r.img}.jpg" alt="${r.n}: ${r.s}" onerror="this.remove()"></div><div><h3>${r.n}</h3><p class="lead">${r.t}</p><div class="cal"><div class="months"><span></span><div>${M.map(m=>`<span>${m}</span>`).join('')}</div></div>${r.k.map(([n,ms])=>`<div class="row"><span>${n}</span><div class="bar">${M.map((_,k)=>`<i class="${ms.includes(k)?'m':''}"></i>`).join('')}</div></div>`).join('')}</div></div></div>`}
R.forEach((r,i)=>{const b=document.createElement('button');b.className='hub';b.role='tab';b.innerHTML=`${r.n}<small>${r.s}</small>`;b.onclick=()=>show(i);hn.append(b)});show(0);
/* word reveal */
const wp=$('[data-w]');wp.innerHTML=wp.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');const words=[...wp.children];
/* mask video */
const mv=$('#story'),svg=$('#cvs'),mr=$('#mr'),cr=$('#cr'),t1=$('#t1'),t2=$('#t2'),mk=$('#mk'),hint=$('#hint'),cue=$('#cue'),vid=$('#mvs video'),vh=$$('.vt h2'),vp=$$('.vt p');
function size(){const w=innerWidth,h=innerHeight;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);[mr,cr].forEach(r=>{r.setAttribute('width',w);r.setAttribute('height',h)});mk.setAttribute('x',0);mk.setAttribute('y',0);mk.setAttribute('width',w);mk.setAttribute('height',h);
const fs=Math.min(h*.24,w/5.6);[t1,t2].forEach(t=>{t.setAttribute('font-size',fs);t.setAttribute('x',w/2)});t1.setAttribute('y',h/2-fs*.08);t2.setAttribute('y',h/2+fs*.82);hz()}
/* horizontal */
const hzs=$('#crops'),tr=$('#tr');let dist=0;
function hz(){if(reduce)return;dist=Math.max(0,tr.scrollWidth-innerWidth);hzs.style.height=(dist+innerHeight*1.2)+'px'}
/* misc elements */
const vst=$('#vs'),vlf=$('#vl'),vfr=$('#vf'),VL=vst.getTotalLength(),m1=$('#m1'),m2=$('#m2'),ys=$('#year'),mo=$('#mo'),sn=$('#sn'),sd=$('#sd'),sc=$('#sc'),dg=$('#dg');
const mt=$('#meet');
vst.style.strokeDasharray=VL;const leaves=[];
for(let i=0;i<9;i++){const f=.08+i*.1,pt=vst.getPointAtLength(VL*f),g=document.createElementNS('http://www.w3.org/2000/svg','path');g.setAttribute('d','M0 0C5-7 13-7 17 0C12 7 4 7 0 0Z');g.setAttribute('fill','#9BB08A');g.dataset.t=`translate(${pt.x} ${pt.y}) rotate(${i%2?-25:205})`;g.dataset.f=f;g.setAttribute('transform',g.dataset.t+' scale(0)');vlf.append(g);leaves.push(g)}
const T=f=>{try{f()}catch(e){console.error(e)}};
function fx(){const y=scrollY;
T(()=>{const p=clamp(y/Math.max(1,document.documentElement.scrollHeight-innerHeight));vst.style.strokeDashoffset=VL*(1-p);leaves.forEach(l=>l.setAttribute('transform',l.dataset.t+` scale(${clamp((p-l.dataset.f)/.06)})`));vfr.setAttribute('r',clamp((p-.96)/.04)*7)});
if(reduce)return;
T(()=>$$('[data-par]').forEach(i=>{if(!i.parentNode)return;const r=i.parentNode.getBoundingClientRect();i.style.transform=`translate3d(0,${(r.top-innerHeight/2)*i.dataset.par}px,0)`}));
T(()=>{const p=prog(mv),lift=ease(clamp((p-.1)/.36));svg.style.transform=`translate3d(0,${-lift*104}%,0)`;hint.style.opacity=1-clamp((p-.06)/.04);cue.style.opacity=clamp((p-.4)/.06)*(1-clamp((p-.9)/.06));if(vid&&vid.isConnected)vid.style.transform=`scale(${1.2-.2*lift})`;
vh.forEach((h,i)=>{const a=clamp((p-(i?.72:.4))/.08),b=i?1:1-clamp((p-.64)/.07);h.style.opacity=a*b;h.style.transform=`translateY(${(1-a)*40}px)`;vp[i].style.opacity=a*b;vp[i].style.transform=`translateY(${(1-a)*30}px)`})});
T(()=>{const wr=wp.getBoundingClientRect(),wpr=clamp((innerHeight*.8-wr.top)/(wr.height+innerHeight*.35));words.forEach((w,i)=>{w.style.opacity=i<wpr*words.length*1.15?1:.16})});
T(()=>{tr.style.transform=`translate3d(${-prog(hzs)*dist}px,0,0)`});
T(()=>{m1.style.transform=`translate3d(${-y*.35}px,0,0)`;m2.style.transform=`translate3d(${-1800+y*.35}px,0,0)`});
T(()=>{const r=mt.getBoundingClientRect();if(r.bottom>-50&&r.top<innerHeight+50)mt.style.setProperty('--p',ease(clamp((-r.top/Math.max(1,r.height-innerHeight)-.12)/.6)))});
T(()=>{const mi=clamp(prog(ys)*1.02)*11,si=Math.min(3,Math.floor(mi/3));dg.setAttribute('transform',`rotate(${-mi*30})`);mo.textContent=MN[Math.round(mi)];if(si!==ls){ls=si;sn.textContent=SE[si][0];sd.textContent=SE[si][1];sc.textContent=SE[si][2]}})}
let q=false;addEventListener('scroll',()=>{if(q)return;q=true;requestAnimationFrame(()=>{fx();q=false})},{passive:true});
addEventListener('resize',()=>{size();fx()});addEventListener('load',()=>{size();fx()});size();fx();
if(reduce){mo.textContent='March';sn.textContent=SE[0][0];sd.textContent=SE[0][1];sc.textContent=SE[0][2]}
