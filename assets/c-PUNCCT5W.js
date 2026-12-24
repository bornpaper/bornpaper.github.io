import{a,b as i,c as r,d as s,j as p}from"./c-GWFGIFSE.js";var f={slug:"card",lang:"en",gift:!0,limits:{ev:3,bi:0,yr:0},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:34px}
.frame{position:absolute;inset:28px;border:1.5px solid var(--accent);outline:1px solid var(--accent);outline-offset:-9px;pointer-events:none;z-index:1}
.frame i{position:absolute;width:28px;height:28px;border:3px solid var(--accent);background:var(--paper)}
.frame i:nth-child(1){left:-8px;top:-8px;border-right:0;border-bottom:0}
.frame i:nth-child(2){right:-8px;top:-8px;border-left:0;border-bottom:0}
.frame i:nth-child(3){left:-8px;bottom:-8px;border-right:0;border-top:0}
.frame i:nth-child(4){right:-8px;bottom:-8px;border-left:0;border-top:0}
.in{position:absolute;inset:54px 62px 42px;display:flex;flex-direction:column;align-items:center;text-align:center;z-index:2}
.eyebrow{font:700 11px/1 system-ui,sans-serif;letter-spacing:.34em;color:var(--accent);text-transform:uppercase}
.to{margin-top:20px;font-weight:900;font-size:29px;line-height:1.28;height:40px;overflow:hidden;white-space:nowrap;max-width:100%;color:var(--ink)}
.hero{margin-top:18px;width:258px;height:258px;border-radius:50%;overflow:hidden;border:6px solid var(--paper-hi);box-shadow:0 0 0 1px var(--rule-soft);flex:none;background:var(--paper-deep)}
.hero .ph{width:100%;height:100%}
.datebadge{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:var(--accent);color:var(--accent-ink)}
.datebadge b{font:400 86px/.9 'BP Display',serif;letter-spacing:-.03em}
.datebadge span{font:700 13px/1.2 system-ui,sans-serif;letter-spacing:.3em;margin-top:8px}
.hl{margin-top:20px;font-weight:900;font-size:44px;line-height:1.16;height:102px;width:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;color:var(--ink)}
.hl span{display:block;width:100%}
.date{font-size:14px;color:var(--ink-soft);letter-spacing:.06em;margin-top:6px;white-space:nowrap;overflow:hidden;max-width:100%}
.babyline{font:700 13px/1.3 'BP Display',Georgia,serif;color:var(--accent);letter-spacing:.06em;margin-top:4px;white-space:nowrap;overflow:hidden;max-width:100%}
.msg{margin-top:16px;width:100%;height:132px;padding:14px 24px;border-top:1px solid var(--rule-soft);border-bottom:1px solid var(--rule-soft);font-size:20px;line-height:1.65;overflow:hidden;display:flex;align-items:center;justify-content:center;color:var(--ink-body)}
.msg span{display:block;width:100%}
.dedi{margin-top:12px;font-size:14px;letter-spacing:.04em;white-space:nowrap;overflow:hidden;max-width:100%;color:var(--ink-soft)}
.dedi b{font-weight:700;color:var(--accent)}
.mini{margin-top:14px;width:100%;text-align:left;background:var(--panel);padding:11px 15px;border:1px solid var(--rule-soft);flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.mini h3{font:700 11px/1 system-ui,sans-serif;letter-spacing:.28em;color:var(--accent);margin-bottom:7px;text-transform:uppercase}
.mini ul{list-style:none;font-size:12.5px;line-height:1.5;overflow:hidden;flex:1;color:var(--ink-body)}
.mini li{padding:2px 0}
.mini .y{font-weight:700;margin-right:6px;color:var(--ink)}
.mini .onfield{border-top:1px dashed var(--rule-soft);margin-top:5px;padding-top:6px;font-size:11.5px;line-height:1.42;color:var(--ink-body);overflow:hidden}
.mini .onfield b{font:700 10px/1 system-ui,sans-serif;letter-spacing:.22em;color:var(--accent);text-transform:uppercase;margin-right:6px}
.mini .reel{font-size:10.5px;line-height:1.4;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px}
.mini .nums{display:flex;gap:16px;font-size:12px;margin-top:6px;border-top:1px dashed var(--rule-soft);padding-top:6px;white-space:nowrap;color:var(--ink-soft)}
.mini .nums span{display:inline-flex;align-items:baseline;gap:4px}
.mini .nums b{font:900 15px/1 'BP Display',serif;color:var(--accent);margin:0 2px}
.mini .nums .px b{margin:0 1px}
.sign{margin-top:14px;width:100%;display:flex;justify-content:flex-end;align-items:flex-end;gap:14px}
.sign .who{text-align:center;min-width:220px}
.sign .who b{display:block;font-weight:700;font-size:21px;line-height:1.3;border-bottom:1px solid var(--rule);padding:0 12px 4px;white-space:nowrap;color:var(--ink)}
.sign .who b .rel{font-weight:400;font-size:15px;color:var(--ink-soft)}
.sign .who small{display:block;font:600 10px/1.4 system-ui,sans-serif;color:var(--ink-faint);margin-top:4px;letter-spacing:.2em;text-transform:uppercase}
.src{position:absolute;left:0;right:0;bottom:10px;text-align:center;color:var(--ink-faint);z-index:2}
`,render(e){let{v:t,counts:l,has:n}=e,d=n.pack?`
    <div class="onfield" data-fit="9"><b>On the Field</b>${i(e,"fact.sports")}</div>
    <div class="reel" data-fit="8">${i(e,"fact.movie")} \xB7 \u201C${i(e,"fact.song")}\u201D \xB7 Gas ${i(e,"fact.gas")} \xB7 Stamp ${i(e,"fact.stamp")} \xB7 Min. wage ${i(e,"fact.wage")}</div>`:"";return`<article class="paper card" data-theme="${a(e.theme)}" data-finish="${a(e.finish)}" lang="en">
<div class="frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
<div class="in">
  <div class="eyebrow">${i(e,"eyebrow")}</div>
  <div class="to" data-fit="17">${i(e,"to")}</div>
  <div class="hero">${e.photo?s(e):`<div class="datebadge"><b>${a(t.mm)}.${a(t.dd)}</b><span>${a(t.year)}</span></div>`}</div>
  <h2 class="hl" data-fit="24">${i(e,"headline","span")}</h2>
  <div class="date">${i(e,"dateLine")} \xB7 ${i(e,"issue")}</div>${n.baby?`<div class="babyline">${i(e,"babyLine")}</div>`:""}
  <div class="msg" data-fit="12">${i(e,"message","span")}</div>
  ${p(e)}
  <div class="mini"><h3>On This Day, ${i(e,"mds")}</h3>
    <ul data-list="ev" data-fit="9.5">${r(l.ev,o=>`<li data-item="ev.${o}">${i(e,`ev.${o}.y`,"span","y")}${i(e,`ev.${o}.t`)}</li>`)}</ul>${d}
    <div class="nums"><span>${i(e,"stDaysLabel")}<b>${i(e,"stDays")}</b></span><span>${i(e,"stNextLabel")}<b>${i(e,"stNext")}</b></span><span>${i(e,"sign")}</span></div>
  </div>
  <div class="sign"><div class="who"><b>${i(e,"from")}${n.relation?` <span class="rel">(${i(e,"relation")})</span>`:""}</b><small>With love \xB7 signature</small></div></div>
</div>
<div class="src src">Historical notes: Wikipedia \u201COn this day\u201D (CC BY-SA 4.0) \xB7 BornPaper keepsake \u2014 not a real newspaper</div>
</article>`}};export{f as default};
