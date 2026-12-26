import { STORAGE_KEY, initialState, sanitizeState, moods, questions, quizResult, shuffle, letterCollection, birthdayInfo, lanternNotes } from './model.js';

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let state;
try { state=sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY))); } catch { state=initialState(); }
const dialog=$('#activity-dialog'), content=$('#dialog-content'), toast=$('#toast');
let cleanups=[], toastTimer, activeActivity, previousFocus;
function updateUI(){
  $('#star-count').textContent=state.stars;
  document.body.classList.toggle('night',state.theme==='night');
  $('#theme').textContent=state.theme==='night'?'☀':'☾';
  $('#theme').setAttribute('aria-label',state.theme==='night'?'Switch to day mode':'Switch to night mode');
}
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{} updateUI();}
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2900);}
function reward(n,message){state.stars+=n;save();notify('✦ +'+n+' stars · '+message);}
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let i=0;i<16;i++){const e=document.createElement('span');e.className='confetti';e.textContent=['✦','🌸','♡','✨'][i%4];e.style.left=(Math.random()*96)+'%';e.style.animationDelay=Math.random()*.3+'s';document.body.append(e);setTimeout(()=>e.remove(),1900);}
}
function clearActivity(){for(const fn of cleanups)fn();cleanups=[];}
function shell(icon,title,intro=''){
  clearActivity();content.innerHTML='';
  const marker=document.createElement('span');marker.className='modal-icon';marker.textContent=icon;marker.setAttribute('aria-hidden','true');
  const heading=document.createElement('h2');heading.className='modal-title';heading.id='dialog-title';heading.textContent=title;
  content.append(marker,heading);
  if(intro){let p=document.createElement('p');p.className='modal-intro';p.textContent=intro;content.append(p);}
}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function btn(text,fn,cls='primary'){const e=el('button',cls,text);e.type='button';e.addEventListener('click',fn);return e;}
function stack(){const d=el('div','stack');content.append(d);return d;}
function actions(...buttons){const d=el('div','actions');d.append(...buttons);content.append(d);return d;}
function note(text){const n=el('p','activity-note',text);n.setAttribute('role','status');content.append(n);return n;}
function openActivity(id){
  if(!activities[id])return;
  if(!dialog.open){previousFocus=document.activeElement;dialog.showModal();}
  activeActivity=id;activities[id]();$('#close-dialog').focus();
}
$('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{clearActivity();content.innerHTML='';activeActivity=null;previousFocus?.focus();});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>openActivity(b.dataset.open)));
$('#theme').addEventListener('click',()=>{state.theme=state.theme==='day'?'night':'day';save();});
$$('[data-mood]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-mood]').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false');});b.classList.add('active');b.setAttribute('aria-pressed','true');
  const msg=$('#mood-message');msg.hidden=false;msg.textContent=moods[b.dataset.mood];
  if(b.dataset.mood==='happy')confetti();
}));
$('#reset-progress').addEventListener('click',()=>{
  if(!confirm('Reset all stars, bunny progress, bouquets and wishes on this device?'))return;
  state=initialState();save();$$('[data-mood]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});$('#mood-message').hidden=true;notify('Your little universe has a fresh start.');
});
function hug(){
  shell('🫂','Hug delivery service','One free virtual hug, whenever you need it. No reason required.');
  const display=el('div','result');display.append(el('span','icon','💗'),el('h3','','Hugs received: '+state.hugs));content.append(display);
  const text=note('You are allowed to have a quiet, soft day.');
  const messages=['A hug for the times you feel a little tired.','A hug for your wonderful, imperfect self.','A hug just because. No explanations needed.','A bonus hug from the tiny bunny!'];
  actions(btn('Send a hug ♡',()=>{state.hugs++;save();display.lastChild.textContent='Hugs received: '+state.hugs;text.textContent=messages[(state.hugs-1)%messages.length];confetti();}));
}
function bunny(){
  shell('','Bunny Kingdom','Your tiny companion is very excited to see you.');
  const big=el('div','big-bunny','🐰');const outfit=el('span','',state.outfit);big.append(outfit);content.append(big);
  const name=el('h3','modal-title',state.bunnyName);name.style.fontSize='1.6rem';content.append(name);
  const stats=el('div','bunny-stats');content.append(stats);const drawStats=()=>stats.textContent='Pets: '+state.pets+'  ·  Carrots: '+state.feeds;drawStats();
  const status=note('Hello, human! If you have snacks, this is a friendship.');
  actions(btn('Pet bunny ♡',()=>{state.pets++;save();drawStats();status.textContent=['Prrrr… best human ever.','I am a professional cuddle recipient.','Ma’am, I am a bunny, not a touchscreen.'][state.pets%3];if(state.pets%5===0){reward(2,'Bunny feels very loved!');confetti();}}),btn('Feed carrot 🥕',()=>{state.feeds++;save();drawStats();status.textContent='Finally. I was about to file a complaint.';if(state.feeds%5===0)reward(2,'Happy little bunny!');},'soft-button'));
  const label=el('label','label-small','Name your bunny');label.htmlFor='bunny-name';const input=el('input','field');input.id='bunny-name';input.maxLength=24;input.value=state.bunnyName;content.append(label,input);
  actions(btn('Save name',()=>{const v=input.value.trim();if(!v){status.textContent='A tiny name is required!';return;}state.bunnyName=v.slice(0,24);save();name.textContent=state.bunnyName;status.textContent='A name fit for royalty!';},'soft-button'));
  content.append(el('p','label-small','Choose an outfit'));const pick=el('div','emoji-picker');for(const icon of ['🎀','👑','🌸','🎩']){const opt=btn(icon,()=>{state.outfit=icon;save();outfit.textContent=icon;$$('button',pick).forEach(b=>{b.classList.toggle('active',b===opt);b.setAttribute('aria-pressed',b===opt?'true':'false');});},state.outfit===icon?'active':'');opt.setAttribute('aria-label','Wear '+icon);opt.setAttribute('aria-pressed',String(state.outfit===icon));pick.append(opt);}content.append(pick);
}
function garden(){
  shell('💐','Secret Garden','Pick up to twelve flowers and make a little bouquet.');
  const bouquet=el('div','bouquet');bouquet.setAttribute('aria-label','Your bouquet');content.append(bouquet);
  const draw=()=>{bouquet.replaceChildren();if(!state.bouquet.length)bouquet.append(el('span','','✿'));else state.bouquet.forEach(f=>bouquet.append(el('span','',f)));};draw();
  const flowers=[['🌷','Tulip','You deserve gentleness.'],['🌹','Rose','You are worthy of affection.'],['🌻','Sunflower','You bring your own sunshine.'],['🌼','Daisy','Small joys matter.'],['🪻','Lavender','You deserve moments of peace.'],['🪷','Lotus','You can bloom in your own time.']];
  const picker=el('div','emoji-picker');const status=el('p','activity-note','Your flowers will be saved on this device.');status.setAttribute('role','status');
  flowers.forEach(([icon,n,word])=>{const b=btn(icon,()=>{if(state.bouquet.length>=12){status.textContent='This bouquet is full! Remove a flower to add another.';return;}state.bouquet.push(icon);save();draw();status.textContent=word;},'');b.setAttribute('aria-label','Add '+n);picker.append(b);});content.append(picker,status);
  actions(btn('Finish bouquet ✨',()=>{if(!state.bouquet.length){status.textContent='Add a flower first!';return;}status.textContent='A bouquet as lovely as its maker. ♡';confetti();},'primary'),btn('Remove last',()=>{state.bouquet.pop();save();draw();},'soft-button'),btn('Clear',()=>{state.bouquet=[];save();draw();},'soft-button'));
}
function cafe(){
  shell('🍜','The Cozy Café','Welcome to the bunny-run café! Choose your comfort order.');
  const menu=[['🍜','Midnight ramen','Warm, steamy ramen for a cozy evening.'],['🥟','Momo mountain','A plate full of delicious imaginary momos.'],['🍫','Emergency chocolate','A little box of your favorite kind of sweetness.']];
  const list=stack();const status=note('Bunny chef: “No bills here. Just good vibes.”');
  menu.forEach(([icon,title,msg])=>list.append(btn(icon+'  '+title,()=>{status.textContent=msg+' Bunny chef says: made especially for you!';confetti();},'choice')));
  actions(btn('Chef’s surprise ✦',()=>{status.textContent=menu[Math.floor(Math.random()*menu.length)][2]+' Plus a bonus chocolate!';},'soft-button'));
}
function quiz(){
  let answers=[];
  function step(){
    shell('🔮','Anime Personality','Four tiny questions. One magical alter ego.');
    if(answers.length===questions.length){
      const r=quizResult(answers);const result=el('div','result');result.append(el('span','icon',r.icon),el('h3','',r.title),el('p','',r.description));content.append(result);
      note('Just for fun. Every version of you is wonderful.');
      reward(3,'Anime personality discovered!');confetti();
      actions(btn('Play again',()=>{answers=[];step();},'soft-button'));return;
    }
    const progress=el('div','progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax',String(questions.length));progress.setAttribute('aria-valuenow',String(answers.length));const bar=el('span');bar.style.width=(answers.length/questions.length*100)+'%';progress.append(bar);
    content.append(el('p','label-small','Question '+(answers.length+1)+' of '+questions.length),progress,el('h3','',questions[answers.length].q));
    const list=stack();list.style.marginTop='14px';questions[answers.length].a.forEach((a,i)=>list.append(btn(a,()=>{answers.push(i);step();},'choice')));
  }
  step();
}
function letters(){
  shell('💌','Little Letters','Choose an envelope that feels right for today.');
  const list=stack();letterCollection.forEach(([title,body])=>list.append(btn('✉  '+title,()=>{shell('💌',title);content.append(el('div','letter-body',body));actions(btn('Back to letters',letters,'soft-button'));},'choice')));
}
function secret(){
  shell('🏮','A little light for you','An open door, whenever you happen to need it.');
  const l=el('div','letter-body','Hey Himchi,\n\nSome people have a way of making ordinary moments feel a little brighter. I thought you deserved a little corner of the world that does the same for you.\n\nOn happy days, I hope this place makes you laugh. On the quiet ones, I hope it brings you a little warmth. And if you ever feel like talking, you can always say hello. I would be happy to listen, whether it is about something important or just a random anime episode.\n\nThere is nothing you have to say back. I simply hope you remember that you deserve thoughtful things, even on the most ordinary days.\n\nP.S. Bunny says the door stays open. And there are imaginary momos in the kitchen.');
  content.append(l);actions(btn('Leave the lantern on 🏮',()=>{notify('The little lantern is here whenever you return.');dialog.close();},'soft-button'));
  const date=new Date();let i=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000)%lanternNotes.length;
  if(i<0)i+=lanternNotes.length;const daily=note(lanternNotes[i]);
  actions(btn('Another little reminder',()=>{i=(i+1)%lanternNotes.length;daily.textContent=lanternNotes[i];},'soft-button'));
}
function birthday(){
  const info=birthdayInfo();
  if(!info.isBirthday){
    shell('🎁','A birthday surprise is waiting','A little gift for your special day, on 26 February.');
    const display=el('div','birthday-modal-count');display.append(el('strong','',String(info.days)),el('span','',info.days===1?'day to go':'days to go'));content.append(display);
    note('Bunny is secretly preparing a celebration. There is a rumour about cake, confetti and approximately one thousand flowers.');
    actions(btn('Back to the universe',()=>dialog.close(),'soft-button'));
    return;
  }
  shell('🎂','Happy birthday, Himchi!','May this little universe feel extra magical today.');
  note('I hope the year ahead brings you peaceful mornings, unexpected laughter, delicious food, flowers that make you stop and smile, and every kind of happiness that feels right for you. Here is to a year that is yours, in your own way. Happy birthday! ♡');
  const candle=el('div','birthday-cake','🎂');content.append(candle);
  actions(btn('Blow out the candles ✨',()=>{candle.textContent='🎉';notify('May your birthday wish come true!');confetti();},'primary'),btn('Make a birthday wish',galaxy,'soft-button'));
  confetti();
}
function updateBirthday(){
  const info=birthdayInfo();$('#birthday-days').textContent=info.isBirthday?'🎂':info.days;
  $('#birthday-label').textContent=info.isBirthday?'your day!':info.days===1?'day to go':'days to go';
  $('#birthday-heading').textContent=info.isBirthday?'Happy birthday, Himchi!':'A special day is coming.';
  $('#birthday-caption').textContent=info.isBirthday?'Today is all about celebrating you.':'A tiny celebration is waiting for February 26.';
  $('#birthday-button').textContent=info.isBirthday?'Open your birthday gift ✨':'Peek at the gift ♡';
}
function music(){
  shell('🎧','Melody Room','A little listening corner for Arijit Singh fans. Open your favorite songs in a separate tab.');
  const songs=[['O Maahi','Dreamy'],['Heeriye','Warm'],['Apna Bana Le','Cozy'],['Ilahi','Adventurous'],['Kesariya','Magical'],['Chaleya','Playful'],['Khairiyat','Caring']];
  const list=el('div','song-list');for(const [song,mood] of songs){const link=el('a');link.href='https://open.spotify.com/search/'+encodeURIComponent(song+' Arijit Singh');link.target='_blank';link.rel='noopener noreferrer';const d=el('div');d.append(el('strong','',song),el('small','',mood+' · Search on Spotify'));link.append(d,el('span','','↗'));list.append(link);}content.append(list);
  note('Music opens on Spotify. No recordings are hosted here.');
}
function galaxy(){
  shell('🌙','Wishing Galaxy','Write a little wish and let it live among your stars. Wishes stay only in this browser; shared devices are not private.');
  const input=el('textarea','field');input.placeholder='A little wish for myself…';input.maxLength=240;input.rows=3;input.setAttribute('aria-label','Your wish');content.append(input);
  const status=el('p','activity-note','No wish is too small.');status.setAttribute('role','status');
  actions(btn('Send a wish ✦',()=>{const v=input.value.trim();if(!v){status.textContent='Write a wish first.';return;}state.wishes.push(v.slice(0,240));state.wishes=state.wishes.slice(-20);save();input.value='';status.textContent='Your wish has joined the stars.';render();confetti();}));
  content.append(status);const list=el('ul','wish-list');content.append(list);
  function render(){list.replaceChildren();state.wishes.forEach(w=>list.append(el('li','',w)));}
  render();actions(btn('Clear my wishes',()=>{state.wishes=[];save();render();status.textContent='Your sky is clear again.';},'soft-button'));
}
function cinema(){
  shell('🎞️','Dream Cinema','A short, silent journey into the garden. A little moment of calm.');
  const v=el('video','video');v.src='./assets/garden-film.mp4';v.poster='./assets/garden.webp';v.controls=true;v.playsInline=true;v.loop=true;v.muted=true;v.preload='metadata';v.setAttribute('aria-label','Original silent garden film');content.append(v);cleanups.push(()=>v.pause());
  actions(btn('Play the garden film ▷',()=>{v.play().catch(()=>notify('Use the video controls to play.'));},'soft-button'));
}
function games(){
  shell('🎡','Joy Arcade','Three little games, plenty of joy. Collect stars as you play.');
  const list=stack();list.append(btn('🧠  Memory match',memory,'choice'),btn('💗  Catch the hearts',hearts,'choice'),btn('🫧  Pop the bad vibes',bubbles,'choice'));
}
function memory(){
  shell('🧠','Memory Match','Find all six matching pairs of tiny treasures.');
  const icons=['🐰','🌷','🍜','🥟','🍫','🌙'];const cards=shuffle([...icons,...icons]);
  let first=null,second=null,busy=false,matches=0,moves=0;
  const score=el('div','scorebar');const m=el('span','','Moves: 0');const p=el('span','','Pairs: 0/6');score.append(m,p);content.append(score);
  const grid=el('div','memory-grid');content.append(grid);
  const buttons=cards.map((icon,index)=>{
    const b=btn('♡',()=>flip(index),'memory-card');b.setAttribute('aria-label','Card '+(index+1)+', face down');grid.append(b);return b;
  });
  function flip(i){
    if(busy||buttons[i].classList.contains('matched')||i===first)return;
    let b=buttons[i];b.textContent=cards[i];b.classList.add('flipped');b.setAttribute('aria-label','Card '+(i+1)+', '+cards[i]);if(first===null){first=i;return;}
    second=i;moves++;m.textContent='Moves: '+moves;
    if(cards[first]===cards[second]){for(const index of [first,second]){buttons[index].classList.add('matched');buttons[index].disabled=true;}first=second=null;matches++;p.textContent='Pairs: '+matches+'/6';if(matches===6){reward(6,'All pairs matched!');confetti();note('You found every little treasure!');}return;}
    busy=true;const timer=setTimeout(()=>{for(const index of [first,second]){buttons[index].textContent='♡';buttons[index].classList.remove('flipped');buttons[index].setAttribute('aria-label','Card '+(index+1)+', face down');}first=second=null;busy=false;},650);cleanups.push(()=>clearTimeout(timer));
  }
  actions(btn('Shuffle again',memory,'soft-button'),btn('Back to arcade',games,'soft-button'));
}
function hearts(){
  shell('💗','Catch the Hearts','Collect as many moving hearts as you can in 20 seconds.');
  let count=0,remaining=20,running=false,clock;
  const bar=el('div','scorebar');const score=el('span','','Hearts: 0');const time=el('span','','Time: 20s');bar.append(score,time);content.append(bar);
  const arena=el('div','heart-arena');const target=btn('♥',()=>{if(!running)return;count++;score.textContent='Hearts: '+count;move();},'target-heart');target.hidden=true;target.setAttribute('aria-label','Catch a heart');arena.append(target);content.append(arena);
  function move(){target.style.left=(14+Math.random()*72)+'%';target.style.top=(18+Math.random()*64)+'%';}
  const start=btn('Start game ✦',()=>{if(running)return;if(remaining===0){hearts();return;}running=true;start.disabled=true;target.hidden=false;move();target.focus();clock=setInterval(()=>{remaining--;time.textContent='Time: '+remaining+'s';if(remaining<=0){clearInterval(clock);running=false;target.hidden=true;reward(Math.max(1,Math.min(20,count)),'Hearts collected: '+count);confetti();start.textContent='Play again';start.disabled=false;start.focus();}},1000);});
  cleanups.push(()=>clearInterval(clock));actions(start,btn('Back to arcade',games,'soft-button'));
}
function bubbles(){
  shell('🫧','Pop the Bad Vibes','Tap each bubble. Take a breath and let the bad vibes float away.');
  let popped=0;const grid=el('div','bubbles');const status=el('p','activity-note','0 of 12 bubbles popped');status.setAttribute('role','status');content.append(grid,status);
  const labels=['Stress','Self-doubt','Bad mood','Worries','Tension','Overthinking','Pressure','Noise','Grumpiness','Impatience','Fear','Bad vibes'];
  for(const label of labels){const b=btn('✧',()=>{b.textContent='♡';b.classList.add('popped');b.disabled=true;popped++;status.textContent=popped+' of 12 bubbles popped';if(popped===12){reward(4,'All bad vibes popped!');status.textContent='A little more room for good vibes. Well done!';confetti();}},'');b.setAttribute('aria-label','Pop '+label);grid.append(b);}
  actions(btn('Play again',bubbles,'soft-button'),btn('Back to arcade',games,'soft-button'));
}
const activities={hug,bunny,garden,cafe,quiz,letters,secret,music,galaxy,cinema,games,birthday};
updateUI();
updateBirthday();
setInterval(updateBirthday,60000);
