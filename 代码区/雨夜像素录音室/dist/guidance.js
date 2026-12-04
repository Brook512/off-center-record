/** UI explanations are derived from the real score; they never award points. */
export const SECTION_GOALS = Object.freeze([
  {short:'建立',title:'节奏地基',icon:'motion'},
  {short:'错拍',title:'错拍行进',icon:'shuffle'},
  {short:'回应',title:'留白回应',icon:'headphones'},
  {short:'展开',title:'流动展开',icon:'music'},
  {short:'收束',title:'长音收束',icon:'record'},
]);
export function scoreDifference(before, after) {
  const totals = evaluation => new Map([['基础',evaluation.base || 0],...(evaluation.bonuses || []).map(b=>[b.name,b.score])]);
  const a=totals(before),b=totals(after);
  const changes=[...new Set([...a.keys(),...b.keys()])].map(name=>({name,delta:(b.get(name)||0)-(a.get(name)||0)})).filter(x=>x.delta).sort((x,y)=>Math.abs(y.delta)-Math.abs(x.delta));
  return {from:before.score,to:after.score,delta:after.score-before.score,changes};
}
export class FirstSessionGuide {
  constructor(done=false) { this.step=done?'done':'choose';this.listened=0; }
  restart() { this.step='choose';this.listened=0; }
  finish() { this.step='done'; }
  observe({used,playing,pending,visible=true,elapsedMs=0}) {
    if(this.step==='done'||!visible)return this.step;
    if(!used){this.step='choose';this.listened=0;return this.step;}
    if(this.step==='record'&&pending){this.step='listen';this.listened=0;}
    if(this.step==='choose')this.step='listen';
    if(this.step==='listen'){
      if(playing&&!pending)this.listened+=Math.min(250,Math.max(0,elapsedMs));
      else this.listened=0;
      if(this.listened>=2000)this.step='record';
    }
    return this.step;
  }
}
