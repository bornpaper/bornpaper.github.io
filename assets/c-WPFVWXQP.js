import{a as s,b as i,c as r,h as l,i as p}from"./c-GWFGIFSE.js";var c={slug:"minimal",lang:"en",limits:{ev:4,bi:4,yr:0},fields:["occasion","name","date","headline","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:56px 68px 34px}
.top{display:flex;justify-content:space-between;gap:16px;font:700 11px/1 system-ui,sans-serif;letter-spacing:.3em;color:var(--ink-faint);text-transform:uppercase;white-space:nowrap}
.top b{color:var(--accent);font-weight:800}
.date{margin-top:36px;display:flex;align-items:flex-end;gap:20px;height:168px}
.date .yy{font:400 28px/1 'BP Display',serif;color:var(--ink-faint);letter-spacing:.08em;padding-bottom:18px;writing-mode:vertical-rl;transform:rotate(180deg)}
.date .md{font:400 182px/.8 'BP Display',serif;letter-spacing:-.04em;white-space:nowrap;color:var(--ink)}
.date .md i{font-style:normal;color:var(--accent)}
.name{margin-top:26px;font-weight:900;font-size:52px;line-height:1.12;height:118px;overflow:hidden;display:flex;align-items:flex-end;color:var(--ink)}
.name span{display:block;width:100%}
.facts{margin-top:12px;display:flex;flex-wrap:wrap;gap:4px 16px;font-size:14px;color:var(--ink-soft);height:22px;overflow:hidden;white-space:nowrap}
.facts>span+span::before{content:"\xB7";margin-right:16px;color:var(--accent)}
.facts .babyline{color:var(--accent);font-weight:700}
.rule{border:0;border-top:1px solid var(--rule);margin:24px 0 18px;width:64px}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:36px;height:252px}
.cols h3{font:700 11px/1 system-ui,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:12px}
.cols ul{list-style:none;font-size:13px;line-height:1.6;height:226px;overflow:hidden;color:var(--ink-body)}
.cols li{padding:6px 0;border-top:1px solid var(--rule-soft)}
.cols .y{font:700 13.5px/1 'BP Display',serif;color:var(--accent);margin-right:7px}
.cols .n{font-weight:700;margin-right:3px;color:var(--ink)}
.yearfacts{display:grid;grid-template-columns:1.15fr 1fr .95fr;gap:18px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:12px 0;margin-top:18px;height:100px;overflow:hidden}
.yearfacts h4{font:700 10px/1 system-ui,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:5px;white-space:nowrap}
.yearfacts p{font-size:11.5px;line-height:1.42;color:var(--ink-body);overflow:hidden}
.yearfacts p b{color:var(--ink);font-weight:700}
.yf-prices{display:flex;gap:8px}
.yf-prices div{flex:1;text-align:center;border:1px solid var(--rule-soft);padding:4px 2px;min-width:0}
.yf-prices b{display:block;font:900 15px/1.1 'BP Display',serif;color:var(--ink);white-space:nowrap}
.yf-prices small{display:block;font-size:7.5px;line-height:1.2;text-transform:uppercase;margin-top:2px;color:var(--ink-faint);white-space:nowrap}
.stats{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);margin-top:18px;padding:12px 0;flex:none}
.stats div{text-align:center;border-right:1px solid var(--rule-soft);min-width:0}
.stats div:last-child{border-right:0}
.stats b{display:block;font:400 30px/1.1 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.stats small{display:block;font-size:11px;color:var(--ink-faint);margin-top:3px;letter-spacing:.08em;white-space:nowrap;overflow:hidden}
.msg{flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;min-height:0;overflow:hidden;padding-top:10px}
.msg .mm{font-size:18px;line-height:1.65;max-height:92px;overflow:hidden;color:var(--ink-body)}
.msg .to{font-size:13.5px;color:var(--accent);letter-spacing:.12em;margin-bottom:6px;text-transform:uppercase}
.msg .sig{font:italic 400 13.5px/1.4 'BP Serif',Georgia,serif;color:var(--ink-soft);margin-top:8px;letter-spacing:.06em}
.src{text-align:center;color:var(--ink-faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`,render(a){let{v:t,counts:o,has:n}=a,d=n.pack?`
<div class="yearfacts">
  <div><h4>On the Field \xB7 ${i(a,"year")}</h4><p data-fit="9">${i(a,"fact.sports")}</p></div>
  <div><h4>Best Picture &amp; No. 1 Song</h4><p data-fit="9"><b>${i(a,"fact.movie")}</b> \u2014 ${s(t["fact.movieShort"]||"")}</p><p style="margin-top:3px" data-fit="9"><b>\u201C${i(a,"fact.song")}\u201D</b> \u2014 ${s(t["fact.songShort"]||"")}</p></div>
  <div><h4>What Things Cost</h4><div class="yf-prices">
    <div><b>${i(a,"fact.gas")}</b><small>Gas / gal</small></div>
    <div><b>${i(a,"fact.stamp")}</b><small>Stamp</small></div>
    <div><b>${i(a,"fact.wage")}</b><small>Min. wage</small></div>
  </div></div>
</div>`:"";return`<article class="paper minimal" data-theme="${s(a.theme)}" data-finish="${s(a.finish)}" lang="en">
<div class="top"><span><b>${i(a,"masthead")}</b> \xB7 ${i(a,"occasion")}</span><span>${i(a,"issue")}</span></div>
<div class="date"><span class="yy">${i(a,"year")}</span><span class="md">${s(t.mm)}<i>.</i>${s(t.dd)}</span></div>
<h2 class="name" data-fit="26">${i(a,"headline","span")}</h2>
<div class="facts"><span>${i(a,"dateLine")}</span><span>${i(a,"sign")}</span><span>${i(a,"stDoy")}</span>${n.baby?`<span class="babyline">${i(a,"babyLine")}</span>`:""}</div>
<hr class="rule">
<div class="cols">
  <section><h3>On This Day, ${i(a,"mds")}</h3><ul data-list="ev" data-fit="9">${r(o.ev,e=>`<li data-item="ev.${e}">${i(a,`ev.${e}.y`,"span","y")}${i(a,`ev.${e}.t`)}</li>`)}</ul></section>
  <section><h3>Born on This Day</h3><ul data-list="bi" data-fit="9">${r(o.bi,e=>`<li>${i(a,`bi.${e}.y`,"span","y")}${i(a,`bi.${e}.n`,"span","n")}${i(a,`bi.${e}.d`)}</li>`)}</ul></section>
</div>${d}
<div class="stats">
  <div><b>${i(a,"stDays")}</b><small>${i(a,"stDaysLabel")}</small></div>
  <div><b>${i(a,"stNext")}</b><small>${i(a,"stNextLabel")}</small></div>
  <div><b>${i(a,"stDoy")}</b><small>${i(a,"sign")}</small></div>
</div>
<div class="msg">${a.has.to?`<div class="to">To ${i(a,"to")}</div>`:""}<div class="mm" data-fit="12">${i(a,"message")}</div>${p(a,"sig","\u2014 ")}</div>
<div class="src">${l}</div>
</article>`}};export{c as default};
