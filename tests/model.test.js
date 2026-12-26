import {test} from 'node:test';
import assert from 'node:assert/strict';
import { initialState,sanitizeState,quizResult,results,shuffle,moods,questions,birthdayInfo,lanternNotes } from '../src/model.js';
test('initial state is fresh, safe and independent',()=>{const a=initialState();a.bouquet.push('🌹');assert.deepEqual(initialState().bouquet,[]);assert.equal(initialState().stars,0);});
test('quiz maps all four answer profiles to matching results',()=>{for(let i=0;i<4;i++)assert.equal(quizResult([i,i,i,i]),results[i]);});
test('quiz resolves ties consistently and ignores invalid indices',()=>{assert.equal(quizResult([0,1,2,3,999]),results[0]);assert.equal(quizResult([2,2,1,-1]),results[2]);});
test('state rejects malformed and oversized fields',()=>{const value=sanitizeState({stars:-1,hugs:3,bunnyName:' x '.repeat(30),theme:'bad',outfit:'invalid',bouquet:['🌹','x'],wishes:['ok',null]});assert.equal(value.stars,0);assert.equal(value.hugs,3);assert.equal(value.bunnyName.length,24);assert.equal(value.theme,'day');assert.equal(value.outfit,'🎀');assert.deepEqual(value.bouquet,['🌹']);assert.deepEqual(value.wishes,['ok']);});
test('saved state restores valid data',()=>{const v={...initialState(),stars:9,theme:'night',bunnyName:'Fluffy',outfit:'👑',wishes:['A good day'],bouquet:['🌷']};assert.deepEqual(sanitizeState(v),v);});
test('invalid whole state defaults',()=>{assert.deepEqual(sanitizeState(null),initialState());});
test('shuffle returns a permutation without modifying input',()=>{const a=[1,2,3,4];const b=shuffle(a,()=>0);assert.notDeepEqual(a,b);assert.deepEqual([...b].sort(),a);});
test('all moods and quiz questions are substantial',()=>{assert.equal(Object.keys(moods).length,5);assert.equal(questions.length,4);assert.ok(questions.every(q=>q.a.length===4));});

test('birthday countdown uses calendar days and rolls over annually',()=>{
  assert.deepEqual(birthdayInfo(new Date(2027,1,25,23,59)),{days:1,isBirthday:false,year:2027});
  assert.deepEqual(birthdayInfo(new Date(2027,1,26,13,0)),{days:0,isBirthday:true,year:2027});
  assert.deepEqual(birthdayInfo(new Date(2027,1,27)),{days:364,isBirthday:false,year:2028});
  assert.deepEqual(birthdayInfo(new Date(2026,11,27)),{days:61,isBirthday:false,year:2027});
});
test('lantern notes are supportive and offer optional contact',()=>{assert.equal(lanternNotes.length,7);assert.ok(lanternNotes.every(s=>s.length>30));});
