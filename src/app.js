import { STORAGE_KEY, initialState, sanitizeState, moods, questions, quizResult, shuffle, letterCollection, birthdayInfo, lanternNotes, treasures, buyTreasure, ticWinner, moveTile, solvedPuzzle, makePuzzle, outfits, localDateKey, claimDailyGift, capsuleInfo, nextHug } from './model.js';
import {createGiftExperiences} from './gifts.js';
import {quizPacks,resultFor,extraLetters,smiles,snackRiddles,oddRounds,roomItems} from './content.js';

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let state;
try { state=sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY))); } catch { state=initialState(); }
const dialog=$('#activity-dialog'), content=$('#dialog-content'), toast=$('#toast');
let cleanups=[], toastTimer, activeActivity, previousFocus;
function updateUI(){
  const setText=(selector,value)=>{const node=$(selector);if(node)node.textContent=value;};
  setText('#star-count',state.stars);
  setText('#hug-total','♡ '+state.hugs+' hugs received');
  setText('#lantern-progress',state.gifts.lanterns===6?'Revisit your lights →':state.gifts.lanterns?state.gifts.lanterns+' / 6 lights lit →':'Start the journey →');
  setText('#letter-progress',state.gifts.openedLetters.length?'♡ '+state.gifts.openedLetters.length+' / 30 opened →':'Choose an envelope →');
  setText('#capsule-progress',capsuleInfo().unlocked?'Unwrap your gift →':'See the countdown →');
  document.body.classList.toggle('night',state.theme==='night');
  setText('#theme',state.theme==='night'?'☀':'☾');
  $('#theme')?.setAttribute('aria-label',state.theme==='night'?'Switch to day mode':'Switch to night mode');
  if($('#daily-caption')){$('#daily-caption').textContent=state.dailyGift===localDateKey()?'Your tiny gift has been opened. Come back another day for a new one.':'Bunny has wrapped something small and sweet.';$('#daily-button').textContent=state.dailyGift===localDateKey()?'See today’s note ♡':'Open today’s gift ✦';}
}
function storedHugs(){try{return sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY))).hugs;}catch{return 0;}}
function save(){try{state.hugs=Math.max(state.hugs,storedHugs());localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{} updateUI();}
function notify(message){const target=dialog.open?$('#dialog-toast'):toast;toast.classList.remove('show');$('#dialog-toast').classList.remove('show');target.textContent=message;target.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>target.classList.remove('show'),2900);}
function reward(n,message){state.stars+=n;save();notify('✦ +'+n+' stars · '+message);}
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let i=0;i<16;i++){const e=document.createElement('span');e.className='confetti';e.textContent=['✦','🌸','♡','✨'][i%4];e.style.left=(Math.random()*96)+'%';e.style.animationDelay=Math.random()*.3+'s';document.body.append(e);setTimeout(()=>e.remove(),1900);}
}
function clearActivity(){for(const fn of cleanups)fn();cleanups=[];}
function shell(icon,title,intro=''){
  clearActivity();dialog.classList.remove('gift-mode');content.innerHTML='';dialog.scrollTop=0;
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
function hug(){
  state.hugs=Math.max(state.hugs,storedHugs());save();
  shell('🫂','Hug delivery service','One free virtual hug, whenever you need it. No reason required.');
  const delivery=el('div','hug-delivery');
  const art=el('img');art.src='./assets/garden.webp';art.alt='A fluffy bunny bringing a little comfort';delivery.append(art,el('span','hug-spark h1','♡'),el('span','hug-spark h2','♡'),el('span','hug-spark h3','♡'));
  const display=el('div','hug-counter');display.append(el('span','', '♡'),el('h3','','Hugs received: '+state.hugs));delivery.append(display);content.append(delivery);
  const text=note('You are allowed to have a quiet, soft day.');
  const messages=['A hug for the times you feel a little tired.','A hug for your wonderful, imperfect self.','A hug just because. No explanations needed.','A bonus hug from the tiny bunny!'];
  actions(btn('Send a hug ♡',()=>{state.hugs=nextHug(state.hugs,storedHugs());save();display.lastChild.textContent='Hugs received: '+state.hugs;text.textContent=messages[(state.hugs-1)%messages.length];delivery.classList.remove('hugged');void delivery.offsetWidth;delivery.classList.add('hugged');confetti();}));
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
  content.append(el('p','label-small','Choose an outfit'));const pick=el('div','emoji-picker');for(const icon of outfits){const opt=btn(icon,()=>{state.outfit=icon;save();outfit.textContent=icon;$$('button',pick).forEach(b=>{b.classList.toggle('active',b===opt);b.setAttribute('aria-pressed',b===opt?'true':'false');});},state.outfit===icon?'active':'');opt.setAttribute('aria-label','Wear '+icon);opt.setAttribute('aria-pressed',String(state.outfit===icon));pick.append(opt);}content.append(pick);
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
  shell('🍜','The Cozy Café','Choose a snack, prepare it with Bunny Chef, and receive your tiny order.');
  const image=el('img','cafe-art');image.src='./assets/cafe.webp';image.alt='Original illustration of a bunny chef in a warm café';content.append(image);
  const menu=[['🍜','Midnight ramen','Warm, steamy ramen for a cozy evening.',['🥚','🌽','🧅']],['🥟','Momo mountain','A plate full of delicious imaginary momos.',['🌶️','🥣','🌿']],['🍫','Emergency chocolate','A little box of your favorite kind of sweetness.',['🍓','🍪','🥜']]];
  const list=stack();const status=note('Bunny chef: “No bills here. Just good vibes.”');
  const counter=el('div','cafe-counter');counter.hidden=true;content.append(counter);
  function prepare(item){
    counter.hidden=false;counter.replaceChildren();
    const tray=el('div','cafe-tray');tray.append(el('span','cafe-dish',item[0]));
    const toppings=el('div','cafe-toppings');tray.append(toppings);counter.append(tray);
    let added=[];status.textContent=item[2]+' Pick your extras, then ring the bell!';
    const extras=el('div','cafe-extras');
    for(const extra of item[3]){const b=btn(extra,()=>{if(added.includes(extra))return;added.push(extra);b.disabled=true;toppings.append(el('span','reveal-in',extra));},'soft-button');b.setAttribute('aria-label','Add extra '+extra);extras.append(b);}
    const serve=btn('Ring the bell 🔔',()=>{serve.disabled=true;for(const b of extras.children)b.disabled=true;tray.classList.add('served');status.textContent='Order ready! Bunny chef made your '+item[1].toLowerCase()+' especially for you. No bills, only smiles.';serve.textContent='Served ♡';confetti();});
    counter.append(extras,serve);
  }
  menu.forEach(item=>list.append(btn(item[0]+'  '+item[1],()=>prepare(item),'choice')));
  actions(btn('Chef’s surprise ✦',()=>prepare(menu[Math.floor(Math.random()*menu.length)]),'soft-button'));
}
function quiz(pack=quizPacks[0]){
  let answers=[];
  function step(){
    shell(pack.icon,pack.title,pack.intro);
    if(answers.length===pack.questions.length){
      const r=resultFor(pack,answers);const result=el('div','result');result.append(el('span','icon',r.icon),el('h3','',r.title),el('p','',r.description));content.append(result);
      note('Just for fun. Every version of you is wonderful.');
      reward(3,'Personality discovered!');confetti();
      actions(btn('Play again',()=>{answers=[];step();},'soft-button'),btn('More quizzes',quizzes,'soft-button'));return;
    }
    const progress=el('div','progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax',String(pack.questions.length));progress.setAttribute('aria-valuenow',String(answers.length));const bar=el('span');bar.style.width=(answers.length/pack.questions.length*100)+'%';progress.append(bar);
    content.append(el('p','label-small','Question '+(answers.length+1)+' of '+pack.questions.length),progress,el('h3','',pack.questions[answers.length].q));
    const list=stack();list.style.marginTop='14px';pack.questions[answers.length].a.forEach((a,i)=>list.append(btn(a,()=>{answers.push(i);step();},'choice')));
  }
  step();
}
const giftExperiences=createGiftExperiences({el,btn,actions,note,content,dialog,shell,save,getState:()=>state,confetti,cleanup:fn=>cleanups.push(fn),open:openActivity});
function letters(){giftExperiences.mailbox();}
function lantern(){giftExperiences.lantern();}
function scrapbook(){giftExperiences.scrapbook();}
function capsule(){giftExperiences.capsule();}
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
  note('Arijit Singh songs open on Spotify. The garden theme below is an original instrumental, not an Arijit Singh track.');
  actions(btn('Play or pause original garden theme ♫',toggleMusic,'soft-button'));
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
  shell('🎞️','Dream Cinema','A little movie room, saved for a special film someday.');
  const poster=el('img','cinema-poster');poster.src='./assets/garden.webp';poster.alt='A bunny in a glowing flower garden';content.append(poster);
  note('The cinema is waiting for its first proper film. For now, the rest of your little universe is ready to explore.');
  actions(btn('Back to the universe ♡',()=>dialog.close(),'soft-button'));
}
function games(){
  shell('🎡','Joy Arcade','Fifteen little games, plenty of joy. Collect stars as you play.');
  const list=stack();for(const [label,game] of [
   ['🧠  Memory match',memory],['💗  Catch the hearts',hearts],['🫧  Pop the bad vibes',bubbles],
   ['🐰  Find the bunny',hunt],['🌷  Odd one out',odd],['🥟  Snack riddles',riddles],
   ['✨  Repeat the pattern',pattern],['✊  Bunny rock-paper-scissors',rps],['🌸  Flower sorting',flowerSort],
   ['🍜  Take a café order',orderGame],['🎡  Wheel of smiles',wheel],['⭐  Star trail',starTrail],
   ['🪲  Catch a firefly',firefly],['🐇  Bunny tic-tac-toe',tictactoe],['🧩  Sliding garden puzzle',slidePuzzle]
  ])list.append(btn(label,game,'choice'));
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
function quizzes(){
 shell('📖','Quiz Library','Fifteen little personality adventures, just for fun.');
 const list=el('div','quiz-library');content.append(list);
 for(const pack of quizPacks)list.append(btn(pack.icon+' '+pack.title,()=>quiz(pack),'choice'));
}
function jar(){
 shell('🫙','The Happiness Jar','Forty tiny reminders for when you need a little sunshine.');
 let index=Math.floor(Math.random()*smiles.length);
 const card=el('div','smile-card',smiles[index]);card.setAttribute('role','status');content.append(card);
 actions(btn('Pick another little smile ✨',()=>{index=(index+1+Math.floor(Math.random()*(smiles.length-1)))%smiles.length;card.textContent=smiles[index];},'primary'));
}
function room(){
 shell('🛋️','Dream Room','Choose the colors and little treasures that make your hideout feel like home.');
 const scene=el('div','room-scene');scene.setAttribute('aria-label','Your decorated digital room');
 scene.append(el('span','room-window','☀️'),el('div','room-bed'));
 const plush=el('span','room-plush');const decor=el('span','room-decor');scene.append(plush,decor);content.append(scene);
 function draw(){scene.className='room-scene '+state.room.wall;plush.textContent=state.room.plush;decor.textContent=state.room.decor;}
 function choose(key,items,title){content.append(el('p','label-small',title));const grid=el('div','room-control');for(const [value,label] of items){const b=btn(label,()=>{state.room[key]=value;save();draw();for(const child of grid.children){child.classList.toggle('active',child===b);child.setAttribute('aria-pressed',String(child===b));}},state.room[key]===value?'active':'');b.setAttribute('aria-pressed',String(state.room[key]===value));grid.append(b);}content.append(grid);}
 draw();choose('wall',roomItems.walls,'Wall color');choose('plush',roomItems.plush,'Favorite plushie');choose('decor',roomItems.decor,'Little decoration');
 actions(btn('Admire my cozy room ♡',()=>{notify('Your room has been saved on this device.');confetti();}));
}
function express(){
 shell('🚂','The Dream Express','Take a tiny imaginary journey. Choose your next station.');
 const scene=el('div','express-scene');const sky=el('span','sky');const stars=el('span','starscape','✧　✦');scene.append(sky,stars,el('span','train','🚂'));content.append(scene);
 const desc=note('');const stations=[['Blossom Valley','meadow','🌸　☀️','The train drifts past cherry blossoms, flower fields and bright little cottages.'],['Cloud Café','','☁️　🌤️','A tiny café floats above the clouds. The menu is mostly imaginary ramen and momos.'],['Moonlight Galaxy','moonlit','🌙　✧','The night train carries quiet dreams through a sky of stars.']];
 function visit(i){const station=stations[i];scene.className='express-scene '+station[1];sky.textContent=station[2];desc.textContent=station[3];}
 visit(0);const list=stack();stations.forEach((station,i)=>list.append(btn('Next stop: '+station[0],()=>visit(i),'choice')));
}
function chocolate(){
 shell('🍫','Chocolate Workshop','Fill a six-piece box of imaginary handmade chocolates.');
 const chocolates=[['🍫','Milk chocolate'],['🍓','Strawberry'],['🍮','Caramel'],['🥜','Nutty chocolate'],['🍪','Cookie crumble'],['🤍','White chocolate']];
 let selected=[];const box=el('div','chocolate-box');content.append(box);const status=note('Pick a flavor to fill each little slot.');
 function draw(){box.replaceChildren();for(let i=0;i<6;i++)box.append(el('span','',selected[i]||'♡'));}draw();
 const grid=el('div','emoji-picker');chocolates.forEach(([icon,label])=>{const b=btn(icon,()=>{if(selected.length===6){status.textContent='Your box is full. Undo a piece to try another flavor.';return;}selected.push(icon);draw();status.textContent=label+' added!';},'');b.setAttribute('aria-label','Add '+label);grid.append(b);});content.append(grid);
 actions(btn('Wrap my chocolate box 🎀',()=>{if(selected.length!==6){status.textContent='Fill all six little slots first!';return;}status.textContent='One extra-sweet, beautifully wrapped chocolate box!';confetti();}),btn('Undo',()=>{selected.pop();draw();status.textContent='Pick another flavor.';},'soft-button'));
}
function court(){
 shell('⚖️','The Bunny Court','Judge Bunny has reviewed the evidence.');
 const verdicts=[['I plead snack enthusiast','Guilty of excellent snack taste! Sentence: an imaginary plate of momos.'],['The bunny did it','Objection! The court has a conflict of interest. Case dismissed.'],['I demand chocolate','Motion granted. The court recognizes chocolate emergencies.']];
 note('Case 01: the disappearance of the last chocolate. Our tiny detective has exactly zero reliable witnesses.');
 const list=stack();const verdict=note('How does Himchi plead?');verdicts.forEach(([label,msg])=>list.append(btn(label,()=>{verdict.textContent=msg;confetti();},'choice')));
}
function treasure(){
 shell('🎁','Treasure Chest','Trade your virtual stars for adorable collectibles. No real money, no chance purchases.');
 const balance=note('');const grid=el('div','treasure-grid');content.append(grid);
 function draw(){balance.textContent='✦ '+state.stars+' stars · '+state.collectibles.length+'/'+treasures.length+' treasures';grid.replaceChildren();
 for(const item of treasures){const owned=state.collectibles.includes(item.id);const b=btn('',()=>{const purchased=buyTreasure(state,item.id);if(!purchased){notify('Collect a few more stars in the arcade.');return;}state=purchased;save();draw();notify(item.title+' joined your collection!');confetti();},owned?'owned':'');b.append(el('span','',item.icon),el('span','',item.title),el('span','',owned?'Collected':'✦ '+item.price));b.disabled=owned||state.stars<item.price;b.setAttribute('aria-label',owned?item.title+' collected':'Collect '+item.title+' for '+item.price+' stars');grid.append(b);}}draw();
 actions(btn('Earn stars in the arcade',games,'soft-button'));
}
function journal(){
 shell('📔','Thoughts & Little Wins','Write something just for yourself. Entries are stored in this browser, not sent to the creator. A shared device is not private.');
 const label=el('label','label-small','A little thought');label.htmlFor='journal-input';const field=el('textarea','field');field.id='journal-input';field.rows=4;field.maxLength=400;field.placeholder='Something nice, a little thought, or anything at all…';content.append(label,field);
 const history=el('div','journal-history');
 actions(btn('Keep this little note ♡',()=>{if(!field.value.trim()){notify('Write a little note first.');return;}state.journal.push({date:new Date().toISOString().slice(0,10),text:field.value.trim().slice(0,400)});state.journal=state.journal.slice(-30);save();field.value='';render();notify('Saved on this device.');}));
 content.append(history);function render(){history.replaceChildren();for(const entry of [...state.journal].reverse()){const div=el('div','journal-note');div.append(el('small','',entry.date),el('span','',entry.text));history.append(div);}}render();
 actions(btn('Clear notebook',()=>{if(confirm('Delete all notes stored in this browser?')){state.journal=[];save();render();notify('Notebook cleared.');}},'soft-button'));
}
function gameEnd(title,points,again){
 note(title);if(points>0){reward(points,title);confetti();}
 actions(btn('Play again',again,'soft-button'),btn('Back to arcade',games,'soft-button'));
}
function hunt(){
 shell('🐰','Find the Bunny','A tiny bunny is hiding in one of the nine flower pots. Keep looking until you find it!');
 let found=0;const status=note('Find 5 bunnies.');const grid=el('div','mini-grid');content.append(grid);
 function round(){grid.replaceChildren();const hidden=Math.floor(Math.random()*9);for(let i=0;i<9;i++){const b=btn('🌷',()=>{if(i!==hidden){b.textContent='🥕';b.disabled=true;status.textContent='A carrot! Keep searching.';return;}b.textContent='🐰';found++;for(const child of grid.children)child.disabled=true;status.textContent='Bunny found: '+found+'/5';if(found===5){gameEnd('Five bunnies rescued!',5,hunt);}else{const next=btn('Next hiding place',()=>{next.remove();round();});content.append(next);}},'');b.setAttribute('aria-label','Search flower pot '+(i+1));grid.append(b);}}round();
 actions(btn('Back to arcade',games,'soft-button'));
}
function odd(){
 shell('🌷','Odd One Out','Spot the different little treasure in each group.');
 let index=0,correct=0;const progress=note('');const grid=el('div','mini-grid');content.append(grid);
 function round(){if(index===oddRounds.length){grid.replaceChildren();gameEnd('You spotted '+correct+' out of '+oddRounds.length+'!',Math.max(1,correct),odd);return;}
 const item=oddRounds[index];progress.textContent='Round '+(index+1)+' of '+oddRounds.length;grid.replaceChildren();item.items.forEach((icon,i)=>{const b=btn(icon,()=>{if(i===item.odd)correct++;index++;round();},'');b.setAttribute('aria-label','Choose '+icon+' position '+(i+1));grid.append(b);});}round();actions(btn('Back to arcade',games,'soft-button'));
}
function riddles(){
 shell('🥟','Snack Riddles','Bunny chef has five little questions for you.');
 let index=0,correct=0;const question=el('h3');const list=stack();content.insertBefore(question,list);const feedback=note('');
 function round(){list.replaceChildren();if(index===snackRiddles.length){question.textContent='Snack detective report';feedback.textContent=correct+' correct!';gameEnd('Snack detective complete!',Math.max(1,correct),riddles);return;}const item=snackRiddles[index];question.textContent=item.q;feedback.textContent='Question '+(index+1)+' of '+snackRiddles.length;item.a.forEach((answer,i)=>list.append(btn(answer,()=>{if(i===item.correct)correct++;feedback.textContent=i===item.correct?'Correct!':'The answer was '+item.a[item.correct]+'.';for(const b of list.children)b.disabled=true;list.append(btn('Next riddle',()=>{index++;round();},'soft-button'));},'choice')));}round();actions(btn('Back to arcade',games,'soft-button'));
}
function pattern(){
 shell('✨','Repeat the Pattern','Memorize a short sequence, then tap the treasures in the same order.');
 const icons=['🌷','🐰','🌙','🍫'];let level=0,sequence=[],answers=[];
 const display=el('div','sequence');const status=note('');const grid=el('div','emoji-picker');content.append(display,grid);
 function start(){sequence=Array.from({length:level+3},()=>icons[Math.floor(Math.random()*icons.length)]);answers=[];display.textContent=sequence.join(' ');status.textContent='Level '+(level+1)+'/3. Memorize the sequence.';grid.replaceChildren();grid.append(btn('I’m ready',()=>{display.textContent='？ '.repeat(sequence.length);grid.replaceChildren();for(const icon of icons){const b=btn(icon,()=>{answers.push(icon);display.textContent=answers.join(' ')+' ？'.repeat(sequence.length-answers.length);if(icon!==sequence[answers.length-1]){status.textContent='Not quite. Try the same level again!';grid.replaceChildren(btn('Try again',start,'soft-button'));return;}if(answers.length===sequence.length){level++;grid.replaceChildren();if(level===3){gameEnd('Pattern master!',6,pattern);}else{status.textContent='Wonderful!';grid.append(btn('Next level',start,'soft-button'));}}},'');b.setAttribute('aria-label','Choose '+icon);grid.append(b);}},'primary'));}start();
 actions(btn('Back to arcade',games,'soft-button'));
}
function rps(){
 shell('✊','Bunny Rock-Paper-Scissors','Five friendly rounds against the bunny. No stakes!');
 const options=['✊','✋','✌️'];const labels=['Rock','Paper','Scissors'];let round=0,wins=0;const status=note('Choose rock, paper or scissors.');const grid=el('div','emoji-picker');content.append(grid);
 options.forEach((icon,i)=>{const b=btn(icon,()=>{const theirs=Math.floor(Math.random()*3);round++;const win=(i-theirs+3)%3===1;if(win)wins++;status.textContent='Round '+round+'/5: bunny chose '+labels[theirs]+'. '+(i===theirs?'Draw!':win?'You won!':'Bunny won!');if(round===5){for(const x of grid.children)x.disabled=true;gameEnd('Five rounds complete: '+wins+' wins!',Math.max(1,wins),rps);}},'');b.setAttribute('aria-label',labels[i]);grid.append(b);});actions(btn('Back to arcade',games,'soft-button'));
}
function flowerSort(){
 shell('🌸','Flower Sorting','The bunny’s garden needs help finding certain flowers.');
 const options=['🌷','🌹','🌻','🌼','🪻','🪷'];let round=0,correct=0;
 const status=note('');const grid=el('div','mini-grid');content.append(grid);
 function next(){if(round===6){grid.replaceChildren();gameEnd('Garden sorted: '+correct+'/6!',Math.max(1,correct),flowerSort);return;}const target=options[round];status.textContent='Find this flower: '+target+' ('+(round+1)+'/6)';grid.replaceChildren();shuffle(options).forEach(icon=>{const b=btn(icon,()=>{if(icon===target)correct++;round++;next();},'');b.setAttribute('aria-label','Select '+icon);grid.append(b);});}next();actions(btn('Back to arcade',games,'soft-button'));
}
function orderGame(){
 shell('🍜','Take a Café Order','Serve the exact order for each little bunny customer.');
 const menu=['🍜','🥟','🍫','🍓'];let round=0,correct=0,order=[],selected=[];
 const orderText=note('');const tray=el('div','sequence');const options=el('div','emoji-picker');content.append(tray,options);
 function start(){if(round===4){options.replaceChildren();gameEnd('Café shift finished: '+correct+'/4 orders!',Math.max(1,correct),orderGame);return;}order=Array.from({length:3},()=>menu[Math.floor(Math.random()*menu.length)]);selected=[];orderText.textContent='Order '+(round+1)+'/4: '+order.join(' ');tray.textContent='Your tray: empty';options.replaceChildren();menu.forEach(icon=>{const b=btn(icon,()=>{if(selected.length<3)selected.push(icon);tray.textContent=selected.join(' ');},'');b.setAttribute('aria-label','Add '+icon+' to tray');options.append(b);});}
 start();actions(btn('Serve order',()=>{if(round>=4)return;if(selected.length!==3){notify('Add three items first.');return;}if(selected.join('')===order.join('')){correct++;notify('Perfect order!');}else notify('Bunny giggles. Try the next order!');round++;start();}),btn('Clear tray',()=>{selected=[];tray.textContent='Your tray: empty';},'soft-button'),btn('Back to arcade',games,'soft-button'));
}
function wheel(){
 shell('🎡','Wheel of Smiles','No entry fee. Spin for an imaginary gift and a little smile.');
 const gifts=['A giant virtual hug 🫂','A bouquet of tulips 💐','A mysterious chocolate box 🍫','A bunny cuddle 🐰','A little star wish 🌟','A cozy blanket 🧸'];
 const wheelEl=el('div','wheel-display');wheelEl.append(el('span','','♡'));content.append(wheelEl);const status=note('Every spin is a little surprise.');let turns=0;
 const spin=btn('Spin the wheel',()=>{spin.disabled=true;turns+=3;wheelEl.style.transform='rotate('+(turns*360+Math.floor(Math.random()*360))+'deg)';status.textContent='A tiny surprise is on its way…';const timer=setTimeout(()=>{status.textContent=gifts[Math.floor(Math.random()*gifts.length)];spin.disabled=false;confetti();},1050);cleanups.push(()=>clearTimeout(timer));});
 actions(spin,btn('Back to arcade',games,'soft-button'));
}
function starTrail(){
 shell('⭐','Star Trail','Follow the numbered stars in order from 1 to 9.');
 let next=1;const status=note('Find star 1.');const grid=el('div','mini-grid');content.append(grid);shuffle([1,2,3,4,5,6,7,8,9]).forEach(n=>{const b=btn('✦ '+n,()=>{if(n!==next){status.textContent='Find star '+next+' first.';return;}b.disabled=true;b.classList.add('right');next++;if(next===10){status.textContent='The constellation is complete!';gameEnd('You traced a whole constellation!',5,starTrail);}else status.textContent='Find star '+next+'.';},'');b.setAttribute('aria-label','Star '+n);grid.append(b);});
 actions(btn('Back to arcade',games,'soft-button'));
}
function firefly(){
 shell('🪲','Catch a Firefly','Wait for a glowing firefly to appear, then gently catch it. No need to rush.');
 let count=0,waiting=false;const status=note('Click ready when you are ready.');const arena=el('div','firefly-box');content.append(arena);
 const ready=btn('Ready',()=>{if(waiting)return;waiting=true;ready.disabled=true;status.textContent='Watch the night sky…';const timer=setTimeout(()=>{const b=btn('✦',()=>{count++;b.remove();waiting=false;status.textContent='Fireflies caught: '+count+'/5';if(count===5)gameEnd('Five little fireflies!',5,firefly);else ready.disabled=false;},'');b.setAttribute('aria-label','Catch firefly');arena.append(b);},500+Math.random()*1200);cleanups.push(()=>clearTimeout(timer));});
 actions(ready,btn('Back to arcade',games,'soft-button'));
}
function tictactoe(){
 shell('🐇','Bunny Tic-Tac-Toe','You are the bunny. The garden is the flower. Get three in a row!');
 let board=Array(9).fill(''),result=null;const status=note('Your turn.');const grid=el('div','mini-grid');content.append(grid);
 function draw(){grid.replaceChildren();board.forEach((v,i)=>{const b=btn(v||'·',()=>{if(board[i]||result)return;board[i]='🐰';result=ticWinner(board);if(!result){const empty=board.map((_,i)=>i).filter(i=>!board[i]);board[empty[Math.floor(Math.random()*empty.length)]]='🌷';result=ticWinner(board);}draw();if(result){status.textContent=result==='🐰'?'The bunny wins!':result==='draw'?'A friendly draw!':'The flowers win this round!';gameEnd('A lovely little game!',result==='🐰'?4:2,tictactoe);}},'');b.disabled=Boolean(v)||Boolean(result);b.setAttribute('aria-label','Tile '+(i+1)+': '+(v||'empty'));grid.append(b);});}draw();actions(btn('Back to arcade',games,'soft-button'));
}
function slidePuzzle(){
 shell('🧩','Sliding Garden Puzzle','Slide neighboring tiles into the empty space. Arrange the numbers from 1 to 8, with the blank last.');
 let board=makePuzzle(),moves=0,done=false;const status=note('Moves: 0');const grid=el('div','mini-grid');content.append(grid);
 // Use a fresh render so each tile’s label always reflects its current position.
 function render(){grid.replaceChildren();board.forEach((v,i)=>{const b=btn(v?'🌷 '+v:'',()=>{if(done)return;const next=moveTile(board,i);if(!next){notify('Choose a tile next to the empty space.');return;}board=next;moves++;status.textContent='Moves: '+moves;done=solvedPuzzle(board);render();if(done)gameEnd('Garden puzzle solved in '+moves+' moves!',6,slidePuzzle);},v?'':'blank');b.disabled=!v||done;b.setAttribute('aria-label',v?'Slide tile '+v:'Empty space');grid.append(b);});}render();
 actions(btn('New puzzle',slidePuzzle,'soft-button'),btn('Back to arcade',games,'soft-button'));
}


const gardenAudio=$('#garden-audio');if(gardenAudio)gardenAudio.volume=.35;
function audioUI(){const control=$('#music-toggle');if(!control||!gardenAudio)return;control.textContent=gardenAudio.paused?'♫':'Ⅱ';control.setAttribute('aria-label',gardenAudio.paused?'Play original garden music':'Pause original garden music');control.setAttribute('aria-pressed',String(!gardenAudio.paused));}
async function toggleMusic(){if(!gardenAudio)return;if(gardenAudio.paused){try{await gardenAudio.play();notify('Original garden music is playing.');}catch{notify('Could not play the garden theme. Try the music button again.');}}else{gardenAudio.pause();notify('Garden music paused.');}audioUI();}
function welcome(){
 let chapter=0;
 const scenes=[
  ['🐰','Himchi? Is that you?','I have been waiting! Someone planned a little universe filled with your favorite things. Apparently I am in charge of the carrots.'],
  ['💐','A place for the little things','We have flowers, chocolate, anime, ramen, momos and tiny adventures. Take only the parts that make your day a little brighter.'],
  ['🏮','A light in the quiet','On a happy day or a quiet one, the little lantern is here whenever you feel like visiting. Come as you are, and stay as long as you like.']
 ];
 function scene(){const item=scenes[chapter];shell(item[0],item[1],item[2]);const art=el('img','story-art');art.src='./assets/garden.webp';art.alt='A glowing storybook garden at dusk';content.append(art);
 const dots=el('div','story-steps');dots.setAttribute('aria-label','Chapter '+(chapter+1)+' of '+scenes.length);for(let i=0;i<scenes.length;i++)dots.append(el('span',i===chapter?'active':''));content.append(dots);
 actions(btn(chapter===2?'Wander into the universe ✨':'Next chapter ✦',()=>{if(chapter<2){chapter++;scene();}else{dialog.close();$('#worlds').scrollIntoView({behavior:'smooth'});}}),btn('Skip to the worlds',()=>{dialog.close();$('#worlds').scrollIntoView({behavior:'smooth'});},'soft-button'));}
 scene();
}
function daily(){
 shell('🎁','A little gift for today','Bunny has wrapped a tiny virtual surprise, simply because.');
 const stamp=localDateKey();let n=0;for(const ch of stamp)n=(n*31+ch.charCodeAt(0))>>>0;
 const message=smiles[n%smiles.length];const card=el('div','smile-card',message);content.append(card);
 if(state.dailyGift===stamp){note('Your 3 virtual stars have already been collected today. The little message is always available.');return;}
 const status=note('Open your tiny gift to collect 3 virtual stars.');
 const gift=btn('Unwrap my gift 🎀',()=>{const claimed=claimDailyGift(state);if(!claimed){status.textContent='Already collected today.';return;}state=claimed;save();gift.disabled=true;gift.textContent='Gift opened ♡';status.textContent='Three little stars are now part of your universe.';notify('✦ +3 stars · A gift for today!');confetti();});actions(gift);
}
const activities={hug,bunny,garden,cafe,quiz,letters,secret,music,galaxy,cinema,games,birthday,quizzes,jar,room,express,chocolate,court,treasure,journal,welcome,daily,lantern,scrapbook,capsule};
$('#close-dialog')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>{clearActivity();content.innerHTML='';activeActivity=null;$('#dialog-toast').classList.remove('show');previousFocus?.focus({preventScroll:true});});
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
$$('[data-open]').forEach(b=>b.addEventListener('click',()=>openActivity(b.dataset.open)));
$('#theme')?.addEventListener('click',()=>{state.theme=state.theme==='day'?'night':'day';save();});
$$('[data-mood]').forEach(b=>b.addEventListener('click',()=>{
  $$('[data-mood]').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false');});b.classList.add('active');b.setAttribute('aria-pressed','true');
  const msg=$('#mood-message');msg.hidden=false;msg.textContent=moods[b.dataset.mood];
  if(b.dataset.mood==='happy')confetti();
}));
$('#music-toggle')?.addEventListener('click',toggleMusic);gardenAudio?.addEventListener('play',audioUI);gardenAudio?.addEventListener('pause',audioUI);
audioUI();
for(const filter of $$('[data-filter]'))filter.addEventListener('click',()=>{for(const b of $$('[data-filter]')){b.classList.toggle('active',b===filter);b.setAttribute('aria-pressed',String(b===filter));}for(const card of $$('.world-card'))card.hidden=filter.dataset.filter!=='all'&&card.dataset.category!==filter.dataset.filter;});
$('#surprise-world')?.addEventListener('click',()=>{const visible=$$('.world-card').filter(c=>!c.hidden);if(visible.length)openActivity(visible[Math.floor(Math.random()*visible.length)].dataset.open);});
updateUI();
updateBirthday();
setInterval(()=>{updateBirthday();updateUI();},60000);
