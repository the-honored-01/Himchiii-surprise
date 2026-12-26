// The scene's state is intentionally separate from the established hug/quiz storage.
export const FLOWER_KEY='himchi-moonflower-v1';
export const FLOWER_COLORS=['peach','lilac','rose'];
export const freshFlower=()=>({water:0,bloomed:false,chapter:0,color:'peach',kept:false});
export function validFlower(v){
  const state=freshFlower();if(!v||typeof v!=='object')return state;
  state.water=Number.isInteger(v.water)?Math.max(0,Math.min(3,v.water)):0;
  state.bloomed=state.water===3&&v.bloomed===true;
  state.chapter=state.bloomed&&Number.isInteger(v.chapter)?Math.max(1,Math.min(4,v.chapter)):0;
  state.color=FLOWER_COLORS.includes(v.color)?v.color:'peach';
  state.kept=state.bloomed&&v.kept===true;
  if(state.kept)state.chapter=4;
  return state;
}
export function waterFlower(s){return {...s,water:Math.min(3,s.water+1)};}
export function bloomFlower(s){return s.water===3?{...s,bloomed:true,chapter:1}:s;}
