export const STORAGE_KEY = 'little-universe-v1';
export const initialState = () => ({stars:0, hugs:0, bunnyName:'Bunny', pets:0, feeds:0, theme:'day', outfit:'🎀', bouquet:[], wishes:[], collectibles:[], room:{wall:'rose',plush:'🐰',decor:'💐'}, journal:[], dailyGift:'',gifts:{lanterns:0,openedLetters:[],favoriteLetters:[],scrapbookPage:0,scrapbookNote:'',scrapbookSticker:'🌷',capsuleReveals:0}});
export const moods = {
  happy:'Look at you, bringing sunshine into the room! Save a little moment of today for yourself. ☀️',
  sad:'You do not have to pretend to be okay. A tiny soft moment is enough for now. Here is a big virtual hug. 🫂',
  tired:'Put the heavy things down for a while, if you can. Rest is allowed, and you do not need to earn it. 🌙',
  overthinking:'One thing at a time. Unclench your shoulders, take a slow breath, and let this moment be enough. ☁️',
  lonely:'You are not less wonderful just because a day feels lonely. You deserve kindness, from yourself and other people. 🌷'
};
export const questions = [
  {q:'Your ideal evening?',a:['Anime and a fluffy blanket','Ramen and momos with friends','A sunset among flowers','Music under a sky full of stars']},
  {q:'Pick a magical gift.',a:['A tiny bunny familiar','An endless chocolate stash','A flower crown that never wilts','A telescope that finds wishes']},
  {q:'What would your anime superpower be?',a:['Talking to every animal','Turning problems into snacks','Making beautiful flowers bloom','Painting the sky with stars']},
  {q:'Choose your adventure.',a:['A cozy woodland cottage','A food festival in a magical city','A secret enchanted garden','A midnight train through the galaxy']}
];
export const results = [
  {icon:'🐰',title:'The Cozy Bunny Heroine',description:'A soft-hearted adventurer who finds magic in small things. Your kindness is your secret superpower.'},
  {icon:'🍜',title:'The Legendary Foodie',description:'Playful, curious, and armed with snacks. Wherever you go, a little joy follows.'},
  {icon:'🌷',title:'The Flower Fairy',description:'You notice the beautiful little things others miss. The world looks a little brighter through your eyes.'},
  {icon:'🌙',title:'The Moonlight Dreamer',description:'A thoughtful, imaginative soul with an entire world of stories waiting to bloom.'}
];
export function quizResult(answers) {
  const counts=[0,0,0,0]; for(const answer of answers) if(Number.isInteger(answer)&&answer>=0&&answer<4) counts[answer]++;
  return results[counts.indexOf(Math.max(...counts))];
}
export function sanitizeState(value) {
  const base=initialState();
  if(!value||typeof value!=='object')return base;
  for(const key of ['stars','hugs','pets','feeds']) if(Number.isSafeInteger(value[key])&&value[key]>=0)base[key]=value[key];
  if(typeof value.bunnyName==='string'&&value.bunnyName.trim())base.bunnyName=value.bunnyName.trim().slice(0,24);
  if(value.theme==='night')base.theme='night';
  if(outfits.includes(value.outfit))base.outfit=value.outfit;
  if(Array.isArray(value.bouquet))base.bouquet=value.bouquet.filter(f=>['🌷','🌹','🌻','🌼','🪻','🪷'].includes(f)).slice(0,12);
  if(Array.isArray(value.wishes))base.wishes=value.wishes.filter(w=>typeof w==='string').map(w=>w.slice(0,240)).slice(-20);
  if(Array.isArray(value.collectibles))base.collectibles=[...new Set(value.collectibles.filter(id=>treasures.some(t=>t.id===id)))];
  if(value.room&&typeof value.room==='object'){
    if(['rose','lilac','sage','peach'].includes(value.room.wall))base.room.wall=value.room.wall;
    if(['🐰','🧸','🐱','🦊'].includes(value.room.plush))base.room.plush=value.room.plush;
    if(['💐','🎧','🍫','🌙'].includes(value.room.decor))base.room.decor=value.room.decor;
  }
  if(Array.isArray(value.journal))base.journal=value.journal.filter(v=>v&&typeof v.text==='string'&&typeof v.date==='string').slice(-30).map(v=>({text:v.text.slice(0,400),date:v.date.slice(0,30)}));
  if(typeof value.dailyGift==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value.dailyGift))base.dailyGift=value.dailyGift;
  const g=value.gifts;
  if(g&&typeof g==='object'){
    const bounded=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max?v:0;
    const ids=v=>Array.isArray(v)?[...new Set(v.filter(i=>Number.isInteger(i)&&i>=0&&i<30))]:[];
    base.gifts.lanterns=bounded(g.lanterns,6);
    base.gifts.openedLetters=ids(g.openedLetters);
    base.gifts.favoriteLetters=ids(g.favoriteLetters).filter(i=>base.gifts.openedLetters.includes(i));
    base.gifts.scrapbookPage=bounded(g.scrapbookPage,5);
    if(typeof g.scrapbookNote==='string')base.gifts.scrapbookNote=g.scrapbookNote.slice(0,240);
    if(scrapbookStickers.includes(g.scrapbookSticker))base.gifts.scrapbookSticker=g.scrapbookSticker;
    base.gifts.capsuleReveals=bounded(g.capsuleReveals,4);
  }
  return base;
}
export function shuffle(array,random=Math.random) {
  const copy=[...array]; for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];} return copy;
}
export const letterCollection=[
 ['A little low','The world can feel heavy sometimes. You don’t owe anyone a perfect smile. Take the day in small, gentle pieces. You deserve the same kindness you give others.'],
 ['In need of a smile','Official bunny announcement: you are hereby sentenced to one cozy blanket, a snack of your choice, and unlimited permission to laugh at terrible jokes. Case closed. 🐰'],
 ['Can’t sleep','Set tomorrow aside for a moment. Let your mind wander somewhere peaceful, like the little garden with its fireflies. May tonight be gentle with you.'],
 ['Proud of yourself','Please let yourself celebrate even the tiny victories. They count. You did something worth being proud of, and I hope you remember that.'],
 ['Craving chocolate','Emergency report: the bunny has discovered a severe chocolate shortage. You are the only qualified snack consultant. Your mission: find something that makes today a little sweeter.'],
 ['Need encouragement','You are allowed to change your mind, start again, and take your own time. Your worth is not measured by having everything figured out.']
];


