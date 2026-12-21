// Persistent, non-interactive atmosphere shared by all rooms.
export class DreamscapeCosmosBackground {
  constructor(host){
    this.host=host;host.className='cosmos';
    host.innerHTML='<img class="cosmos-art" src="/assets/cosmos/original-cosmic.avif" alt=""><video class="cosmos-video" muted loop playsinline preload="none" aria-hidden="true"></video><div class="cosmos-haze"></div><div class="cosmos-vignette"></div><canvas></canvas>';
    const v=this.video=host.querySelector('video');
    Object.assign(v.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'cover',filter:'saturate(1.05) contrast(1.05) brightness(.56)',opacity:'0',transition:'opacity .8s'});
    v.muted=true;v.defaultMuted=true;
    this.canvas=host.querySelector('canvas');this.canvas.style.zIndex="2";this.ctx=this.canvas.getContext('2d');this.motion=matchMedia('(prefers-reduced-motion: reduce)');
    this.active=()=>!this.motion.matches&&!document.hidden;
    this.play=()=>{if(!this.active())return;if(!v.getAttribute('src'))v.src='/assets/cosmos/dreamscape-living-cosmos-loop.mp4';v.play().catch(()=>{v.style.opacity='0';});};
    v.addEventListener('playing',()=>{if(this.active())v.style.opacity='1';});
    v.addEventListener('error',()=>{v.style.opacity='0';});
    this.resize=()=>{cancelAnimationFrame(this.frame);const w=innerWidth,h=innerHeight,dpr=Math.min(devicePixelRatio,1.5);this.w=w;this.h=h;this.canvas.width=w*dpr;this.canvas.height=h*dpr;this.ctx.setTransform(dpr,0,0,dpr,0,0);
      const n=Math.min(150,Math.max(32,Math.round(w*h/10000)));
      this.stars=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,r:.65+Math.random()*1.15,phase:Math.random()*6.283,period:1800+Math.random()*6500}));
      this.dust=Array.from({length:Math.round(n*.55)},()=>({x:Math.random()*w,y:Math.random()*h,r:.55+Math.random()*.85,vx:(Math.random()-.5)*.024,vy:(Math.random()-.5)*.016,phase:Math.random()*6.283}));
      this.glimmers=Array.from({length:Math.max(5,Math.round(n/11))},()=>({x:Math.random()*w,y:Math.random()*h,phase:Math.random(),period:6500+Math.random()*13000,gold:Math.random()<.5}));this.paint(performance.now());};
    this.paint=t=>{const c=this.ctx;if(c){c.clearRect(0,0,this.w,this.h);const time=this.motion.matches?0:t;
      for(const s of this.stars){const a=.12+.82*(1+Math.sin(time*6.283/s.period+s.phase))/2;c.fillStyle='rgba(255,239,211,'+a+')';c.shadowColor='rgba(255,222,175,.65)';c.shadowBlur=s.r>1.3?5:0;c.beginPath();c.arc(s.x,s.y,s.r,0,6.283);c.fill();}
      c.shadowBlur=0;for(const d of this.dust){const x=((d.x+time*d.vx)%this.w+this.w)%this.w,y=((d.y+time*d.vy)%this.h+this.h)%this.h;c.fillStyle='rgba(219,218,255,'+(.19+.43*(1+Math.sin(time*.0005+d.phase))/2)+')';c.beginPath();c.arc(x,y,d.r,0,6.283);c.fill();}
      if(!this.motion.matches)for(const g of this.glimmers){const p=(time/g.period+g.phase)%1,a=p<.23?Math.sin(p/.23*Math.PI)*.95:0;if(a<.01)continue;const rgb=g.gold?'255,218,153':'230,239,255';const halo=c.createRadialGradient(g.x,g.y,0,g.x,g.y,11);halo.addColorStop(0,'rgba('+rgb+','+a+')');halo.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=halo;c.fillRect(g.x-11,g.y-11,22,22);c.strokeStyle='rgba('+rgb+','+a+')';c.lineWidth=1;c.beginPath();c.moveTo(g.x-6,g.y);c.lineTo(g.x+6,g.y);c.moveTo(g.x,g.y-6);c.lineTo(g.x,g.y+6);c.stroke();}
    }if(this.active())this.frame=requestAnimationFrame(this.paint);};
    this.schedule=()=>{clearTimeout(this.timer);if(!this.active())return;this.timer=setTimeout(()=>{const shot=document.createElement('i');shot.className='shooting-star';Object.assign(shot.style,{zIndex:'3',width:'150px',height:'2px',filter:'drop-shadow(0 0 5px #fff0b8)'});shot.style.left=(8+Math.random()*60)+'%';shot.style.top=(7+Math.random()*36)+'%';shot.style.setProperty('--angle',(16+Math.random()*20)+'deg');shot.style.animationDuration=(1.3+Math.random()*.9)+'s';host.append(shot);this.firstShot=true;shot.addEventListener('animationend',()=>shot.remove(),{once:true});this.schedule();},(this.firstShot?14000+Math.random()*18000:3500+Math.random()*3000));};
    this.resume=()=>{cancelAnimationFrame(this.frame);host.classList.toggle('still',!this.active());if(this.active())this.play();else{v.pause();if(this.motion.matches)v.style.opacity='0';host.querySelectorAll('.shooting-star').forEach(x=>x.remove());}this.paint(performance.now());this.schedule();};
    addEventListener('resize',this.resize);document.addEventListener('visibilitychange',this.resume);this.motion.addEventListener('change',this.resume);this.resize();this.resume();
  }
  destroy(){cancelAnimationFrame(this.frame);clearTimeout(this.timer);this.video.pause();this.video.removeAttribute('src');this.video.load();removeEventListener('resize',this.resize);document.removeEventListener('visibilitychange',this.resume);this.motion.removeEventListener('change',this.resume);this.host.replaceChildren();}
}
