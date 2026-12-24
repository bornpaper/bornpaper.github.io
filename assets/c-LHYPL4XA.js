import{a as o,b as a,c as d,d as p,h as c,i as v}from"./c-GWFGIFSE.js";var s=i=>`<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,t={fuel:s('<path d="M4 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15"/><path d="M3 20h13"/><path d="M4 9h10"/><path d="M14 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>'),stamp:s('<rect x="4" y="4" width="16" height="16" rx="1.5" stroke-dasharray="2.2 2.2"/><circle cx="12" cy="12" r="3.4"/><path d="M8 8.5h2M14 15.5h2"/>'),coin:s('<ellipse cx="12" cy="7" rx="7" ry="3"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7"/><path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>'),note:s('<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>'),film:s('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>'),trophy:s('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/><path d="M12 14v4M8 20h8"/>'),cal:s('<rect x="3" y="5" width="18" height="16" rx="1.5"/><path d="M3 10h18M8 3v4M16 3v4"/>'),cake:s('<path d="M4 20h16v-7H4z"/><path d="M4 16c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/><path d="M8 13V9M12 13V8M16 13V9"/>'),sun:s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),clock:s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),pin:s('<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>')},b={slug:"broadsheet",lang:"en",limits:{ev:5,bi:6,yr:4},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:20px 26px 10px;font-size:12px}
.top{display:flex;justify-content:space-between;align-items:center;gap:10px;font:700 9px/1 'BP Display',serif;letter-spacing:.16em;text-transform:uppercase;color:var(--ink-soft);border-bottom:1px solid var(--rule);padding-bottom:5px;white-space:nowrap;height:20px}
.mast{border-top:5px double var(--rule);border-bottom:5px double var(--rule);margin-top:5px;padding:6px 0 5px;text-align:center}
.mh{font:900 47px/1 'BP Display','BP Serif',serif;letter-spacing:-.005em;white-space:nowrap;color:var(--ink)}
.mh-sub{font:700 8.5px/1 system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:var(--ink-soft);margin-top:4px}
.hl{font:900 50px/1.02 'BP Display','BP Serif',serif;text-align:center;height:106px;margin-top:6px;overflow:hidden;display:flex;align-items:center;justify-content:center;letter-spacing:-.012em;color:var(--ink)}
.hl span{display:block;width:100%}
.sub{font:italic 400 15px/1.3 'BP Serif',Georgia,serif;text-align:center;height:21px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--ink-body)}
.main{display:grid;grid-template-columns:172px minmax(0,1fr) 174px;gap:11px;height:336px;border-top:3px double var(--rule);margin-top:6px;padding-top:9px}
.data{display:flex;flex-direction:column;gap:0;min-width:0;overflow:hidden;border-right:1px solid var(--rule-soft);padding-right:9px}
.data-h{font:900 10.5px/1.1 'BP Display',serif;letter-spacing:.14em;text-transform:uppercase;border-bottom:2px solid var(--rule);padding-bottom:4px;margin-bottom:3px;white-space:nowrap}
.drow{display:flex;align-items:center;gap:7px;padding:5px 0;border-bottom:1px dotted var(--rule-soft);min-height:0;overflow:hidden}
.drow:last-child{border-bottom:0}
.drow .ic{flex:none;width:18px;height:18px;color:var(--accent);padding:3px;box-sizing:content-box;border:1px solid var(--rule);border-radius:2px;background:var(--panel)}
.dv{min-width:0;flex:1}
.dv small{display:block;font:700 6.8px/1.2 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:1px}
.dv b{display:block;font:900 20px/1.05 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.dv b.txt{font:700 10.5px/1.25 'BP Serif',Georgia,serif;white-space:normal}
.drow.mid .dv b{font:900 13px/1.15 'BP Display',serif;white-space:normal}
.drow.mid .dv p{font:400 8px/1.32 'BP Serif',Georgia,serif;color:var(--ink-body)}
.drow.grow{flex:1}
.hero{display:flex;flex-direction:column;min-width:0;overflow:hidden}
.portrait{position:relative;flex:1;min-height:0;padding:5px;border:1px solid var(--rule);background:var(--paper-hi);box-shadow:0 0 0 1px var(--rule-soft) inset}
.portrait .ph{height:100%;border:1px solid var(--rule-soft)}
.portrait .ph img{filter:contrast(1.03) saturate(.96)}
.mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 196px/1 'BP Display',serif;color:var(--ink);opacity:.085;letter-spacing:-.03em;pointer-events:none;user-select:none;padding-bottom:10px}
.seal{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:104px;height:104px;border-radius:50%;border:2px solid var(--accent);outline:1px solid var(--accent);outline-offset:-6px;background:var(--paper-hi);display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--ink);box-shadow:0 6px 18px rgba(0,0,0,.12)}
.seal b{font:900 27px/1 'BP Display',serif;letter-spacing:.02em}
.seal span{font:700 9px/1 system-ui,sans-serif;letter-spacing:.26em;margin-top:5px}
.cap{display:flex;justify-content:space-between;gap:8px;align-items:baseline;font:italic 10px/1.35 'BP Serif',Georgia,serif;color:var(--ink-soft);padding:4px 1px 0;white-space:nowrap;overflow:hidden}
.cap b{font:700 10.5px/1.2 'BP Display',serif;font-style:normal;letter-spacing:.04em;color:var(--ink)}
.babyline{font:700 9.5px/1.25 'BP Display',Georgia,serif;letter-spacing:.04em;color:var(--accent);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-top:2px}
.twins{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid var(--rule);background:var(--panel);padding:7px 8px}
.box-h{font:900 11px/1.1 'BP Display',serif;letter-spacing:.1em;text-transform:uppercase;color:var(--ink);border-bottom:2px solid var(--rule);padding-bottom:4px}
.box-s{font:700 6.8px/1.3 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint);padding:3px 0 2px}
.blist{list-style:none;flex:1;min-height:0;overflow:hidden}
.blist li{padding:4px 0;border-bottom:1px dotted var(--rule-soft);font-size:8.6px;line-height:1.3;color:var(--ink-body)}
.blist li:last-child{border-bottom:0}
.blist .by{font:900 10px/1 'BP Display',serif;color:var(--accent);margin-right:4px}
.blist b{color:var(--ink);font-weight:700}
.blist .bd{display:block;font-style:italic;color:var(--ink-soft);font-size:7.8px;line-height:1.25}
.hol{border-top:1px solid var(--rule);margin-top:3px;padding-top:4px;overflow:hidden}
.hol b{display:block;font:900 7px/1.2 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:2px}
.hol span{display:block;font-size:8.4px;line-height:1.32;color:var(--ink-body)}
.lower{display:grid;grid-template-columns:1.12fr .88fr;gap:0;border-top:3px double var(--rule);margin-top:7px;padding-top:8px;flex:1;min-height:0}
.story{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;padding-right:11px;border-right:1px solid var(--rule-soft)}
.kt{font:900 10.5px/1.1 'BP Display',serif;letter-spacing:.15em;text-transform:uppercase;border-bottom:2px solid var(--rule);padding-bottom:4px;margin-bottom:5px;white-space:nowrap;color:var(--ink)}
.body{column-count:2;column-gap:14px;column-rule:1px solid var(--rule-soft);font-size:19px;line-height:1.46;text-align:justify;hyphens:auto;flex:1;min-height:0;overflow:hidden;color:var(--ink-body)}
.body [data-f]::first-letter{float:left;font:900 56px/.82 'BP Display',serif;padding:4px 7px 0 0;color:var(--ink)}
.days{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--rule-soft);margin-top:4px;padding-top:3px;font-size:8.3px;line-height:1.3;color:var(--ink-soft);white-space:nowrap;overflow:hidden;flex:none}
.days b{font:900 6.8px/1 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);margin-right:4px}
.days span{overflow:hidden;text-overflow:ellipsis}
.note{border-top:1px solid var(--rule);margin-top:5px;padding-top:5px;flex:none;overflow:hidden}
.note .nh{font:900 8.5px/1.2 'BP Display',serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.note .nh b{color:var(--accent)}
.note .mm{font:italic 400 13px/1.4 'BP Serif',Georgia,serif;color:var(--ink-body);max-height:56px;overflow:hidden}
.note .sig{display:block;font:700 10px/1.2 'BP Display',serif;text-align:right;margin-top:2px;color:var(--ink)}
.note .sig .rel{font-weight:400;color:var(--ink-soft)}
.rail{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;padding-left:11px}
.rail .blk{display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1}
.rail .blk + .blk{border-top:1px solid var(--rule);margin-top:6px;padding-top:5px}
.list{list-style:none;overflow:hidden;flex:1;min-height:0;font-size:9.8px;line-height:1.36;color:var(--ink-body)}
.list li{padding:3.5px 0;border-bottom:1px dotted var(--rule-soft)}
.list li:last-child{border-bottom:0}
.list .y{font:900 10px/1 'BP Display',serif;margin-right:4px;color:var(--accent)}
.list .n{font-weight:700;color:var(--ink)}
.stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:3px double var(--rule);border-bottom:1px solid var(--rule);margin-top:6px;padding:5px 0;height:56px;overflow:hidden;flex:none}
.stats div{text-align:center;border-right:1px solid var(--rule-soft);min-width:0}
.stats div:last-child{border-right:0}
.stats b{display:block;font:900 18px/1.1 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.stats small{display:block;font-size:7.3px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-faint);margin-top:2px;white-space:nowrap;overflow:hidden}
.foot{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--rule);margin-top:4px;padding-top:3px;height:15px;overflow:hidden;white-space:nowrap}
.foot .src{overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.foot .src:last-child{flex:none;max-width:38%}
`,render(i){let{v:l,counts:n,has:r}=i,h=`
  <div class="drow"><i>${t.fuel}</i><div class="dv"><small>Gas / gallon</small><b>${a(i,"fact.gas")}</b></div></div>
  <div class="drow"><i>${t.stamp}</i><div class="dv"><small>First-class stamp</small><b>${a(i,"fact.stamp")}</b></div></div>
  <div class="drow"><i>${t.coin}</i><div class="dv"><small>Min. wage / hour</small><b>${a(i,"fact.wage")}</b></div></div>
  <div class="drow mid"><i>${t.film}</i><div class="dv"><small>Best Picture</small><b data-fit="7.5">${a(i,"fact.movie")}</b></div></div>
  <div class="drow mid"><i>${t.note}</i><div class="dv"><small>No. 1 Song</small><b data-fit="7.5">\u201C${a(i,"fact.song")}\u201D</b></div></div>
  <div class="drow mid grow"><i>${t.trophy}</i><div class="dv"><small>On the Field</small><p data-fit="6.8">${a(i,"fact.sports")}</p></div></div>`,f=`
  <div class="drow"><i>${t.cal}</i><div class="dv"><small>${a(i,"stDaysLabel")}</small><b>${a(i,"stDays")}</b></div></div>
  <div class="drow"><i>${t.cake}</i><div class="dv"><small>${a(i,"stNextLabel")}</small><b>${a(i,"stNext")}</b></div></div>
  <div class="drow"><i>${t.clock}</i><div class="dv"><small>Born at</small><b class="txt" data-fit="8">${a(i,"time")}</b></div></div>
  <div class="drow"><i>${t.pin}</i><div class="dv"><small>Place of birth</small><b class="txt" data-fit="8">${a(i,"place")}</b></div></div>
  <div class="drow grow"><i>${t.sun}</i><div class="dv"><small>Weather</small><b class="txt" data-fit="8">${a(i,"wx")}</b></div></div>`;return`<article class="paper broadsheet" data-theme="${o(i.theme)}" data-finish="${o(i.finish)}" lang="en">
<div class="top"><span>Vol. I \xB7 No. 1</span><span>${a(i,"issue")}</span><span>${a(i,"dateLine")}</span></div>
<header class="mast">
  <div class="mh">The Classic Broadsheet</div>
  <div class="mh-sub">BornPaper Keepsake Edition \xB7 Established ${a(i,"year")} \xB7 Price: Priceless</div>
</header>
<h2 class="hl" data-fit="26">${a(i,"headline","span")}</h2>
<p class="sub" data-fit="9">${a(i,"subhead")}</p>
<div class="main">
  <aside class="data">
    <div class="data-h">${r.pack?`The ${o(l.year)} Almanac`:"At a Glance"}</div>
    ${r.pack?h:f}
  </aside>
  <div class="hero">
    <div class="portrait">${p(i,"","Click to add a photo")}${i.photo?"":`<div class="mono" aria-hidden="true">${o(r.name?l.name.trim().charAt(0).toUpperCase():"")}</div><div class="seal"><b>${o(l.mm)}\xB7${o(l.dd)}</b><span>${o(l.year)}</span></div>`}</div>
    <div class="cap"><b>${a(i,"name")}</b><span>${a(i,"place")} \xB7 ${a(i,"weekday")}</span></div>
    ${r.baby?`<div class="babyline">${a(i,"babyLine")}</div>`:""}
  </div>
  <aside class="twins">
    <div class="box-h">Famous Birthday Twins</div>
    <div class="box-s">Born on this day \xB7 ${a(i,"mds")}</div>
    <ul class="blist" data-list="bi" data-fit="7">${d(n.bi,e=>`<li>${a(i,`bi.${e}.y`,"span","by")}${a(i,`bi.${e}.n`,"b")}<span class="bd">${a(i,`bi.${e}.d`)}</span></li>`)}</ul>
    ${l.hol?`<div class="hol"><b>Also today</b><span data-fit="7">${a(i,"hol")}</span></div>`:""}
  </aside>
</div>
<section class="lower">
  <div class="story">
    <div class="kt">The Story of the Day</div>
    <div class="body" data-fit="8.5">${a(i,"lead")}</div>
    <div class="days"><span><b>Weather</b>${a(i,"wx")}</span><span><b>Star Sign</b>${a(i,"sign")}</span><span><b>Born at</b>${a(i,"time")}</span></div>
    <div class="note">
      <div class="nh">A Note for <b>${a(i,"to")}</b></div>
      <div class="mm" data-fit="9">${a(i,"message")}</div>
      ${v(i,"sig","\u2014 ")}
    </div>
  </div>
  <div class="rail">
    <div class="blk"><div class="kt">On This Day \xB7 ${a(i,"mds")}</div><ul class="list" data-list="ev" data-fit="7">${d(n.ev,e=>`<li data-item="ev.${e}">${a(i,`ev.${e}.y`,"span","y")}${a(i,`ev.${e}.t`)}</li>`)}</ul></div>
    <div class="blk"><div class="kt">The Year ${a(i,"year")} in Brief</div><ul class="list" data-list="yr" data-fit="7">${d(n.yr,e=>`<li data-item="yr.${e}">${a(i,`yr.${e}.d`,"span","y")}${a(i,`yr.${e}.t`)}</li>`)}</ul></div>
  </div>
</section>
<div class="stats">
  <div><b>${a(i,"stDays")}</b><small>${a(i,"stDaysLabel")}</small></div>
  <div><b>${a(i,"stNext")}</b><small>${a(i,"stNextLabel")}</small></div>
  <div><b>${a(i,"stAge")}</b><small>${a(i,"stAgeLabel")}</small></div>
  <div><b>${a(i,"stHours")}</b><small>Hours (approx.)</small></div>
</div>
<div class="foot"><span class="src">${c}</span><span class="src">${a(i,"hol")}</span></div>
</article>`}};export{b as default};
