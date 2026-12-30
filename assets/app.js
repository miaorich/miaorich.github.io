
const c=document.getElementById('leaves'),x=c.getContext('2d');let W,H,ps=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
const glyphs=['🍁','🌸','✿','🐾','✦'];
for(let i=0;i<42;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:12+Math.random()*18,v:.4+Math.random()*1.1,ph:Math.random()*6.28,g:glyphs[i%glyphs.length],r:Math.random()*6.28});
(function tick(t){x.clearRect(0,0,W,H);for(const p of ps){p.y+=p.v;p.x+=Math.sin(t/900+p.ph)*.7;p.r+=.008;if(p.y>H+30){p.y=-30;p.x=Math.random()*W}
x.save();x.translate(p.x,p.y);x.rotate(p.r);x.font=p.s+'px serif';x.globalAlpha=.55;x.fillText(p.g,-p.s/2,p.s/2);x.restore()}requestAnimationFrame(tick)})(0);
const lines=['日常、图片、收藏、碎碎念，什么都往里放一点。','站长负责摸鱼，小凛负责看门。喵。','交个朋友吧 (～￣▽￣)→'];
const el=document.getElementById('typed');if(el){let li=0,ci=0,del=false;
(function type(){const s=lines[li];el.textContent=s.slice(0,ci);
if(!del){ci++;if(ci>s.length){del=true;return setTimeout(type,1800)}}else{ci--;if(ci===0){del=false;li=(li+1)%lines.length}}
setTimeout(type,del?34:82)})();}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
const topBtn=document.getElementById('top');
addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>500));
topBtn.onclick=()=>scrollTo({top:0,behavior:'smooth'});
document.addEventListener('click',e=>{const s=document.createElement('div');s.textContent='🐾';s.style.cssText=`position:fixed;left:${e.clientX-10}px;top:${e.clientY-10}px;z-index:99;pointer-events:none;font-size:20px;transition:.8s`;
document.body.appendChild(s);requestAnimationFrame(()=>{s.style.transform='translateY(-46px) scale(1.5) rotate(24deg)';s.style.opacity='0'});setTimeout(()=>s.remove(),850)});
const clock=document.getElementById('clock');if(clock)setInterval(()=>{const d=new Date();clock.textContent=d.toLocaleTimeString('zh-CN',{hour12:false})},1000);

const themeBtn=document.getElementById('themeBtn');
themeBtn.onclick=()=>{const n=document.documentElement.dataset.theme==='night'?'day':'night';document.documentElement.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
const wipe=document.createElement('div');wipe.id='wipe';wipe.innerHTML='<span>🍁</span>';document.body.appendChild(wipe);
document.querySelectorAll('a[href^="/"]').forEach(a=>{const p=location.pathname;if(a.getAttribute('href')===p||(p==='/'&&a.getAttribute('href')==='/'))a.classList.add('active');
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;const href=a.getAttribute('href');if(href===p)return;e.preventDefault();wipe.style.setProperty('--wx',e.clientX/innerWidth*100+'%');wipe.style.setProperty('--wy',e.clientY/innerHeight*100+'%');wipe.classList.add('on');setTimeout(()=>location.href=href,560)})});
addEventListener('pageshow',()=>wipe.classList.remove('on'));
