document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('gi-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Slithering...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Ssssent!';b.style.background='var(--purple)';b.style.color='#fff';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color=''},3000)},1500)})}
    // Slithering trail paths + glow orbs + spark dots
    const cv=document.getElementById('snake-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    // Slithering trails (sine wave paths)
    const trails=[];for(let i=0;i<4;i++){trails.push({y:Math.random()*h,speed:Math.random()*.4+.2,amp:Math.random()*30+15,freq:Math.random()*.02+.01,o:Math.random()*.02+.005,phase:Math.random()*Math.PI*2,xOff:0,color:Math.random()>.5?'74,222,128':'34,211,153'})}
    // Glow orbs
    const orbs=[];for(let i=0;i<14;i++){orbs.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.8,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,o:Math.random()*.05+.02,phase:Math.random()*Math.PI*2})}
    // Spark dots
    const sparks=[];for(let i=0;i<20;i++){sparks.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*.8+.3,o:0,maxO:Math.random()*.08+.03,phase:Math.random()*Math.PI*2,speed:Math.random()*.03+.01})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.008;
    // Trails
    trails.forEach(tr=>{tr.xOff+=tr.speed;if(tr.xOff>w+100)tr.xOff=-100;
    ctx.beginPath();
    for(let x=0;x<w;x+=3){const y=tr.y+Math.sin((x+tr.xOff)*tr.freq+tr.phase)*tr.amp;
    if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
    ctx.strokeStyle=`rgba(${tr.color},${tr.o*(.5+.5*Math.sin(t+tr.phase))})`;ctx.lineWidth=1.5;ctx.stroke()});
    // Orbs
    orbs.forEach(o=>{o.x+=o.vx;o.y+=o.vy;
    if(o.x<-10)o.x=w+10;if(o.x>w+10)o.x=-10;if(o.y<-10)o.y=h+10;if(o.y>h+10)o.y=-10;
    const fl=.5+.5*Math.sin(t*2.5+o.phase);
    ctx.beginPath();ctx.arc(o.x,o.y,o.r*fl,0,Math.PI*2);ctx.fillStyle=`rgba(74,222,128,${o.o*fl})`;ctx.fill();
    ctx.beginPath();ctx.arc(o.x,o.y,o.r*fl*3,0,Math.PI*2);ctx.fillStyle=`rgba(74,222,128,${o.o*fl*.08})`;ctx.fill()});
    // Sparks
    sparks.forEach(s=>{s.o=s.maxO*(.5+.5*Math.sin(t*4+s.phase));
    ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(163,230,53,${s.o})`;ctx.fill()});
    requestAnimationFrame(dr)}dr()}
});
