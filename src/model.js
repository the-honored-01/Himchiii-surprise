export const STORAGE_KEY = 'little-universe-v1';
export const initialState = () => ({stars:0, hugs:0, bunnyName:'Bunny', pets:0, feeds:0, theme:'day', outfit:'🎀', bouquet:[], wishes:[]});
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
  if(['🎀','👑','🌸','🎩'].includes(value.outfit))base.outfit=value.outfit;
  if(Array.isArray(value.bouquet))base.bouquet=value.bouquet.filter(f=>['🌷','🌹','🌻','🌼','🪻','🪷'].includes(f)).slice(0,12);
  if(Array.isArray(value.wishes))base.wishes=value.wishes.filter(w=>typeof w==='string').map(w=>w.slice(0,240)).slice(-20);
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
