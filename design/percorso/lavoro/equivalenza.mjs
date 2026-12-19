// Dopo una correzione che cambia solo attributi o testo nascosto: il sito di adesso ha lo stesso impianto di quello già provato?
// Per cinque pagine (en, de, hu, el, fi) a sei larghezze apre le due cartelle, con il movimento ridotto, e confronta il rettangolo di ogni elemento e l'altezza della pagina.
// Uso: PLAYWRIGHT=… node lavoro/equivalenza.mjs <sito provato> <sito di adesso> [chromium|firefox|webkit]   (esce 0 comunque: dice «N confronti, M diversi»; ignora .solo-lettori e lo span dell'icona di .web)
import {pathToFileURL} from 'node:url';
const SK='/home/dev/.claude/plugins/cache/swissknife/swissknife/0.56.2/skills/design-system-generator/scripts';
const {servi}=await import(pathToFileURL(`${SK}/lib/servi.mjs`).href);
const {avvia}=await import(pathToFileURL(`${SK}/lib/comune.mjs`).href);
const [A,B,motore='chromium']=process.argv.slice(2);
const sa=await servi(A,{fresco:true}), sb=await servi(B,{fresco:true}); const b=await avvia(motore);
const raccogli=async(porta,pg,w,h)=>{const ctx=await b.newContext({viewport:{width:w,height:h},locale:'en',reducedMotion:'reduce'});const p=await ctx.newPage();await p.goto(`http://127.0.0.1:${porta}/${pg}`,{waitUntil:'networkidle'});await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{const o=[];document.body.querySelectorAll('*').forEach(e=>{if(e.closest('.solo-lettori,script,style')||e.parentElement.closest('.web'))return;const q=e.getBoundingClientRect();o.push(e.tagName+'.'+String(e.className).split(' ')[0]+' '+[q.x,q.y,q.width,q.height].map(v=>Math.round(v*10)/10).join(','))});return {o,H:document.documentElement.scrollHeight}});await ctx.close();return r};
let diff=0,tot=0;
for (const pg of ['index.html','de/index.html','hu/index.html','el/index.html','fi/index.html']) for (const [w,h] of [[320,568],[390,844],[640,900],[820,1180],[1024,768],[1440,900]]) {
  const x=await raccogli(sa.address().port,pg,w,h), y=await raccogli(sb.address().port,pg,w,h); tot++;
  const uguali=x.o.length===y.o.length&&x.o.every((v,i)=>v===y.o[i])&&x.H===y.H;
  if(!uguali){diff++;const i=x.o.findIndex((v,i)=>v!==y.o[i]);console.log('DIVERSO',pg,w,'elementi',x.o.length,y.o.length,'altezza',x.H,y.H,i>=0?x.o[i]+' ≠ '+y.o[i]:'')}
}
console.log(`${tot} confronti, ${diff} diversi (${motore})`);
await b.close(); sa.close(); sb.close();
