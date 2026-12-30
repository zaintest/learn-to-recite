import {Mushaf} from '@quran.ws/text';import corpus from '@quran.ws/tajweed-rules' with {type:'json'};import {Tajweed,clusterEnd} from '@quran.ws/tajweed';import fs from 'fs';
const S=[1,94,103,104,105,106,107,108,109,110,111,112,113,114],m=await Mushaf.hafs(),T=new Tajweed(corpus),H=JSON.parse(fs.readFileSync('h.json'));
// ruling id -> the short category the lessons use
const C={'madd-tabee-kalimi':'madd','madd-silah-sughra':'madd','madd-badal':'madd','madd-muttasil':'long','madd-munfasil':'long','madd-silah-kubra':'long','madd-lazim-kalimi-muthaqqal':'long','madd-arid-lissukoon':'stop','qalqalah-sughra':'qalqalah','qalqalah-kubra':'qalqalah','qalqalah-mutatarrifa':'qalqalah','noon-mushaddadah':'ghunnah','meem-mushaddadah':'ghunnah','ikhfa-haqiqi-noon':'ikhfa','ikhfa-haqiqi-tanween':'ikhfa','iqlab-noon':'iqlab','iqlab-tanween':'iqlab','idgham-bi-ghunnah-noon':'idgham','idgham-bi-ghunnah-tanween':'idgham','idgham-bila-ghunnah-noon':'idghamplain','idgham-bila-ghunnah-tanween':'idghamplain','izhar-halqi-noon':'izhar','izhar-halqi-tanween':'izhar','ikhfa-shafawi-meem':'meemhide','idgham-shafawi-meem':'meemjoin','izhar-shafawi-meem':'meemclear','laam-shamsiyyah':'sun','lam-jalalah-tafkheem':'allahheavy','lam-jalalah-tarqeeq':'allahlight'};
const out={surahs:[]};
for(const s of S){const su=m.surah(s);const ay=su.ayahs.map((a,i)=>{const n=i+1,w=a.text.split(' ');const seg=H.find(x=>x.surah==s&&x.ayah==n).segments;const cp=[...a.text];
 const ws=[];let c=0;w.forEach((t,k)=>{const L=[...t].length;ws.push({t,s:seg[k][2],e:seg[k][3],r:[],b:c,z:c+L});c+=L+1});
 for(const p of T.analyze(a.text)){const k=C[p.hukumId];if(!k)continue;const W=ws.find(q=>p.focusStart>=q.b&&p.focusStart<q.z);const e=Math.min(clusterEnd(a.text,p.focusEnd),W.z);W.r.push([p.focusStart-W.b,e-W.b,k])}
 for(const W of ws){const c=[...W.t];c.forEach((x,i)=>{const k='خصضغطقظ'.includes(x)?'heavy':x==='ر'?'raa':0;if(k)W.r.push([i,i+1,k])})}
 return ws.map(({t,s,e,r})=>({t,s,e,r}))});
 out.surahs.push({n:s,name:su.nameEn??su.name_en??null,ar:su.nameAr??su.name_ar??null,ay})}
fs.writeFileSync(process.env.HOME+'/site/quran.json',JSON.stringify(out).replace(/\{"n":/g,'\n{"n":'));
console.log(out.surahs.map(s=>[s.n,s.name,s.ar,s.ay.length].join(' ')).join('\n'));
// word counts must equal the checker's own reference
