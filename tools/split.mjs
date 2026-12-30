// Writes site/quran/NNN.json (text + word timings) for every surah, and surahs.json.
import {Mushaf} from '@quran.ws/text';import fs from 'fs';const m=await Mushaf.hafs(),D=process.env.HOME+'/site/';fs.mkdirSync(D+'quran',{recursive:true});
const H=new Map(JSON.parse(fs.readFileSync('h.json')).map(x=>[x.surah+':'+x.ayah,x.segments]));const idx=[];let untimed=0;
for(let s=1;s<=114;s++){const su=m.surah(s);const ay=su.ayahs.map((a,i)=>{const w=a.text.split(' '),g=H.get(s+':'+(i+1));const ok=g.length===w.length&&g.every((q,k)=>q[0]===k&&q[1]===k+1);if(!ok)untimed++;return w.map((t,k)=>ok?[t,g[k][2],g[k][3]]:[t])});
fs.writeFileSync(D+'quran/'+String(s).padStart(3,0)+'.json',JSON.stringify(ay).replace(/\]\],\[\[/g,']],\n[['));idx.push([s,su.nameEn??su.name_en,ay.length])}
fs.writeFileSync(D+'surahs.json',JSON.stringify(idx).replace(/\],/g,'],\n'));console.log(idx.length,idx.reduce((a,b)=>a+b[2],0),'untimed',untimed);
