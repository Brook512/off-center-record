import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreDifference,FirstSessionGuide } from './dist/guidance.js';
test('score explanation balances removed, changed and newly gained bonuses',()=>{
 const d=scoreDifference({score:215,base:100,bonuses:[{name:'重音',score:70},{name:'切分',score:45}]},{score:205,base:100,bonuses:[{name:'重音',score:54},{name:'切分',score:51}]});
 assert.deepEqual(d,{from:215,to:205,delta:-10,changes:[{name:'重音',delta:-16},{name:'切分',delta:6}]});
 const removed=scoreDifference({score:215,base:100,bonuses:[{name:'重音',score:115}]},{score:0,base:0,bonuses:[]});
 assert.equal(removed.changes.reduce((sum,x)=>sum+x.delta,0),removed.delta);
});
test('guide waits for actual audible time, ignores hidden time and resets interrupted listening',()=>{
 const g=new FirstSessionGuide();
 g.observe({used:1,playing:true,pending:true,elapsedMs:10000});assert.equal(g.step,'listen');
 for(let i=0;i<10;i++)g.observe({used:1,playing:true,pending:false,visible:false,elapsedMs:250});assert.equal(g.step,'listen');
 for(let i=0;i<7;i++)g.observe({used:1,playing:true,pending:false,elapsedMs:250});assert.equal(g.step,'listen');
 g.observe({used:1,playing:false,pending:false});assert.equal(g.listened,0);
 for(let i=0;i<8;i++)g.observe({used:1,playing:true,pending:false,elapsedMs:250});assert.equal(g.step,'record');
 g.observe({used:0,playing:true});assert.equal(g.step,'choose');
 g.finish();g.observe({used:0});assert.equal(g.step,'done');g.restart();assert.equal(g.step,'choose');
});

test('a queued replacement withdraws the recording prompt until the changed arrangement has actually played',()=>{
 const guide=new FirstSessionGuide();
 for(let i=0;i<8;i++)guide.observe({used:1,playing:true,pending:false,elapsedMs:250});
 assert.equal(guide.step,'record');
 guide.observe({used:1,playing:true,pending:true,elapsedMs:250});
 assert.equal(guide.step,'listen');
 assert.equal(guide.listened,0);
 for(let i=0;i<20;i++)guide.observe({used:1,playing:true,pending:true,elapsedMs:250});
 assert.equal(guide.step,'listen');
 assert.equal(guide.listened,0);
 for(let i=0;i<7;i++)guide.observe({used:1,playing:true,pending:false,elapsedMs:250});
 assert.equal(guide.step,'listen');
 guide.observe({used:1,playing:true,pending:false,elapsedMs:250});
 assert.equal(guide.step,'record');
});
