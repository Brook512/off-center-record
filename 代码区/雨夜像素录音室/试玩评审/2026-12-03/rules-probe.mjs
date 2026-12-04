// Rules-only diagnostic; these are NOT browser playtests or human player data.
import {Game} from '../../dist/game.js';
import {writeFile} from 'node:fs/promises';

function chooseCards(game,policy){
  if(policy==='single-first')return [game.hand[0].id];
  if(policy==='first-fit'){
    const seen=new Set();
    return game.hand.filter(card=>{if(seen.has(card.instrument)||seen.size>=game.slotCount)return false;seen.add(card.instrument);return true;}).map(card=>card.id);
  }
  let best=[],score=-1;
  for(let mask=1;mask<(1<<game.hand.length);mask++){
    const cards=game.hand.filter((_,i)=>mask&(1<<i));
    if(cards.length>game.slotCount||new Set(cards.map(card=>card.instrument)).size!==cards.length)continue;
    const trial=Game.fromJSON(game.serialize());
    for(const card of cards)trial.playCard(card.id);
    const value=trial.preview().score;
    if(value>score){score=value;best=cards.map(card=>card.id);}
  }
  return best;
}

const groups=[];
for(const policy of ['single-first','first-fit','greedy-current-section']){
  for(const firstGrowth of ['keys','capacity']){
    const runs=[];
    for(let seed=0;seed<100;seed++){
      const game=new Game({seed});
      const sections=[];
      while(!game.ended){
        const ids=chooseCards(game,policy);
        for(const id of ids)game.playCard(id);
        const section={segment:game.segment,slots:game.slotCount,owned:[...game.ownedInstruments],cards:game.tracks.slice(1).filter(t=>t.active).map(t=>t.cardKey),score:game.preview().score};
        game.submit();sections.push(section);
        if(!game.ended)game.chooseGrowth(game.availableGrowth.some(c=>c.id===firstGrowth)?firstGrowth:game.availableGrowth[0].id);
      }
      runs.push({seed,score:game.score,won:game.score>=game.target,sections});
    }
    const scores=runs.map(run=>run.score);
    groups.push({policy,firstGrowth,seeds:'0..99',n:runs.length,won:runs.filter(run=>run.won).length,mean:scores.reduce((a,b)=>a+b,0)/scores.length,min:Math.min(...scores),max:Math.max(...scores),sectionMeans:[1,2,3,4,5].map(s=>runs.reduce((sum,run)=>sum+run.sections[s-1].score,0)/runs.length),example:runs[0]});
  }
}

const output={scope:'Pure rules simulation, not audio evaluation or UI/player evidence. No strategic discards or full-run optimization. 100 deterministic seeds per policy.',sourceCommit:'7fbab9b8a4a7c0103b7a96e7b735957116d6cd29',groups};
await writeFile(new URL('./rules-probe-results.json',import.meta.url),JSON.stringify(output,null,2));
console.log(JSON.stringify(groups.map(({example,...summary})=>summary),null,2));
