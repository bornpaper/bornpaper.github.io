import{a as s,b as a,c as t,d as n,h as p,i as d}from"./c-GWFGIFSE.js";var v={slug:"tabloid",lang:"en",limits:{ev:5,bi:5,yr:4},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:0}
.band{height:14px;background:var(--accent);flex:none}
.in{display:flex;flex-direction:column;flex:1;min-height:0;padding:9px 24px 8px}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;height:23px;flex:none;white-space:nowrap}
.topbar .tag{background:var(--accent);color:var(--accent-ink);font:900 9px/1 'BP Display',serif;letter-spacing:.12em;padding:5px 9px;border-radius:999px}
.topbar .date{font:700 9.5px/1 system-ui,sans-serif;letter-spacing:.06em;color:var(--ink-soft);text-transform:uppercase}
.topbar .vol{font:700 8.5px/1 system-ui,sans-serif;letter-spacing:.12em;color:var(--ink-faint);text-transform:uppercase}
.mast{display:flex;align-items:center;justify-content:space-between;gap:12px;height:50px;flex:none;margin-top:1px;overflow:hidden}
.mast .mh{font:900 44px/1 'BP Display','BP Serif',serif;letter-spacing:-.015em;white-space:nowrap;color:var(--ink)}
.mast .mh em{font-style:normal;color:var(--accent)}
.mast .side{text-align:right;font:700 7.5px/1.35 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-soft);white-space:nowrap}
.kickrow{display:flex;align-items:center;gap:8px;height:18px;flex:none;margin-top:3px;white-space:nowrap;overflow:hidden}
.kick{font:900 9.5px/1 'BP Display',serif;letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.kickrow i{flex:1;height:2px;background:var(--accent);display:block}
.hl{font:900 56px/.98 'BP Display','BP Serif',serif;text-transform:uppercase;letter-spacing:-.022em;line-height:.97;height:118px;flex:none;margin-top:4px;overflow:hidden;display:flex;align-items:center;color:var(--ink)}
.hl span{display:block;width:100%}
.sub{font:400 13px/1.35 'BP Serif',Georgia,serif;height:36px;flex:none;overflow:hidden;color:var(--ink-body);margin-top:3px}
.babyline{flex:none;align-self:flex-start;margin-top:4px;border:1.5px solid var(--accent);color:var(--accent);border-radius:999px;padding:3px 11px;font:700 9.5px/1.15 'BP Display',Georgia,serif;letter-spacing:.04em;white-space:nowrap;overflow:hidden;max-width:100%}
.hero{position:relative;height:290px;flex:none;margin-top:6px;margin-right:5px;border:2px solid var(--ink);border-left:9px solid var(--accent);background:var(--paper-deep);overflow:hidden;box-shadow:5px 5px 0 var(--accent)}
.hero .ph{position:absolute;inset:0;background:var(--paper-deep)}
.hero .ph img{filter:saturate(1.04) contrast(1.03)}
.hero .art{position:absolute;right:10px;bottom:46px;font:900 250px/.78 'BP Display',serif;color:var(--accent);opacity:.14;letter-spacing:-.05em;line-height:1;pointer-events:none;user-select:none}
.hero .pat{position:absolute;inset:0;background:repeating-linear-gradient(135deg,transparent 0 28px,var(--rule-soft) 28px 30px);opacity:.55;pointer-events:none}
.hero.has-photo .art,.hero.has-photo .pat{display:none}
.hero-tag{position:absolute;left:12px;top:10px;background:var(--ink);color:var(--paper);font:900 8.5px/1 'BP Display',serif;letter-spacing:.14em;text-transform:uppercase;padding:5px 9px;border-radius:999px;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hero-stats{position:absolute;right:10px;top:10px;display:flex;gap:5px}
.hero-stats div{background:var(--paper-hi);border:1.5px solid var(--ink);border-radius:11px;padding:4px 8px 3px;text-align:center;min-width:66px;max-width:96px;overflow:hidden}
.hero-stats b{display:block;font:900 15px/1.05 'BP Display',serif;white-space:nowrap;color:var(--ink)}
.hero-stats small{display:block;font:700 6.2px/1.15 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hero-cap{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:6px 12px 5px;background:var(--paper-hi);border-top:2px solid var(--ink);white-space:nowrap;overflow:hidden}
.hero-cap b{font:900 16px/1.1 'BP Display',serif;letter-spacing:.02em;text-transform:uppercase;color:var(--ink);overflow:hidden;text-overflow:ellipsis}
.hero-cap span{font:700 8px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);flex:none}
.hero.has-photo .hero-cap{background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.72) 45%,rgba(0,0,0,.86) 100%);border-top:0;padding:26px 12px 6px}
.hero.has-photo .hero-cap b{color:#fff}
.hero.has-photo .hero-cap span{color:rgba(255,255,255,.9)}
.quick{border-top:2px solid var(--ink);border-bottom:2px solid var(--ink);margin-top:9px;padding:6px 0 6px;height:166px;flex:none;display:flex;flex-direction:column;gap:5px;overflow:hidden}
.q-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font:900 9.5px/1 'BP Display',serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);white-space:nowrap;height:12px;flex:none}
.q-h small{font:700 7px/1 system-ui,sans-serif;letter-spacing:.12em;color:var(--ink-faint)}
.q-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;flex:none}
.q-row.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.pill{display:flex;align-items:baseline;justify-content:space-between;gap:6px;border:1.5px solid var(--ink);border-radius:999px;padding:0 12px;height:38px;min-width:0;overflow:hidden;white-space:nowrap;align-items:center}
.pill small{font:700 7.3px/1.1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis}
.pill b{font:900 19px/1 'BP Display',serif;color:var(--ink);flex:none}
.pill.solid{background:var(--accent);border-color:var(--accent)}
.pill.solid small,.pill.solid b{color:var(--accent-ink)}
.wide{display:flex;align-items:center;justify-content:space-between;gap:8px;border:1.5px solid var(--ink);border-radius:13px;padding:0 11px;height:38px;min-width:0;overflow:hidden;white-space:nowrap}
.wide small{font:700 7.3px/1.1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-soft);flex:none}
.wide b{font:900 12.5px/1.15 'BP Display',serif;color:var(--ink);overflow:hidden;text-overflow:ellipsis;min-width:0;text-align:right}
.sport{display:flex;align-items:center;gap:8px;border:1.5px solid var(--ink);border-radius:13px;padding:0 11px;height:38px;overflow:hidden;white-space:nowrap;flex:none}
.sport small{font:700 7.3px/1.1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);flex:none}
.sport p{font:400 8.6px/1.25 'BP Serif',Georgia,serif;color:var(--ink-body);overflow:hidden;text-overflow:ellipsis;min-width:0;white-space:nowrap;flex:1}
.cols{display:grid;grid-template-columns:1.12fr 1fr 1fr;gap:0;border-top:2px solid var(--ink);margin-top:8px;padding-top:7px;flex:1;min-height:0}
.col{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;padding:0 10px;border-right:1px solid var(--rule-soft)}
.col:first-child{padding-left:0}
.col:last-child{border-right:0;padding-right:0}
.kh{align-self:flex-start;font:900 9.5px/1 'BP Display',serif;letter-spacing:.1em;text-transform:uppercase;background:var(--ink);color:var(--paper);padding:4px 7px;margin-bottom:5px;white-space:nowrap;flex:none}
.col:first-child .kh{background:var(--accent);color:var(--accent-ink)}
.list{list-style:none;flex:1;min-height:0;overflow:hidden;font-size:9.2px;line-height:1.36;color:var(--ink-body)}
.list li{padding:3.5px 0;border-bottom:1px dashed var(--rule-soft)}
.list li:last-child{border-bottom:0}
.list .y{font:900 9.6px/1 'BP Display',serif;margin-right:4px;color:var(--accent)}
.list .n{font-weight:700;color:var(--ink)}
.list .d{display:block;font-size:8px;line-height:1.25;color:var(--ink-soft);font-style:italic}
.note{flex:none;margin-top:7px;background:var(--accent);color:var(--accent-ink);border-radius:14px;padding:6px 14px 5px;min-height:70px;max-height:80px;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
.note .nh{font:900 7.5px/1 'BP Display',serif;letter-spacing:.16em;text-transform:uppercase;opacity:.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.note .mm{font:400 12.5px/1.36 'BP Serif',Georgia,serif;max-height:36px;overflow:hidden;margin-top:2px}
.note .sig{display:block;text-align:right;font:900 9.5px/1.2 'BP Display',serif;margin-top:2px}
.note .sig .rel{font-weight:400;opacity:.9}
.foot{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--rule);margin-top:5px;padding-top:3px;height:14px;flex:none;overflow:hidden;white-space:nowrap}
.foot .src{overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
`,render(e){let{v:o,counts:l,has:r}=e,c=`
  <div class="q-h"><span>Quick Facts</span><small>${s(o.year)} \xB7 verified almanac</small></div>
  <div class="q-row">
    <div class="pill solid"><small>Gas / gal</small><b>${a(e,"fact.gas")}</b></div>
    <div class="pill"><small>1 oz stamp</small><b>${a(e,"fact.stamp")}</b></div>
    <div class="pill"><small>Min. wage / hr</small><b>${a(e,"fact.wage")}</b></div>
  </div>
  <div class="q-row two">
    <div class="wide"><small>Best Picture</small><b data-fit="7">${a(e,"fact.movie")}</b></div>
    <div class="wide"><small>No. 1 Song</small><b data-fit="7">\u201C${a(e,"fact.song")}\u201D</b></div>
  </div>
  <div class="sport"><small>On the Field</small><p data-fit="6.5">${a(e,"fact.sports")}</p></div>`,f=`
  <div class="q-h"><span>Quick Facts</span><small>${a(e,"mds")} \xB7 ${s(o.year)}</small></div>
  <div class="q-row">
    <div class="pill solid"><small>${a(e,"stDaysLabel")}</small><b>${a(e,"stDays")}</b></div>
    <div class="pill"><small>${a(e,"stNextLabel")}</small><b>${a(e,"stNext")}</b></div>
    <div class="pill"><small>${a(e,"stAgeLabel")}</small><b>${a(e,"stAge")}</b></div>
  </div>
  <div class="q-row two">
    <div class="wide"><small>Star Sign</small><b data-fit="7">${a(e,"sign")}</b></div>
    <div class="wide"><small>Weather</small><b data-fit="7">${a(e,"wx")}</b></div>
  </div>
  <div class="sport"><small>Born</small><p data-fit="6.5">${a(e,"dateLine")} \xB7 ${a(e,"time")} \xB7 ${a(e,"place")}</p></div>`;return`<article class="paper tabloid" data-theme="${s(e.theme)}" data-finish="${s(e.finish)}" lang="en">
<div class="band"></div>
<div class="in">
  <div class="topbar"><span class="tag">${a(e,"tag")}</span><span class="date">${a(e,"dateLine")}</span><span class="vol">Vol. I \xB7 No. 1</span></div>
  <header class="mast">
    <div class="mh">THE BORNPAPER <em>TABLOID</em></div>
    <div class="side">The Day You<br>Were Born</div>
  </header>
  <div class="kickrow"><span class="kick">${a(e,"kicker")}</span><i></i></div>
  <h2 class="hl" data-fit="26">${a(e,"headline","span")}</h2>
  <p class="sub" data-fit="9">${a(e,"subhead")}</p>
  ${r.baby?`<div class="babyline" data-fit="8">${a(e,"babyLine")}</div>`:""}
  <div class="hero${e.photo?" has-photo":""}">
    ${n(e,"","Click to add a photo")}
    ${e.photo?"":`<div class="pat" aria-hidden="true"></div><div class="art" aria-hidden="true">${s(r.name?o.name.trim().charAt(0).toUpperCase():"")}</div>`}
    <span class="hero-tag">${a(e,"eyebrow")}</span>
    <div class="hero-stats">
      <div><b>${a(e,"stDays")}</b><small>${a(e,"stDaysLabel")}</small></div>
      <div><b>${a(e,"stNext")}</b><small>${a(e,"stNextLabel")}</small></div>
      <div><b>${a(e,"stAge")}</b><small>${a(e,"stAgeLabel")}</small></div>
    </div>
    <div class="hero-cap"><b>${a(e,"name")}</b><span>${a(e,"place")} \xB7 ${a(e,"weekday")}</span></div>
  </div>
  <section class="quick">${r.pack?c:f}</section>
  <div class="cols">
    <section class="col"><div class="kh">On This Day</div><ul class="list" data-list="ev" data-fit="6.5">${t(l.ev,i=>`<li data-item="ev.${i}">${a(e,`ev.${i}.y`,"span","y")}${a(e,`ev.${i}.t`)}</li>`)}</ul></section>
    <section class="col"><div class="kh">Born on This Day</div><ul class="list" data-list="bi" data-fit="6.5">${t(l.bi,i=>`<li>${a(e,`bi.${i}.y`,"span","y")}${a(e,`bi.${i}.n`,"span","n")}<span class="d">${a(e,`bi.${i}.d`)}</span></li>`)}</ul></section>
    <section class="col"><div class="kh">The Year in Brief</div><ul class="list" data-list="yr" data-fit="6.5">${t(l.yr,i=>`<li data-item="yr.${i}">${a(e,`yr.${i}.d`,"span","y")}${a(e,`yr.${i}.t`)}</li>`)}</ul></section>
  </div>
  <div class="note">
    <div class="nh">A Note for ${a(e,"to")}</div>
    <div class="mm" data-fit="8.5">${a(e,"message")}</div>
    ${d(e,"sig","\u2014 ")}
  </div>
  <div class="foot"><span class="src">${p}</span></div>
</div>
</article>`}};export{v as default};
