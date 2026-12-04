// Import the accepted web demo's actual event data without approximating its melody.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { createNotes, HARMONY } from '../../雨夜像素录音室/dist/score.js';
import { SEGMENTS } from '../../雨夜像素录音室/dist/content.js';
const project=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source=path.resolve(project, '../雨夜像素录音室/dist/score.js');
const data={schema_version:1,song_id:'rain-night-walk',bpm:120,meter:[4,4],steps_per_beat:4,
  source:{kind:'original-project-composition',source_path:'雨夜像素录音室/dist/score.js',sha256:createHash('sha256').update(fs.readFileSync(source)).digest('hex')},
  sections:SEGMENTS.map((s,i)=>({id:String(s.id),name:s.title,focus:s.focus,description:s.description,bars:4,steps:64,harmony:HARMONY[i],
    melody:createNotes({role:'melody',active:true},i+1),patterns:Object.fromEntries(['drums','bass','keys'].map(role=>[role,Array.from({length:4},(_,pattern)=>createNotes({role,pattern,active:true},i+1))]))}))};
fs.mkdirSync(path.join(project,'content/scores'),{recursive:true});
fs.writeFileSync(path.join(project,'content/scores/rain-night-walk.json'),JSON.stringify(data,null,2)+'\n');
console.log(JSON.stringify({sections:data.sections.length,melody_notes:data.sections.map(s=>s.melody.length),source_sha256:data.source.sha256}));