// Calendar-day countdown using the visitor's local date parts.
// UTC date arithmetic avoids daylight-saving-hour differences.
export function birthdayInfo(now=new Date()){
  const year=now.getFullYear(), month=now.getMonth(), day=now.getDate();
  const today=Date.UTC(year,month,day);
  let target=Date.UTC(year,1,26);
  if(today>target)target=Date.UTC(year+1,1,26);
  const days=Math.round((target-today)/86400000);
  return {days,isBirthday:days===0,year:new Date(target).getUTCFullYear()};
}
export const lanternNotes=[
  'Some days call for a little company, and some call for quiet. Either way, you never have to put on a smile for me.',
  'If a day feels a little heavy and you ever feel like talking, you can reach out. I would be happy to listen.',
  'I hope you stumble across something small and lovely today — a flower, a good song, or a ridiculously good momo.',
  'You deserve the kind of care that feels peaceful, not like another thing on your to-do list.',
  'There is no need to have the perfect words. Sometimes a simple hello is enough.',
  'If today is an ordinary day, let it be ordinary. You are worth caring about on the uneventful days, too.',
  'Whatever else happens, I hope you give yourself a little kindness. You deserve that without having to do anything special.'
];

export const treasures=[
 {id:'plush',icon:'🧸',title:'Pocket Teddy',price:3},
 {id:'crown',icon:'👑',title:'Bunny Crown',price:5},
 {id:'flower',icon:'🌷',title:'Forever Tulip',price:3},
 {id:'cake',icon:'🎂',title:'Tiny Cake',price:4},
 {id:'momo',icon:'🥟',title:'Golden Momo',price:5},
 {id:'ramen',icon:'🍜',title:'Magic Ramen',price:5},
 {id:'heart',icon:'💝',title:'Heart Envelope',price:4},
 {id:'moon',icon:'🌙',title:'Pocket Moon',price:6},
 {id:'star',icon:'🌟',title:'Star Lantern',price:5},
 {id:'chocolate',icon:'🍫',title:'Chocolate Castle',price:4},
 {id:'train',icon:'🚂',title:'Dream Express Ticket',price:6},
 {id:'butterfly',icon:'🦋',title:'Dream Butterfly',price:3}
];
export function buyTreasure(s,id){
 const item=treasures.find(t=>t.id===id);
 if(!item||s.collectibles.includes(id)||s.stars<item.price)return null;
 return {...s,stars:s.stars-item.price,collectibles:[...s.collectibles,id]};
}
export function ticWinner(board){
 const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 for(const [a,b,c] of lines)if(board[a]&&board[a]===board[b]&&board[a]===board[c])return board[a];
 return board.every(Boolean)?'draw':null;
}
export function moveTile(board,index){
 const blank=board.indexOf(0);
 if(index<0||index>=9||blank<0||Math.abs(Math.floor(index/3)-Math.floor(blank/3))+Math.abs(index%3-blank%3)!==1)return null;
 const next=[...board];[next[index],next[blank]]=[next[blank],next[index]];return next;
}
export function solvedPuzzle(board){return board.length===9&&board.every((v,i)=>v===(i+1)%9);}
export function makePuzzle(random=Math.random){
 let board=[1,2,3,4,5,6,7,8,0];let previous=-1;
 for(let i=0;i<12;i++){const blank=board.indexOf(0),moves=board.map((_,idx)=>idx).filter(idx=>idx!==previous&&moveTile(board,idx));const next=moves[Math.floor(random()*moves.length)];board=moveTile(board,next);previous=blank;}
 if(solvedPuzzle(board))board=moveTile(board,7);
 return board;
}

export const outfits=['🎀','👑','🌸','🎩','🌻','🪻','🍓','🍒','⭐','🌙','🦋','🎧','🍫','🥕','🧣','🧢','🕶️','🎄','💐','💖'];
export function localDateKey(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');}
export function claimDailyGift(s,date=new Date()){const key=localDateKey(date);if(s.dailyGift===key)return null;return {...s,dailyGift:key,stars:s.stars+3};}

// The one-time gift is fixed to her upcoming birthday, midnight in India.
export const CAPSULE_UNLOCK=Date.parse('2027-02-26T00:00:00+05:30');
export const scrapbookStickers=['🌷','🐰','🍫','🍜','🥟','🌙','🎧','✨'];
export function capsuleInfo(now=Date.now()){
  const remaining=Math.max(0,CAPSULE_UNLOCK-Number(now));
  const seconds=Math.ceil(remaining/1000);
  return {unlocked:remaining===0,days:Math.floor(seconds/86400),hours:Math.floor(seconds/3600)%24,minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
}
export function nextHug(current,stored){
  return Math.min(Number.MAX_SAFE_INTEGER,Math.max(current,stored)+1);
}
