async () => {
  for (let y=0; y<document.documentElement.scrollHeight; y+=500){ scrollTo(0,y); await new Promise(r=>setTimeout(r,60)); }
  await new Promise(r=>setTimeout(r,1500)); scrollTo(0,0);
  const W=document.documentElement.clientWidth;
  const out=[]; 
  for (const e of document.querySelectorAll('body *')) {
    const cs=getComputedStyle(e); if (cs.display==='none'||cs.visibility==='hidden') continue;
    const r=e.getBoundingClientRect(); if (!r.width) continue;
    if (e.closest('[aria-hidden=true],.sr-only,.visually-hidden')) continue;
    const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if (!own) continue;
    if (r.right>W+1 || r.left<-1) out.push({t:'fuori', tag:e.tagName, cls:String(e.className).slice(0,40), txt:e.textContent.trim().slice(0,40), l:Math.round(r.left), r:Math.round(r.right)});
    else if ((e.scrollWidth>e.clientWidth+2) && cs.overflowX!=='visible' && e.clientWidth>0 && !/auto|scroll/.test(cs.overflowX)) out.push({t:'tagliato', tag:e.tagName, cls:String(e.className).slice(0,40), txt:e.textContent.trim().slice(0,40), sw:e.scrollWidth, cw:e.clientWidth});
  }
  // overflow scroll containers
  const sc=[...document.querySelectorAll('*')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+2&&e!==document.documentElement&&e!==document.body).map(e=>({cls:String(e.className).slice(0,40), sw:e.scrollWidth, cw:e.clientWidth}));
  return {lang:document.documentElement.lang, W, sw:document.documentElement.scrollWidth, H:document.documentElement.scrollHeight, schermi:+(document.documentElement.scrollHeight/innerHeight).toFixed(2), n:out.length, out:out.slice(0,15), scorrevoli:sc.slice(0,8)};
}
