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
import {CAPSULE_UNLOCK,capsuleInfo,nextHug,STORAGE_KEY} from '../src/model.js';
test('upgrading the existing storage schema retains hugs, stars and existing saved values',()=>{
 const old={hugs:73,stars:19,bunnyName:'Old Bunny',theme:'night',bouquet:['🌷'],dailyGift:'2026-12-27'};
 const upgraded=sanitizeState(old);
 for(const key of Object.keys(old))assert.deepEqual(upgraded[key],old[key]);
 assert.equal(STORAGE_KEY,'little-universe-v1');
 assert.deepEqual(upgraded.gifts,initialState().gifts);
 assert.equal(nextHug(73,80),81);
 assert.equal(nextHug(80,73),81);
});
test('gift progress only accepts bounded values and favorites from opened letters',()=>{
 const state=sanitizeState({gifts:{lanterns:6,openedLetters:[2,2,3,30,-1],favoriteLetters:[2,4],scrapbookPage:5,scrapbookNote:'x'.repeat(300),scrapbookSticker:'🐰',capsuleReveals:4}});
 assert.deepEqual(state.gifts.openedLetters,[2,3]);assert.deepEqual(state.gifts.favoriteLetters,[2]);
 assert.equal(state.gifts.scrapbookNote.length,240);
 assert.equal(state.gifts.capsuleReveals,4);assert.equal(state.gifts.lanterns,6);
 assert.equal(sanitizeState({gifts:{lanterns:200,capsuleReveals:-1}}).gifts.capsuleReveals,0);
});
test('birthday capsule opens precisely at midnight India time and stays available',()=>{
 assert.equal(CAPSULE_UNLOCK,Date.parse('2027-02-25T18:30:00Z'));
 assert.deepEqual(capsuleInfo(CAPSULE_UNLOCK-1000),{unlocked:false,days:0,hours:0,minutes:0,seconds:1});
 assert.equal(capsuleInfo(CAPSULE_UNLOCK).unlocked,true);
 assert.equal(capsuleInfo(CAPSULE_UNLOCK+86400000).unlocked,true);
});
