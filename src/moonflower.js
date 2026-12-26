import {FLOWER_KEY,freshFlower,validFlower,waterFlower,bloomFlower,FLOWER_COLORS} from './flower-model.js';
const root=document.querySelector('#moonflower');
if(root)start(root);
function start(root){
  const $=s=>root.querySelector(s);
  let state;try{state=validFlower(JSON.parse(localStorage.getItem(FLOWER_KEY)));}catch{state=freshFlower();}
  const stage=$('.moon-stage'),art=$('.moon-canvas'),panel=$('.moon-copy'),title=$('#moon-title'),desc=$('#moon-description'),control=$('.moon-controls'),chapters=$('.moon-chapters'),status=$('#moon-status'),gallery=$('.moon-photos'),letter=$('.moon-letter');
  let engine=null,progress=0,held=false,frame=0,started=0,watering=false,waterTimer,holdFill,holdButton;
  function save(){try{localStorage.setItem(FLOWER_KEY,JSON.stringify(state));}catch{}}
  function announce(text){status.textContent=text;}
  function button(text,action,kind='moon-primary'){
    const b=document.createElement('button');b.type='button';b.className=kind;b.textContent=text;b.addEventListener('click',action);return b;
  }
  function showChapter(){
    clearTimeout(waterTimer);watering=false;stopHold(false);control.replaceChildren();gallery.hidden=true;letter.hidden=true;
    stage.dataset.water=String(state.water);stage.dataset.bloomed=String(state.bloomed);stage.dataset.color=state.color;stage.dataset.kept=String(state.kept);
    if(!state.bloomed){stage.style.setProperty('--bloom','0');engine?.setHold(0);}
    engine?.setState(state);
    const chapter=state.bloomed?state.chapter:state.water===3?1:0;
    [...chapters.children].forEach((n,i)=>{n.classList.toggle('current',i===chapter);n.classList.toggle('past',i<chapter);});
    root.dataset.chapter=String(chapter);
    panel.classList.remove('moon-arrival');void panel.offsetWidth;panel.classList.add('moon-arrival');
    panel.querySelector('.moon-kicker').textContent=['A little gift for Himchi','A moment to bloom','A few words for you','Little things you love','A keepsake for you'][chapter];
    if(!state.bloomed&&state.water<3){
      title.textContent=state.water===0?'A flower, just for you.':state.water===1?'Look, it’s growing.':'Almost there, Himchi.';
      desc.textContent=['Bunny found a tiny seed beneath the moon. Give it a little water and see what happens.','Small acts of care can make something beautiful. Give it another little drink.','One last splash. Every beautiful thing grows at its own pace.'][state.water];
      const b=button(state.water?'Water it again ♡':'Give it water ♡',()=>{
        if(watering||state.water>=3)return;
        watering=true;b.disabled=true;state=waterFlower(state);save();engine?.setState(state);stage.dataset.water=String(state.water);stage.classList.remove('pouring');void stage.offsetWidth;stage.classList.add('pouring');
        announce('Watered '+state.water+' of 3 times. Your flower is growing.');
        waterTimer=setTimeout(()=>{stage.classList.remove('pouring');showChapter();},matchMedia('(prefers-reduced-motion: reduce)').matches?100:1250);
      });
      const colors=document.createElement('div');colors.className='moon-colors';colors.setAttribute('role','group');colors.setAttribute('aria-label','Choose flower color');
      for(const color of FLOWER_COLORS){const b=button('',()=>{state.color=color;save();stage.dataset.color=color;engine?.setState(state);[...colors.children].forEach(v=>v.setAttribute('aria-pressed',String(v.dataset.color===color)));},'moon-swatch');b.dataset.color=color;b.setAttribute('aria-label',color+' flower');b.setAttribute('aria-pressed',String(color===state.color));colors.append(b);}
      const meter=document.createElement('div');meter.className='moon-water-meter';meter.setAttribute('aria-label',state.water+' of 3 watering steps');for(let i=0;i<3;i++){let dot=document.createElement('span');dot.classList.toggle('filled',i<state.water);meter.append(dot);}
      control.append(b,meter,colors);
    }else if(!state.bloomed){
      title.textContent='Let it bloom.';
      desc.textContent='Hold the heart for a little while. Watch your flower open, petal by petal.';
      holdButton=button('Hold to bloom ♡',()=>{},'moon-primary moon-hold');holdFill=document.createElement('span');holdFill.className='moon-hold-fill';holdFill.setAttribute('aria-hidden','true');holdButton.prepend(holdFill);
      holdButton.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;e.preventDefault();holdButton.focus();holdButton.setPointerCapture(e.pointerId);beginHold();});
      for(const event of ['pointerup','pointercancel','lostpointercapture','blur'])holdButton.addEventListener(event,()=>stopHold());
      holdButton.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();beginHold();}});
      holdButton.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();stopHold();}});
      const alternative=button('Bloom with one tap',finishBloom,'moon-secondary');
      control.append(holdButton,alternative);
    }else if(state.chapter===1){
      title.textContent='Something beautiful bloomed.';
      desc.textContent='A gentle little flower for a beautiful soul. There’s one more thing tucked inside this moment.';
      control.append(button('Read your letter →',()=>go(2)));
    }else if(state.chapter===2){
      title.textContent='Hey, Himchi.';
      desc.textContent='';
      letter.hidden=false;
      control.append(button('A few little joys →',()=>go(3)));
    }else if(state.chapter===3){
      title.textContent='Your kind of happiness.';
      desc.textContent='Flowers, warm snacks, fluffy bunnies, anime nights. I hope the little things you love keep finding you.';
      gallery.hidden=false;
      control.append(button('Keep your flower ♡',()=>{state.kept=true;go(4);}));
    }else{
      title.textContent='Your little flower is safe here.';
      desc.textContent='Come back whenever you feel like a quiet moment. You can keep this flower, or grow it again.';
      control.append(button('Explore your little universe ↓',()=>document.querySelector('#universe').scrollIntoView({behavior:'smooth'})),button('Read your letter again',()=>go(2),'moon-secondary'),button('Grow another flower',()=>{const color=state.color;state={...freshFlower(),color};save();showChapter();announce('A new seed is ready. Your other gifts and hugs are unchanged.');},'moon-secondary'));
    }
  }
  function go(chapter){state.chapter=chapter;save();showChapter();title.focus({preventScroll:true});announce(title.textContent);}
  function beginHold(){
    if(held||state.bloomed)return;held=true;started=performance.now();progress=0;
    const tick=now=>{if(!held)return;progress=Math.min(1,(now-started)/1700);stage.style.setProperty('--bloom',String(progress));if(holdFill)holdFill.style.width=progress*100+'%';engine?.setHold(progress);if(progress>=1)finishBloom();else frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);
  }
  function stopHold(reset=true){
    held=false;if(frame)cancelAnimationFrame(frame);frame=0;
    if(reset&&!state.bloomed){progress=0;stage.style.setProperty('--bloom','0');if(holdFill)holdFill.style.width='0';engine?.setHold(0);}
  }
  function finishBloom(){
    if(state.water!==3||state.bloomed)return;state=bloomFlower(state);save();stopHold(false);stage.style.setProperty('--bloom','1');engine?.setHold(1);showChapter();announce('Your flower has bloomed!');title.focus({preventScroll:true});
  }
  // The HTML/CSS garden is also functional, even if WebGL or the 3D engine is unavailable.
  showChapter();
  import('./moonflower-3d.js').then(module=>{
    engine=module.mountMoonflower(art,state);
  }).catch(()=>{stage.dataset.renderer='fallback';});
  const audio=document.querySelector('#garden-audio'),music=$('#moon-music');
  const sync=()=>{if(!audio)return;music.textContent=audio.paused?'♫ Sound off':'Ⅱ Sound on';music.setAttribute('aria-pressed',String(!audio.paused));};
  if(audio&&music){music.addEventListener('click',async()=>{try{if(audio.paused){audio.volume=.35;await audio.play();}else audio.pause();}catch{announce('Music could not start. The garden still works.');}sync();});audio.addEventListener('play',sync);audio.addEventListener('pause',sync);sync();}
}
