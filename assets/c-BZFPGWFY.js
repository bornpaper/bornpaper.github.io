import{a as l,b as e,c as r,d,h as p,i as n}from"./c-GWFGIFSE.js";var g={slug:"gazette",lang:"en",limits:{ev:5,bi:6,yr:4},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{padding:28px 34px 20px;font-size:13px}
.ears{display:grid;grid-template-columns:128px 1fr 128px;align-items:center;gap:12px}
.ear{border:1px solid var(--rule);padding:6px 8px;font-size:10px;line-height:1.35;text-align:center;height:66px;display:flex;flex-direction:column;justify-content:center;overflow:hidden;color:var(--ink-body)}
.ear b{font:900 10.5px/1.2 'BP Display',serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink)}
.ear .src{opacity:.7}
.mast{text-align:center;font:400 45px/1 'BP Blackletter','BP Display',serif;white-space:nowrap;letter-spacing:.01em;color:var(--ink)}
.rule3{border-top:1px solid var(--rule);border-bottom:3px solid var(--rule);height:6px;margin-top:9px}
.dl{display:flex;justify-content:space-between;gap:8px;font:700 10.5px/1 'BP Display',serif;letter-spacing:.13em;text-transform:uppercase;padding:6px 0;border-bottom:1px solid var(--rule);color:var(--ink-body);white-space:nowrap}
.hl{font:900 54px/1.02 'BP Display','BP Serif',serif;text-align:center;margin:11px 0 5px;height:112px;overflow:hidden;display:flex;align-items:center;justify-content:center;letter-spacing:-.01em;color:var(--ink)}
.hl span{display:block;width:100%}
.sub{font:italic 400 16.5px/1.3 'BP Serif',Georgia,serif;text-align:center;height:26px;overflow:hidden;white-space:nowrap;padding-bottom:3px;color:var(--ink-body)}
.grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border-top:3px double var(--rule);margin-top:7px;padding-top:10px;height:412px}
.col{padding:0 12px;border-right:1px solid var(--rule-soft);min-width:0;display:flex;flex-direction:column;overflow:hidden}
.col:first-child{padding-left:0}
.col:last-child{border-right:0;padding-right:0}
.lead{grid-column:span 2;display:flex;flex-direction:column}
.lead .ph{height:232px;border:1px solid var(--rule);background:var(--paper-deep)}
.lead .ph img{filter:grayscale(.15) contrast(1.04)}
.cap{font:italic 11px/1.35 'BP Serif',Georgia,serif;margin:4px 0 6px;text-align:right;color:var(--ink-soft)}
.babyline{font-style:normal;font-weight:700;color:var(--ink);margin:-4px 0 5px}
.body{column-count:2;column-gap:20px;column-rule:1px solid var(--rule-soft);font-size:12.5px;line-height:1.5;text-align:justify;hyphens:auto;flex:1;overflow:hidden;color:var(--ink-body)}
.body [data-f]::first-letter{float:left;font:900 44px/.85 'BP Display',serif;padding:4px 6px 0 0;color:var(--ink)}
.list{list-style:none;overflow:hidden;flex:1;font-size:11.5px;line-height:1.36;color:var(--ink-body)}
.list li{padding:4px 0;border-bottom:1px solid var(--rule-soft)}
.list li:last-child{border-bottom:0}
.list .y{font:900 12px/1 'BP Display',serif;margin-right:5px;color:var(--ink)}
.list .n{font-weight:700;color:var(--ink)}
.facts{display:grid;grid-template-columns:1.1fr 1.1fr .95fr;gap:0;border-top:3px double var(--rule);border-bottom:1px solid var(--rule);margin-top:8px;padding:7px 0 8px;height:104px;overflow:hidden}
.facts .fact{padding:0 11px;border-right:1px solid var(--rule-soft);min-width:0;display:flex;flex-direction:column;overflow:hidden}
.facts .fact:first-child{padding-left:0}
.facts .fact:last-child{border-right:0;padding-right:0}
.facts .kt{border-bottom-width:1px;margin-bottom:5px;font-size:10px;padding-bottom:4px}
.ft{font-size:10.5px;line-height:1.38;color:var(--ink-body);overflow:hidden;flex:1}
.fl{font-size:10px;line-height:1.35;color:var(--ink-body);overflow:hidden}
.fl b{font-weight:700;color:var(--ink)}
.prices-row{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;flex:1;align-content:center}
.prices-row div{text-align:center;border:1px solid var(--rule);padding:4px 2px;min-width:0}
.prices-row b{display:block;font:900 15px/1.1 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.prices-row small{display:block;font-size:7.5px;line-height:1.2;text-transform:uppercase;letter-spacing:.03em;margin-top:2px;color:var(--ink-soft);white-space:nowrap;overflow:hidden}
.lower{display:grid;grid-template-columns:1fr 1fr 1fr;border-top:3px double var(--rule);margin-top:8px;padding-top:8px;flex:1;min-height:0}
.nums{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:7px}
.nums div{border:1px solid var(--rule);padding:5px 3px;text-align:center;min-width:0}
.nums b{display:block;font:900 18px/1.1 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.nums small{display:block;font-size:8px;letter-spacing:.02em;text-transform:uppercase;margin-top:2px;white-space:nowrap;overflow:hidden;color:var(--ink-soft)}
.note{border:2px solid var(--rule);padding:7px 9px;flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden;background:var(--panel)}
.note .kt{border-bottom-width:1px;white-space:normal;line-height:1.15;letter-spacing:.08em}
.note .mm{font:italic 400 15px/1.35 'BP Serif',Georgia,serif;flex:1;overflow:hidden;color:var(--ink-body)}
.note .sig{font:700 11px/1.2 'BP Display',serif;text-align:right;margin-top:3px;color:var(--ink)}
.foot{display:flex;flex-direction:column;gap:1px;border-top:1px solid var(--rule);margin-top:6px;padding-top:4px;white-space:nowrap;overflow:hidden}
.foot .src{overflow:hidden;text-overflow:ellipsis;line-height:1.25}
`,render(i){let{v:t,counts:s,has:o}=i,c=o.pack?`
<div class="facts">
  <div class="fact"><div class="kt">On the Field</div><p class="ft" data-fit="8.5">${e(i,"fact.sports")}</p></div>
  <div class="fact"><div class="kt">Screen &amp; Sound</div>
    <p class="fl" data-fit="8"><b>${e(i,"fact.movie")}</b> \u2014 ${l(t["fact.movieShort"]||"")}</p>
    <p class="fl" data-fit="8"><b>\u201C${e(i,"fact.song")}\u201D</b> \u2014 ${l(t["fact.songShort"]||"")}</p>
  </div>
  <div class="fact"><div class="kt">What Things Cost</div>
    <div class="prices-row">
      <div><b>${e(i,"fact.gas")}</b><small>Gallon gas</small></div>
      <div><b>${e(i,"fact.stamp")}</b><small>1 oz stamp</small></div>
      <div><b>${e(i,"fact.wage")}</b><small>Min. wage/hr</small></div>
    </div>
  </div>
</div>`:"";return`<article class="paper gazette" data-theme="${l(i.theme)}" data-finish="${l(i.finish)}" lang="en">
<div class="ears">
  <div class="ear"><b>Price</b>Priceless<br>Keepsake Edition</div>
  <div class="mast">The BornPaper Gazette</div>
  <div class="ear"><b>Weather</b>${e(i,"wx")}<span class="src">${t.wxNote}</span></div>
</div>
<div class="rule3"></div>
<div class="dl"><span>Vol. I \xB7 No. 1</span>${e(i,"dateLine")}${e(i,"issue")}</div>
<h2 class="hl" data-fit="28">${e(i,"headline","span")}</h2>
<p class="sub" data-fit="10">${e(i,"subhead")}</p>
<div class="grid">
  <div class="col lead">${d(i,"","Click to add a photo",!0)}<div class="cap">${e(i,"name")} \xB7 ${e(i,"place")}</div>${o.baby?`<div class="cap babyline">${e(i,"babyLine")}</div>`:""}<div class="body" data-fit="9.5">${e(i,"lead")}</div></div>
  <div class="col"><div class="kt">On This Day</div><ul class="list" data-list="ev" data-fit="8.5">${r(s.ev,a=>`<li data-item="ev.${a}">${e(i,`ev.${a}.y`,"span","y")}${e(i,`ev.${a}.t`)}</li>`)}</ul></div>
</div>${c}
<div class="lower">
  <div class="col"><div class="kt">Born on This Day</div><ul class="list" data-list="bi" data-fit="8.5">${r(s.bi,a=>`<li>${e(i,`bi.${a}.y`,"span","y")}${e(i,`bi.${a}.n`,"span","n")}, ${e(i,`bi.${a}.d`)}</li>`)}</ul></div>
  <div class="col"><div class="kt">The Year ${e(i,"year")} in Brief</div><ul class="list" data-list="yr" data-fit="8.5">${r(s.yr,a=>`<li data-item="yr.${a}">${e(i,`yr.${a}.d`,"span","y")}${e(i,`yr.${a}.t`)}</li>`)}</ul></div>
  <div class="col"><div class="kt">By the Numbers</div>
    <div class="nums">
      <div><b>${e(i,"stDays")}</b><small>${e(i,"stDaysLabel")}</small></div>
      <div><b>${e(i,"stHours")}</b><small>Hours (approx.)</small></div>
      <div><b>${e(i,"stNext")}</b><small>${e(i,"stNextLabel")}</small></div>
      <div><b>${e(i,"stAge")}</b><small>${e(i,"stAgeLabel")}</small></div>
    </div>
    <div class="note"><div class="kt" data-fit="8">A Note for ${e(i,"to")}</div><div class="mm" data-fit="10">${e(i,"message")}</div>${n(i,"sig","\u2014 ")}</div>
  </div>
</div>
<div class="foot"><span class="src">${p}</span><span class="src">${e(i,"hol")}</span></div>
</article>`}};export{g as default};
