import{a as t,b as i,c as o,d as l,h as p,i as d}from"./c-GWFGIFSE.js";var c='<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10z"/></svg>',g={slug:"pastel",lang:"en",limits:{ev:5,bi:5,yr:2},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:14px}
.frame{position:absolute;inset:14px;border:1.5px solid var(--rule);opacity:.55;border-radius:28px;pointer-events:none;z-index:1}
.frame::before{content:"";position:absolute;inset:7px;border:1px solid var(--rule);opacity:.4;border-radius:21px}
.frame i{position:absolute;width:7px;height:7px;border-radius:50%;background:var(--accent);opacity:.8}
.frame i:nth-child(1){left:16px;top:16px}
.frame i:nth-child(2){right:16px;top:16px}
.frame i:nth-child(3){left:16px;bottom:16px}
.frame i:nth-child(4){right:16px;bottom:16px}
.in{position:relative;z-index:2;display:flex;flex-direction:column;height:100%;min-height:0;padding:18px 24px 8px;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px;height:13px;flex:none;font:700 7.4px/1 system-ui,sans-serif;letter-spacing:.17em;text-transform:uppercase;color:var(--ink-faint);white-space:nowrap;overflow:hidden}
.top span{overflow:hidden;text-overflow:ellipsis}
.mast{display:flex;align-items:center;justify-content:center;gap:12px;height:40px;flex:none;margin-top:2px}
.mast .sp{color:var(--accent);display:flex;align-items:center;opacity:.9}
.mast .sp.big svg{width:19px;height:19px}
.mh{font:900 37px/1 'BP Display','BP Serif',serif;letter-spacing:.004em;white-space:nowrap;color:var(--ink)}
.orn{display:flex;align-items:center;justify-content:center;gap:9px;height:17px;flex:none;margin-top:1px;font:700 7.8px/1 'BP Display',serif;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-soft);white-space:nowrap;overflow:hidden}
.orn i{display:block;width:30px;height:1px;background:var(--rule-soft);flex:none}
.orn b{display:block;width:5px;height:5px;background:var(--accent);transform:rotate(45deg);border-radius:1px;flex:none}
.hl{font:900 41px/1.08 'BP Display','BP Serif',serif;text-align:center;height:90px;flex:none;margin-top:5px;overflow:hidden;display:flex;align-items:center;justify-content:center;letter-spacing:-.008em;color:var(--ink)}
.hl span{display:block;width:100%}
.sub{font:italic 400 13px/1.32 'BP Serif',Georgia,serif;text-align:center;height:34px;flex:none;overflow:hidden;color:var(--ink-body);margin-top:2px}
.babybanner{flex:none;align-self:center;display:flex;align-items:center;gap:8px;max-width:100%;height:25px;margin-top:4px;padding:0 14px;border:1px solid var(--accent);border-radius:999px;background:var(--panel-2);color:var(--ink);overflow:hidden;white-space:nowrap}
.babybanner b{font:900 7.4px/1 system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);flex:none}
.babybanner span{font:700 10px/1.2 'BP Display',Georgia,serif;letter-spacing:.03em;overflow:hidden;text-overflow:ellipsis}
.hero{display:flex;flex-direction:column;align-items:center;height:280px;flex:none;margin-top:7px;min-height:0;overflow:hidden}
.portrait{position:relative;width:470px;max-width:100%;height:238px;padding:5px;border:1px solid var(--rule-soft);border-radius:22px;background:var(--paper-hi);box-shadow:7px 7px 0 var(--panel-2)}
.portrait .ph{height:100%;border-radius:16px;overflow:hidden;border:1px solid var(--rule-soft)}
.portrait .ph img{filter:saturate(.94) contrast(1.02)}
.mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 172px/1 'BP Display',serif;color:var(--accent);opacity:.1;letter-spacing:-.03em;pointer-events:none;user-select:none;padding-bottom:6px}
.pdate{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);text-align:center;color:var(--accent);background:var(--paper-hi);border:1px solid var(--rule-soft);border-radius:24px;padding:12px 30px 10px;box-shadow:0 6px 18px rgba(0,0,0,.06)}
.pdate b{display:block;font:900 52px/1 'BP Display',serif;letter-spacing:-.01em}
.pdate span{display:block;font:700 11px/1 system-ui,sans-serif;letter-spacing:.3em;margin-top:5px;color:var(--ink-soft)}
.cap{display:flex;align-items:baseline;justify-content:center;gap:8px;padding-top:7px;max-width:100%;white-space:nowrap;overflow:hidden;font:italic 400 9.5px/1.3 'BP Serif',Georgia,serif;color:var(--ink-soft)}
.cap b{font:900 11px/1.2 'BP Display',serif;font-style:normal;letter-spacing:.05em;text-transform:uppercase;color:var(--ink)}
.cap i{font-style:normal;color:var(--accent)}
.cards{display:grid;grid-template-columns:1fr 1fr .86fr;gap:8px;flex:1;min-height:0;margin-top:7px;overflow:hidden}
.card{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;border:1px solid var(--rule-soft);border-radius:16px;background:var(--panel);padding:8px 11px 7px}
.card h4{font:900 7.6px/1.1 system-ui,sans-serif;letter-spacing:.17em;text-transform:uppercase;color:var(--accent);margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.card ul{list-style:none;flex:1;min-height:0;overflow:hidden;font-size:9.2px;line-height:1.42;color:var(--ink-body);display:flex;flex-direction:column;justify-content:space-between}
.card li{padding:3px 0;border-bottom:1px dotted var(--rule-soft)}
.card li:last-child{border-bottom:0}
.card .y{font:900 9px/1 'BP Display',serif;color:var(--accent);margin-right:4px}
.card .n{font-weight:700;color:var(--ink)}
.card .d{display:block;font-style:italic;font-size:7.7px;line-height:1.24;color:var(--ink-soft)}
.numgrid{display:grid;grid-template-columns:1fr 1fr;gap:5px;flex:1;min-height:0;overflow:hidden}
.numgrid div{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:1px solid var(--rule-soft);border-radius:11px;background:var(--paper-hi);padding:2px 3px;min-width:0;overflow:hidden}
.numgrid b{display:block;font:900 18px/1.2 'BP Display',serif;white-space:nowrap;color:var(--ink);padding-bottom:1px}
.numgrid small{display:block;font:700 5.9px/1.2 system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--ink-soft);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.facts{display:grid;grid-template-columns:1fr 1fr 1.18fr .94fr;gap:0;height:74px;flex:none;margin-top:7px;border:1px solid var(--rule-soft);border-radius:16px;background:var(--panel);padding:7px 10px;overflow:hidden}
.facts .fc{padding:0 9px;border-right:1px solid var(--rule-soft);min-width:0;overflow:hidden;display:flex;flex-direction:column}
.facts .fc:first-child{padding-left:0}
.facts .fc:last-child{border-right:0;padding-right:0}
.fc small{display:block;font:700 6.4px/1.2 system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;color:var(--accent);margin-bottom:3px;white-space:nowrap;flex:none}
.fc b{display:block;font:700 8.8px/1.25 'BP Display',serif;color:var(--ink);overflow:hidden;flex:none;white-space:nowrap}
.fc span{display:block;font:italic 400 7.4px/1.25 'BP Serif',Georgia,serif;color:var(--ink-soft);overflow:hidden;flex:1;min-height:0}
.fc p{font-size:7.7px;line-height:1.3;color:var(--ink-body);overflow:hidden;flex:1;min-height:0}
.pprices{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;flex:1;align-content:center}
.pprices div{text-align:center;border:1px solid var(--rule-soft);border-radius:8px;background:var(--paper-hi);padding:2px 1px;min-width:0;overflow:hidden}
.pprices b{display:block;font:900 11.5px/1.05 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.pprices i{display:block;font:700 5.5px/1.2 system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;font-style:normal;color:var(--ink-faint);white-space:nowrap}
.yrrow{grid-column:1 / -1;display:grid;grid-template-columns:repeat(2,1fr);gap:12px;overflow:hidden}
.yrrow div{min-width:0;overflow:hidden;display:flex;flex-direction:column}
.yrrow span{display:block;font:900 7.4px/1.2 'BP Display',serif;color:var(--accent);margin-bottom:2px;text-transform:uppercase;letter-spacing:.06em;flex:none}
.yrrow p{font-size:7.9px;line-height:1.32;color:var(--ink-body);overflow:hidden;flex:1;min-height:0}
.bottom{display:grid;grid-template-columns:1.5fr 1fr;gap:8px;height:146px;flex:none;margin-top:7px;overflow:hidden}
.leadc,.notec{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;border:1px solid var(--rule-soft);border-radius:16px;background:var(--panel);padding:8px 12px 7px}
.leadc h4,.notec h4{font:900 7.6px/1.1 system-ui,sans-serif;letter-spacing:.17em;text-transform:uppercase;color:var(--accent);margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.leadc p{font-size:9.4px;line-height:1.44;text-align:justify;hyphens:auto;color:var(--ink-body);flex:1;min-height:0;overflow:hidden}
.notec .mm{font:italic 400 12px/1.42 'BP Serif',Georgia,serif;color:var(--ink-body);flex:1;min-height:0;overflow:hidden}
.notec .sig{display:block;text-align:right;font:700 9.5px/1.2 'BP Display',serif;color:var(--ink);flex:none;margin-top:3px}
.notec .sig .rel{font-weight:400;color:var(--ink-soft)}
.foot{display:flex;justify-content:center;height:13px;flex:none;margin-top:4px;overflow:hidden;white-space:nowrap}
.foot .src{overflow:hidden;text-overflow:ellipsis;text-align:center}
`,render(e){let{v:r,counts:n,has:s}=e,f=`
  <div class="fc"><small>Best Picture</small><b data-fit="6.5">${i(e,"fact.movie")}</b><span data-fit="6">${t(r["fact.movieShort"]||"")}</span></div>
  <div class="fc"><small>No. 1 Song</small><b data-fit="6.5">\u201C${i(e,"fact.song")}\u201D</b><span data-fit="6">${t(r["fact.songShort"]||"")}</span></div>
  <div class="fc"><small>On the Field</small><p data-fit="6">${i(e,"fact.sports")}</p></div>
  <div class="fc"><small>What Things Cost</small>
    <div class="pprices">
      <div><b>${i(e,"fact.gas")}</b><i>Gas</i></div>
      <div><b>${i(e,"fact.stamp")}</b><i>Stamp</i></div>
      <div><b>${i(e,"fact.wage")}</b><i>Wage</i></div>
    </div>
  </div>`,h=`<div class="yrrow">${o(n.yr,a=>`<div><span>${i(e,`yr.${a}.d`)}</span><p data-fit="6.2">${i(e,`yr.${a}.t`)}</p></div>`)}</div>`;return`<article class="paper pastel" data-theme="${t(e.theme)}" data-finish="${t(e.finish)}" lang="en">
<div class="frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="in">
  <div class="top"><span>${i(e,"eyebrow")}</span><span>${i(e,"issue")}</span></div>
  <header class="mast">
    <span class="sp">${c}</span>
    <div class="mh">The BornPaper Pastel</div>
    <span class="sp big">${c}</span>
  </header>
  <div class="orn"><i></i><b></b><span>${i(e,"dateLine")}</span><b></b><i></i></div>
  <h2 class="hl" data-fit="23">${i(e,"headline","span")}</h2>
  <p class="sub" data-fit="8.5">${i(e,"subhead")}</p>
  ${s.baby?`<div class="babybanner"><b>New arrival</b><span data-fit="8">${i(e,"babyLine")}</span></div>`:""}
  <div class="hero">
    <div class="portrait">${l(e,"","Click to add a photo")}${e.photo?"":`<div class="mono" aria-hidden="true">${t(s.name?r.name.trim().charAt(0).toUpperCase():"")}</div><div class="pdate"><b>${t(r.mm)}\xB7${t(r.dd)}</b><span>${t(r.year)}</span></div>`}</div>
    <div class="cap"><b>${i(e,"name")}</b><i>\xB7</i>${i(e,"place")}<i>\xB7</i>${i(e,"weekday")}</div>
  </div>
  <div class="cards">
    <section class="card"><h4>On This Day</h4><ul data-list="ev" data-fit="6.2">${o(n.ev,a=>`<li data-item="ev.${a}">${i(e,`ev.${a}.y`,"span","y")}${i(e,`ev.${a}.t`)}</li>`)}</ul></section>
    <section class="card"><h4>Born on This Day</h4><ul data-list="bi" data-fit="6.2">${o(n.bi,a=>`<li>${i(e,`bi.${a}.y`,"span","y")}${i(e,`bi.${a}.n`,"span","n")}<span class="d">${i(e,`bi.${a}.d`)}</span></li>`)}</ul></section>
    <section class="card"><h4>By the Numbers</h4>
      <div class="numgrid">
        <div><b data-fit="8">${i(e,"stDays")}</b><small>${i(e,"stDaysLabel")}</small></div>
        <div><b data-fit="8">${i(e,"stNext")}</b><small>${i(e,"stNextLabel")}</small></div>
        <div><b data-fit="8">${i(e,"stAge")}</b><small>${i(e,"stAgeLabel")}</small></div>
        <div><b data-fit="8">${i(e,"stHours")}</b><small>Hours (approx.)</small></div>
      </div>
    </section>
  </div>
  <section class="facts">${s.pack?f:h}</section>
  <div class="bottom">
    <div class="leadc"><h4>The Story of the Day</h4><p data-fit="6.4">${i(e,"lead")}</p></div>
    <div class="notec"><h4>A Note for ${i(e,"to")}</h4><div class="mm" data-fit="7.5">${i(e,"message")}</div>${d(e,"sig","\u2014 ")}</div>
  </div>
  <div class="foot"><span class="src">${p}</span></div>
</div>
</article>`}};export{g as default};
