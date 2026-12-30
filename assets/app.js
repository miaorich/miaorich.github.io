
const c=document.getElementById('leaves'),x=c.getContext('2d');let W,H,ps=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
const glyphs=['🍁','🌸','✿','🐾','✦'];
for(let i=0;i<22;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:12+Math.random()*18,v:.4+Math.random()*1.1,ph:Math.random()*6.28,g:glyphs[i%glyphs.length],r:Math.random()*6.28});
(function tick(t){if(window.__fxBusy){requestAnimationFrame(tick);return}x.clearRect(0,0,W,H);for(const p of ps){p.y+=p.v;p.x+=Math.sin(t/900+p.ph)*.7;p.r+=.008;if(p.y>H+30){p.y=-30;p.x=Math.random()*W}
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

// 焰火燎天(白天)/浓雾合拢(夜晚) 转场:从点击处扩散/向点击处合拢,1秒
const fx=document.createElement('canvas');fx.id='fx';document.body.appendChild(fx);
const fctx=fx.getContext('2d');let fxW,fxH;function fxRs(){fxW=fx.width=innerWidth;fxH=fx.height=innerHeight}fxRs();addEventListener('resize',fxRs);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function noise(a){return Math.sin(a*3.1)*.5+Math.sin(a*7.3+1.7)*.3+Math.sin(a*13.7+4.2)*.2}
function transition(x,y,href){
  if(reduced){location.href=href;return}
  const night=document.documentElement.dataset.theme==='night';
  const maxR=Math.hypot(Math.max(x,fxW-x),Math.max(y,fxH-y))*1.15;
  window.__fxBusy=true;const t0=performance.now(),D=1000;let navigated=false;
  const sparks=[];for(let i=0;i<70;i++)sparks.push({a:Math.random()*6.28,r:Math.random(),s:.5+Math.random(),paw:Math.random()<.12});
  function frame(t){
    const k=Math.min(1,(t-t0)/D);
    fctx.clearRect(0,0,fxW,fxH);
    if(!night){ // 火焰从点击处扩散
      const R=maxR*(k<.55?k/.55:1), fade=k<.55?1:1-(k-.55)/.45;
      fctx.beginPath();
      for(let a=0;a<=6.29;a+=.05){const rr=R*(1+noise(a+t/300)*.16*(1-k*.5));const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;a===0?fctx.moveTo(px,py):fctx.lineTo(px,py)}
      fctx.closePath();
      const g=fctx.createRadialGradient(x,y,0,x,y,Math.max(R,1));
      g.addColorStop(0,`rgba(46,32,28,${.96*fade})`);g.addColorStop(.78,`rgba(80,40,30,${.96*fade})`);
      g.addColorStop(.92,`rgba(255,110,40,${.95*fade})`);g.addColorStop(.98,`rgba(255,190,80,${.9*fade})`);g.addColorStop(1,`rgba(140,120,255,${.55*fade})`);
      fctx.fillStyle=g;fctx.fill();
      for(const s of sparks){const rr=R*s.r,px=x+Math.cos(s.a)*rr,py=y+Math.sin(s.a)*rr-k*60*s.s;
        fctx.globalAlpha=Math.max(0,(1-k))*0.9;fctx.font=(s.paw?15:10*s.s)+'px serif';fctx.fillText(s.paw?'🐾':'✦',px,py)}
      fctx.globalAlpha=1;
    }else{ // 浓雾向点击处合拢再散开
      const cover=k<.55?k/.55:1-(k-.55)/.45; // 0->1->0
      const hole=maxR*(1-cover);
      fctx.beginPath();fctx.rect(0,0,fxW,fxH);
      for(let a=6.29;a>=0;a-=.05){const rr=Math.max(hole*(1+noise(a+t/500)*.22),0);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;a===6.29?fctx.moveTo(px,py):fctx.lineTo(px,py)}
      fctx.closePath();
      const g=fctx.createRadialGradient(x,y,Math.max(hole*.6,1),x,y,maxR);
      g.addColorStop(0,'rgba(38,32,66,.55)');g.addColorStop(.5,'rgba(30,26,58,.92)');g.addColorStop(1,'rgba(18,14,40,.98)');
      fctx.fillStyle=g;fctx.fill('evenodd');
      for(const s of sparks){const px=(s.r*fxW+Math.sin(t/700+s.a)*30),py=(s.a/6.28*fxH);
        fctx.globalAlpha=cover*.8;fctx.font=(s.paw?15:9*s.s)+'px serif';fctx.fillStyle='#cfd8ff';fctx.fillText(s.paw?'🐾':'✦',px,py)}
      fctx.globalAlpha=1;
    }
    if(k>=.55&&!navigated){navigated=true;location.href=href;return}
    if(k<1)requestAnimationFrame(frame);else fctx.clearRect(0,0,fxW,fxH);
  }
  requestAnimationFrame(frame);
}
document.querySelectorAll('a[href^="/"]').forEach(a=>{const p=location.pathname;
  const activeMap={'/poem.html':'/columns.html'};if(a.getAttribute('href')===(activeMap[p]||p)||(p==='/'&&a.getAttribute('href')==='/'))a.classList.add('active');
  a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;const href=a.getAttribute('href');if(href===p)return;e.preventDefault();transition(e.clientX,e.clientY,href)})});
// 网易云「我喜欢的音乐」外链播放器 + 站内搜索
const musicBtn=document.createElement('button');musicBtn.id='musicBtn';musicBtn.textContent='🎵';musicBtn.title='我喜欢的音乐';document.body.appendChild(musicBtn);
const musicBox=document.createElement('div');musicBox.id='musicBox';
musicBox.innerHTML='<iframe frameborder="no" width="330" height="430" src="https://music.163.com/outchain/player?type=0&id=9247680527&auto=0&height=430"></iframe>';
document.body.appendChild(musicBox);
musicBtn.onclick=()=>musicBox.classList.toggle('open');
const searchBtn=document.createElement('button');searchBtn.id='searchBtn';searchBtn.textContent='🔍';searchBtn.title='站内搜索';
const themeBtnEl=document.getElementById('themeBtn');themeBtnEl.parentNode.insertBefore(searchBtn,themeBtnEl);
const indexData=[{t:'大墙上蒿行 · 曹丕',u:'/poem.html',k:'古文 喜欢的文章 曹丕'},{t:'栏目',u:'/columns.html',k:'日常 图片 收藏 碎碎念 喜欢的文章'},{t:'最近 · 小站搬家了',u:'/posts.html',k:'最近 搬家'},{t:'友链',u:'/friends.html',k:'朋友 reimu'},{t:'首页',u:'/index.html',k:'枫与凛 小凛'}];
const searchBox=document.createElement('div');searchBox.id='searchBox';
searchBox.innerHTML='<div class="panel"><input placeholder="搜文章、栏目…（Esc 关闭）"><div class="results"></div></div>';
document.body.appendChild(searchBox);
const sInput=searchBox.querySelector('input'),sRes=searchBox.querySelector('.results');
function renderSearch(q){sRes.innerHTML=indexData.filter(i=>!q||(i.t+i.k).includes(q)).map(i=>`<a href="${i.u}">${i.t}</a>`).join('')||'<p style="color:var(--muted);padding:10px">没找到喵</p>'}
searchBtn.onclick=()=>{searchBox.classList.add('open');renderSearch('');sInput.focus()};
sInput.oninput=()=>renderSearch(sInput.value.trim());
searchBox.onclick=e=>{if(e.target===searchBox)searchBox.classList.remove('open')};
addEventListener('keydown',e=>{if(e.key==='Escape')searchBox.classList.remove('open')});
const rt=document.getElementById('runtime');if(rt)rt.textContent=Math.max(1,Math.floor((Date.now()-new Date('2026-12-30T00:00:00+08:00'))/86400000)+1);
// 猫爪光标 + 跟随光环
const ring=document.createElement('div');ring.id='cursorRing';document.body.appendChild(ring);
let rx=innerWidth/2,ry=innerHeight/2,tx=rx,ty=ry;
addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;
  ring.classList.toggle('big',!!e.target.closest('a,button'))});
(function ringTick(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ringTick)})();
