() => {
  const isProse = el => { const t=el.innerText.trim(); return t.split(/\s+/).length>=12; };
  const out=[];
  for (const s of document.querySelectorAll('main > section, main section[aria-labelledby]')) {
    if (s.parentElement.closest('section')) continue;
    const h=s.querySelector('h1,h2'); const blocks=[...s.querySelectorAll('p, li, dd, td, pre, table, h3, h4, ul, ol, dl, figure, .comando, [class*=comando]')];
    // walk leaf blocks in document order
    const leaves=[...s.querySelectorAll('p,h3,h4,pre,table,ul,ol,dl,figure,details,button,[role=group]')].filter(e=>e.offsetParent!==null);
    let run=0,max=0,maxW=0,runW=0, last=null;
    for (const e of leaves){ if(e.tagName==='P' && isProse(e) && !e.closest('table,li,figure,details')){ run++; runW+=e.innerText.split(/\s+/).length; if(run>max){max=run;maxW=runW} } else if(e.tagName!=='P'){ if(!(e.closest('p'))){run=0;runW=0} } }
    out.push({h:h&&h.innerText.slice(0,40), parole:s.innerText.split(/\s+/).filter(Boolean).length, maxProsaDiFila:max, paroleDiFila:maxW, alto:Math.round(s.getBoundingClientRect().height)});
  }
  return {H:document.documentElement.scrollHeight, vh:innerHeight, schermi:+(document.documentElement.scrollHeight/innerHeight).toFixed(2), sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth, parole:document.body.innerText.split(/\s+/).filter(Boolean).length, sezioni:out};
}
