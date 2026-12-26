import {letterCollection, capsuleInfo, scrapbookStickers} from './model.js';
import {extraLetters} from './content.js';

const letters=[...letterCollection,...extraLetters];
const letterIcons=['🌧️','☀️','🌙','✦','🍫','🌷','☕','☁️','🌦️','🌅','🫶','🌙','🧸','💐','🎞️','✦','♡','✉️','🥟','🍜','🏮','🌱','🐰','🎉','🎧','🌸','💌','🌼','⭐','🎀'];
const lights=[
  [13,72,'For your quiet days','You never need to have everything together to deserve a little kindness.'],
  [27,45,'For a tired heart','May you find a moment where nothing is expected of you.'],
  [44,58,'For your tiny joys','I hope you find a flower, a good song, or a perfectly cooked momo today.'],
  [57,27,'For your dreams','There is no deadline for becoming the person you want to be.'],
  [74,42,'For a moment of company','If you ever feel like talking, even about something ordinary, I would be glad to listen.'],
  [87,16,'For Himchi','I made this little place because I thought you deserved something that was just for you.']
];
const album=[
 {title:'A small collection of little joys',caption:'Made for Himchi, with an unreasonable number of carrots.',image:'garden.webp',kind:'cover',sticker:'♡'},
 {title:'The flower chapter',caption:'May there always be flowers worth stopping to look at, and days that feel as soft as petals.',image:'garden.webp',kind:'flower',sticker:'🌷'},
 {title:'Professional bunny appreciation',caption:'An honorary award to your fluffy companion, for being very cute and probably getting away with everything.',image:'garden.webp',kind:'bunny',sticker:'🐰'},
 {title:'The extremely important snack page',caption:'Ramen, momos, chocolate. Three perfectly valid reasons to make an ordinary evening feel special.',image:'cafe.webp',kind:'cafe',sticker:'🥟'},
 {title:'A main-character evening',caption:'An anime episode, an Arijit Singh song, a cozy blanket, and absolutely no obligation to do anything impressive.',kind:'music',sticker:'🎧'},
 {title:'A page that belongs to you',caption:'Keep one small moment from today, or simply leave it blank.',kind:'blank',sticker:'🌷'}
];
const capsuleParts=[
 ['💐','First, a bouquet','A whole bunch of flowers for your own little day. May this year have beautiful, unexpected moments.'],
 ['🐰','A note from the bunny','Official birthday announcement: today you are permitted extra snacks, extra rest, and extra birthday cake. Please report any carrot shortages.'],
 ['🌠','A wish for the year ahead','May you meet people who make you feel comfortable being yourself. May your quiet dreams grow into something wonderful.'],
 ['💌','One last little letter','Happy birthday, Himchi. I made this place because I wanted you to have something lovely to return to, not because you owe me anything. I hope this year is kind to you, and that you find joy in your own way. If you ever want to share a silly little story or a heavy day, I would be happy to listen. Have a beautiful day, just for you. ♡']
];
export function createGiftExperiences(api){
 const {el,btn,actions,note,content,dialog,shell,save,getState,confetti,cleanup}=api;
 function stage(icon,title,intro){
   shell(icon,title,intro);dialog.classList.add('gift-mode');
 }
 function lantern(){
   stage('🏮','A light for you','Follow the little lights across the sky. Every star has something waiting for you.');
   const g=getState().gifts;
   const sky=el('div','lantern-sky');sky.setAttribute('aria-label','Six lights in a moonlit garden');
   sky.append(el('div','lantern-moon'),el('div','lantern-land'));
   for(let i=0;i<35;i++){
     const dot=el('i','sky-dot');dot.style.left=((i*37+5)%97)+'%';dot.style.top=((i*19+7)%84)+'%';dot.style.animationDelay=(i%7)*.45+'s';sky.append(dot);
   }
   const status=el('div','light-message');status.setAttribute('aria-live','polite');content.append(sky,status);
   const count=note('');
   const nodes=[];
   function update(){
     for(let i=0;i<nodes.length;i++){
       nodes[i].classList.toggle('lit',i<g.lanterns);nodes[i].classList.toggle('next-light',i===g.lanterns);
       nodes[i].disabled=i>g.lanterns;nodes[i].setAttribute('aria-label','Light star '+(i+1)+': '+lights[i][2]);
       nodes[i].setAttribute('aria-pressed',String(i<g.lanterns));
     }
     for(const line of sky.querySelectorAll('.light-link'))line.classList.toggle('lit',Number(line.dataset.step)<g.lanterns);
     count.textContent=g.lanterns+' of 6 lights lit';
     finish.hidden=g.lanterns!==6;
   }
   function show(i){status.replaceChildren(el('span','light-number','✦'),el('h3','',lights[i][2]),el('p','',lights[i][3]));status.classList.remove('reveal-in');void status.offsetWidth;status.classList.add('reveal-in');}
   lights.forEach(([x,y],i)=>{
     if(i){const [px,py]=lights[i-1];const line=el('i','light-link');line.dataset.step=String(i);line.style.clipPath='polygon('+px+'% '+(py-.6)+'%, '+x+'% '+(y-.6)+'%, '+x+'% '+(y+.6)+'%, '+px+'% '+(py+.6)+'%)';sky.append(line);}
     const b=btn('✦',()=>{if(i>g.lanterns)return;if(i===g.lanterns){g.lanterns++;save();if(g.lanterns===6)confetti();}show(i);update();},'light-node');
     b.style.left=x+'%';b.style.top=y+'%';sky.append(b);nodes.push(b);
   });
   const finish=btn('Read the hidden letter ♡',()=>{
     stage('🏮','You lit up the sky, Himchi.','Keep this note for whenever you need a little warmth.');
     const letter=el('article','gift-letter reveal-in');
     letter.append(el('span','letter-seal','♡'),el('h3','','Hey, Himchi.'),el('p','','I hope the little things here make you smile, even on the most ordinary days. I would love to be someone you can feel comfortable talking to, whether it’s a random story, a new anime, or something on your mind.'),el('p','','There is no pressure to reply or to feel any particular way. I just wanted to make something thoughtful for you.'),el('p','letter-signature','The little lantern is yours. Whenever you want to visit, it’ll be here. ♡'));
     content.append(letter);actions(btn('Return to the lights',lantern,'soft-button'));
   });
   actions(finish);
   if(g.lanterns)show(g.lanterns-1);else status.append(el('h3','','A tiny light is waiting'),el('p','','Tap the glowing first star to begin.'));
   update();
 }
 function mailbox(){
   stage('💌','Little Letters','Open when you need a laugh, a little comfort, or simply something sweet.');
   const g=getState().gifts;
   let filter='all';
   const toolbar=el('div','mail-toolbar');const info=el('p','mail-count');const filters=el('div','mail-filters');
   toolbar.append(info,filters);
   const grid=el('div','mail-grid');content.append(toolbar,grid);
   const options=[['all','All letters'],['sealed','Unopened'],['saved','Favorites']];
   function render(){
     info.textContent=g.openedLetters.length+' of '+letters.length+' envelopes opened';
     grid.replaceChildren();
     let included=0;
     letters.forEach(([title],i)=>{
       const opened=g.openedLetters.includes(i),favorite=g.favoriteLetters.includes(i);
       if(filter==='sealed'&&opened||filter==='saved'&&!favorite)return;
       included++;
       const envelope=btn('',()=>viewLetter(i),'mail-card '+(opened?'opened':'sealed'));
       envelope.style.setProperty('--mail-color',['#efd4dd','#d9e6d3','#e4d9f2','#f6dcb9','#cddfed'][i%5]);
       const face=el('span','envelope-face');face.append(el('span','envelope-stamp',letterIcons[i]||'♡'),el('span','envelope-heart',opened?'✓':'♡'));
       envelope.append(face,el('strong','',title),el('small','',favorite?'♡ Favorite':opened?'Opened · read again':'Sealed'));
       envelope.setAttribute('aria-label','Open when: '+title);grid.append(envelope);
     });
     if(!included)grid.append(el('p','empty-mail',filter==='saved'?'Save a favorite by tapping the heart inside an opened letter.':'Every letter has been opened. You can read them again anytime.'));
     for(const b of filters.children)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
   }
   for(const [key,label] of options){const b=btn(label,()=>{filter=key;render();},'mail-filter');b.dataset.filter=key;filters.append(b);}
   function viewLetter(i){
     const [title,body]=letters[i];
     stage('💌','Open when… '+title.toLowerCase(),'A little note, sealed especially for you.');
     if(g.openedLetters.includes(i)){reveal();return;}
     const parcel=el('button','big-envelope');parcel.type='button';
     parcel.className='big-envelope';
     parcel.removeAttribute('disabled');
     parcel.setAttribute('aria-label','Break the seal and open letter');
     parcel.append(el('span','big-envelope-flap'),el('span','wax-seal','♡'),el('span','envelope-address','To Himchi'));
     // The envelope opens only after an explicit tap, preserving the unwrapping moment.
     parcel.addEventListener('click',()=>{if(!g.openedLetters.includes(i)){g.openedLetters.push(i);save();}reveal();});
     content.append(parcel);note('Tap the wax heart to break the seal.');actions(btn('Back to letters',mailbox,'soft-button'));
     function reveal(){
       stage('💌','Open when… '+title.toLowerCase(),'');
       const paper=el('article','gift-letter letter-body reveal-in');paper.append(el('span','letter-seal',letterIcons[i]||'♡'),el('h3','','Dear Himchi,'),el('p','',body),el('span','letter-signature','A little thought, just for you. ♡'));content.append(paper);
       const favorite=btn('SAVE',()=>{
         const idx=g.favoriteLetters.indexOf(i);if(idx<0)g.favoriteLetters.push(i);else g.favoriteLetters.splice(idx,1);save();sync();
       },'soft-button');
       function sync(){const on=g.favoriteLetters.includes(i);favorite.textContent=on?'♥ Saved to favorites':'♡ Save to favorites';favorite.setAttribute('aria-pressed',String(on));}
       sync();actions(favorite,btn('Back to letters',mailbox,'primary'));
     }
   }
   render();
 }
 function scrapbook(){
   stage('📖','The little joys album','A scrapbook of things you love, with a very last page that is yours to keep.');
   const g=getState().gifts;
   const book=el('div','album-book');book.tabIndex=0;book.setAttribute('aria-label','Scrapbook pages; use the previous and next buttons or arrow keys');
   const count=el('p','album-count');content.append(book,count);
   const prev=btn('← Previous',()=>turn(-1),'soft-button'),next=btn('Turn page →',()=>turn(1));
   actions(prev,next);
   function turn(delta){const target=g.scrapbookPage+delta;if(target<0||target>=album.length)return;g.scrapbookPage=target;save();render(delta);}
   function render(dir=1){
     const i=g.scrapbookPage,item=album[i];book.replaceChildren();book.className='album-book '+(dir<0?'reverse-turn':'forward-turn');
     const page=el('article','album-page '+item.kind);const art=el('div','album-art');
     if(item.image){const frame=el('div','album-polaroid');const image=el('img');image.src='./assets/'+item.image;image.alt=item.kind==='cafe'?'Illustrated bunny café':'Illustrated bunny in a flower garden';frame.append(image,el('span','',item.sticker));art.append(frame);}
     else if(item.kind==='music'){art.append(el('div','album-record','♪'),el('span','album-music-icon','🌙'),el('span','album-music-icon two','✦'));}
     else art.append(el('div','album-personal-sticker',g.scrapbookSticker));
     const writing=el('div','album-writing');writing.append(el('h3','',item.title),el('p','',item.caption));
     if(item.kind==='blank'){
       const label=el('label','label-small','A little joy to remember');label.htmlFor='album-note';
       const field=el('textarea','field');field.id='album-note';field.rows=3;field.maxLength=240;field.placeholder='Today I smiled because…';field.value=g.scrapbookNote;writing.append(label,field);
       const stickers=el('div','album-stickers');for(const icon of scrapbookStickers){const b=btn(icon,()=>{g.scrapbookSticker=icon;save();art.firstChild.textContent=icon;for(const b of stickers.children)b.setAttribute('aria-pressed',String(b.textContent===icon));},'');b.setAttribute('aria-label','Decorate with '+icon);b.setAttribute('aria-pressed',String(icon===g.scrapbookSticker));stickers.append(b);}
       writing.append(stickers);
       const saved=el('p','album-save-status','Saved on this browser only.');saved.setAttribute('role','status');
       field.addEventListener('input',()=>{g.scrapbookNote=field.value.slice(0,240);save();saved.textContent='Your little joy is saved on this browser.';});
       writing.append(saved);
     }
     page.append(art,writing);book.append(page);
     count.textContent='Page '+(i+1)+' of '+album.length;prev.disabled=i===0;next.disabled=i===album.length-1;
   }
   book.addEventListener('keydown',e=>{if(e.target.matches('textarea,input,button'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}});
   render();
 }
 function capsule(){
   stage('🎁','A gift for February 26','A birthday surprise for Himchi, waiting for midnight on 26 February 2027 (India time).');
   const g=getState().gifts;
   const box=el('div','capsule-scene');const wrap=el('div','capsule-present');wrap.append(el('span','present-ribbon'),el('span','present-bow','∞'),el('span','present-heart','♡'));box.append(wrap);
   const counter=el('div','capsule-count');const units=['Days','Hours','Minutes','Seconds'];for(const unit of units){const part=el('div');part.append(el('strong','','—'),el('small','',unit));counter.append(part);}
   const message=el('p','capsule-status');message.setAttribute('role','status');content.append(box,counter,message);
   const open=btn('Unwrap the birthday gift ♡',()=>{
     if(!capsuleInfo().unlocked)return;
     if(!g.capsuleReveals){g.capsuleReveals=1;save();confetti();}
     reveal();
   });
   actions(open);
   function tick(){
     const c=capsuleInfo();counter.hidden=c.unlocked;
     [c.days,c.hours,c.minutes,c.seconds].forEach((n,i)=>counter.children[i].firstChild.textContent=String(n).padStart(2,'0'));
     open.disabled=!c.unlocked;open.textContent=g.capsuleReveals?'Revisit your birthday gift ♡':'Unwrap the birthday gift ♡';
     box.classList.toggle('unlocked',c.unlocked);
     message.textContent=c.unlocked?'It’s time! Open your birthday package.':'Sealed with four little surprises. Come back on your birthday.';
   }
   tick();const interval=setInterval(tick,1000);cleanup(()=>clearInterval(interval));
   function reveal(){
     if(!capsuleInfo().unlocked)return capsule();
     stage('🎂','Happy birthday, Himchi!','Unpack each little gift in turn. You can revisit them anytime.');
     const grid=el('div','capsule-reveals');content.append(grid);
     for(let i=0;i<g.capsuleReveals;i++){
       const part=capsuleParts[i],card=el('article','capsule-keepsake reveal-in');card.append(el('span','',part[0]),el('h3','',part[1]),el('p','',part[2]));grid.append(card);
     }
     note(g.capsuleReveals+' of 4 keepsakes unwrapped');
     if(g.capsuleReveals<4)actions(btn('Unwrap the next keepsake ✦',()=>{if(!capsuleInfo().unlocked)return capsule();g.capsuleReveals++;save();confetti();reveal();}));
     else actions(btn('Make a birthday wish ✨',()=>api.open('galaxy')),btn('Return to the package',capsule,'soft-button'));
   }
 }
 return {lantern,mailbox,scrapbook,capsule};
}
