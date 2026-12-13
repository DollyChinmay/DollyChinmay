(() => {const cfg=window.WEDDING_CONFIG||{};const $=id=>document.getElementById(id);const set=(id,v)=>{if($(id)&&v)$(id).textContent=v};set('brideParents',cfg.brideParents);set('groomParents',cfg.groomParents);set('brideGrandparents',cfg.brideGrandparents);set('groomGrandparents',cfg.groomGrandparents);set('blessings',cfg.blessings);if($('mapLink')&&cfg.mapUrl)$('mapLink').href=cfg.mapUrl;const bride=(cfg.bride||'Dolly').split(' ')[0],groom=(cfg.groom||'Chinmay').split(' ')[0];document.title=`${bride} & ${groom} | A Royal Wedding Celebration`;
$('openInvitation')?.addEventListener('click',()=>{ $('welcomeCover').classList.add('opened');document.body.classList.add('entered');setTimeout(()=>$('welcomeCover').style.display='none',1600);});
$('menuToggle')?.addEventListener('click',()=>$('nav').classList.toggle('show'));document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>$('nav').classList.remove('show')));
const target=new Date(cfg.weddingDate||'2027-01-18T17:30:00+05:30').getTime();function tick(){let d=Math.max(0,target-Date.now());[['days',86400000,100],['hours',3600000,24],['minutes',60000,60],['seconds',1000,60]].forEach(([id,unit,mod])=>{if($(id))$(id).textContent=String(Math.floor(d/unit)%mod).padStart(id==='days'?3:2,'0')})}tick();setInterval(tick,1000);
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.hero-content,.section,.event-card,.venue-art,.venue-info').forEach(el=>{el.classList.add('reveal');obs.observe(el)});
const petalBox=$('petals');if(petalBox&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const symbols=['✿','❀','✽','·'];setInterval(()=>{const p=document.createElement('span');p.className='petal';p.textContent=symbols[Math.floor(Math.random()*symbols.length)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(10+Math.random()*15)+'px';p.style.setProperty('--drift',(Math.random()*180-90)+'px');p.style.animationDuration=(8+Math.random()*8)+'s';petalBox.appendChild(p);setTimeout(()=>p.remove(),17000)},850)}
const music=$('musicBtn'),audio=$('weddingAudio');
let playing=false;
function setMusicState(active){
  playing=active;
  music?.classList.toggle('playing',active);
  music?.setAttribute('aria-pressed',String(active));
  music?.setAttribute('aria-label',(active?'Pause':'Play')+' Jashn-E-Bahaaraa instrumental');
  if(music)music.title=(active?'Pause':'Play')+' Jashn-E-Bahaaraa (Instrumental)';
}
async function startMusic(){
  if(!audio)return;
  try{await audio.play();}catch(err){setMusicState(false);return;}
}
function stopMusic(){if(audio){audio.pause();setMusicState(false);}}
audio?.addEventListener('play',()=>setMusicState(true));
audio?.addEventListener('pause',()=>setMusicState(false));
audio?.addEventListener('ended',()=>setMusicState(false));
// Try autoplay as soon as the page is ready. If blocked, retry on the first
// genuine user interaction (including the cover's "click to open" button).
startMusic();
let retryUsed=false;
const retryAfterGesture=()=>{
  if(retryUsed||!audio||!audio.paused)return;
  retryUsed=true;
  startMusic();
  document.removeEventListener('pointerdown',retryAfterGesture,true);
  document.removeEventListener('keydown',retryAfterGesture,true);
};
document.addEventListener('pointerdown',retryAfterGesture,true);
document.addEventListener('keydown',retryAfterGesture,true);
$('openInvitation')?.addEventListener('click',()=>startMusic());
music?.addEventListener('click',()=>{
  if(!audio)return;
  if(!audio.paused)stopMusic();else startMusic();
});
$('rsvpForm')?.addEventListener('submit',async e=>{e.preventDefault();const endpoint=cfg.formspreeEndpoint;if(!endpoint){const data=Object.fromEntries(new FormData(e.target).entries());const subject=encodeURIComponent('Wedding RSVP — '+(data.name||''));const body=encodeURIComponent(Object.entries(data).map(([k,v])=>k+': '+v).join('\n'));if(cfg.rsvpEmail){location.href=`mailto:${cfg.rsvpEmail}?subject=${subject}&body=${body}`;$('formNote').textContent='Opening your email app to send the RSVP.'}else{$('formNote').textContent='Your RSVP form is ready. To receive replies, add a Formspree endpoint or RSVP email in config.js.'}return}const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='SENDING…';try{const res=await fetch(endpoint,{method:'POST',body:new FormData(e.target),headers:{Accept:'application/json'}});if(!res.ok)throw new Error('send failed');$('formNote').textContent='Thank you! Your RSVP has been received.';e.target.reset()}catch(err){$('formNote').textContent='Sorry, your reply could not be sent. Please try again.'}finally{btn.disabled=false;btn.innerHTML='SEND YOUR RSVP <span>→</span>'}});
})();