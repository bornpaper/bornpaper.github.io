import{a as t,b as i,c as s,d as n,h as p,i as d}from"./c-GWFGIFSE.js";var h={slug:"noir",lang:"en",limits:{ev:6,bi:6,yr:4},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{background:var(--paper-bg);color:var(--ink);padding:20px 30px 10px;font-size:11px}
.topline{display:flex;justify-content:space-between;align-items:center;gap:10px;height:17px;border-bottom:1px solid var(--rule);padding-bottom:4px;font:700 8px/1 'BP Display',serif;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-soft);white-space:nowrap;overflow:hidden}
.topline .mid{color:var(--ink)}
.mast{text-align:center;padding:9px 0 7px}
.mh{font:400 50px/1 'BP Serif',Georgia,serif;letter-spacing:.07em;text-transform:uppercase;color:var(--ink);white-space:nowrap}
.mh b{font-weight:700}
.mh-sub{font:italic 400 10.5px/1.3 'BP Serif',Georgia,serif;letter-spacing:.12em;color:var(--ink-soft);margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rules{height:5px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);margin-bottom:0}
.hl{font:400 47px/1.05 'BP Display','BP Serif',serif;text-align:center;height:102px;margin-top:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;letter-spacing:-.01em;color:var(--ink)}
.hl span{display:block;width:100%}
.hl [data-f]::first-letter{font-weight:900}
.sub{font:italic 400 14px/1.3 'BP Serif',Georgia,serif;text-align:center;height:20px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--ink-soft)}
.pzone{display:grid;grid-template-columns:118px minmax(0,1fr) 118px;gap:14px;height:318px;margin-top:8px;padding:10px 0 8px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);overflow:hidden}
.flank{display:flex;flex-direction:column;justify-content:space-between;min-width:0;overflow:hidden;padding:2px 0}
.flank:first-child{text-align:right;padding-right:12px;border-right:1px solid var(--rule-soft)}
.flank:last-child{text-align:left;padding-left:12px;border-left:1px solid var(--rule-soft)}
.fs{min-width:0;overflow:hidden}
.fs small{display:block;font:700 6.8px/1.25 system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fs b{display:block;font:900 29px/1 'BP Display',serif;letter-spacing:-.01em;color:var(--ink);white-space:nowrap}
.fs.txt b{font:700 12.5px/1.25 'BP Serif',Georgia,serif;letter-spacing:0;white-space:normal}
.center{display:flex;flex-direction:column;align-items:center;min-width:0;overflow:hidden}
.frame{position:relative;width:100%;flex:1;min-height:0;padding:6px;border:1px solid var(--rule);background:var(--paper-hi);outline:1px solid var(--rule-soft);outline-offset:-4px}
.frame .ph{width:100%;height:100%;border:1px solid var(--rule-soft)}
.frame .ph img{filter:grayscale(.92) contrast(1.07) brightness(1.01)}
.mono{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 176px/1 'BP Serif',Georgia,serif;color:var(--ink);opacity:.075;letter-spacing:-.02em;pointer-events:none;user-select:none;padding-bottom:8px}
.seal{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:92px;height:92px;border-radius:50%;border:1px solid var(--rule);background:var(--paper-hi);display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--ink);box-shadow:0 0 0 5px var(--paper-hi),0 0 0 6px var(--rule-soft)}
.seal b{font:400 24px/1 'BP Serif',serif;letter-spacing:.03em}
.seal span{font:700 8px/1 system-ui,sans-serif;letter-spacing:.28em;margin-top:5px}
.cap{font:italic 400 9.5px/1.4 'BP Serif',Georgia,serif;color:var(--ink-soft);padding-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;text-align:center}
.cap b{font:700 9.5px/1.2 'BP Display',serif;font-style:normal;letter-spacing:.1em;text-transform:uppercase;color:var(--ink)}
.cap i{font-style:normal;color:var(--ink-faint);margin:0 3px}
.babyline{font:700 9px/1.3 'BP Display',Georgia,serif;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding-top:1px}
.cols{display:grid;grid-template-columns:1.28fr 1fr 1fr;gap:0;border-bottom:1px solid var(--rule);flex:1;min-height:0;margin-top:0;padding:8px 0}
.col{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;padding:0 12px;border-right:1px solid var(--rule-soft)}
.col:first-child{padding-left:0}
.col:last-child{border-right:0;padding-right:0}
.kh{font:700 8.5px/1.2 'BP Display',serif;letter-spacing:.22em;text-transform:uppercase;color:var(--ink);padding-bottom:4px;border-bottom:1px solid var(--rule);margin-bottom:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.body{column-count:2;column-gap:14px;column-rule:1px solid var(--rule-soft);font-size:16px;line-height:1.54;text-align:justify;hyphens:auto;flex:1;min-height:0;overflow:hidden;color:var(--ink-body)}
.body [data-f]::first-letter{float:left;font:900 48px/.82 'BP Display',serif;padding:4px 6px 0 0;color:var(--ink)}
.nfoot{flex:none;border-top:1px solid var(--rule-soft);margin-top:5px;padding-top:4px;font-size:8.2px;line-height:1.3;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nfoot b{font:700 6.6px/1 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--ink);margin-right:5px}
.list{list-style:none;flex:1;min-height:0;overflow:hidden;font-size:9.3px;line-height:1.38;color:var(--ink-body);display:flex;flex-direction:column;justify-content:space-between}
.list li{padding:3px 0;border-bottom:1px solid var(--rule-soft)}
.list li:last-child{border-bottom:0}
.list .y{font:900 9.5px/1 'BP Display',serif;margin-right:4px;color:var(--ink)}
.list .n{font-weight:700;color:var(--ink)}
.list .d{display:block;font-style:italic;font-size:8px;line-height:1.25;color:var(--ink-soft)}
.band{display:grid;grid-template-columns:1fr 1fr 1.2fr .92fr;gap:0;height:84px;flex:none;overflow:hidden;padding:7px 0 6px;border-bottom:1px solid var(--rule)}
.band .bcell{padding:0 10px;border-right:1px solid var(--rule-soft);min-width:0;overflow:hidden;display:flex;flex-direction:column}
.band .bcell:first-child{padding-left:0}
.band .bcell:last-child{border-right:0;padding-right:0}
.bcell small{display:block;font:700 6.8px/1.25 system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:3px;white-space:nowrap;flex:none}
.bcell b{display:block;font:700 11px/1.25 'BP Serif',Georgia,serif;color:var(--ink);overflow:hidden;flex:none}
.bcell .subb{font:italic 400 8.2px/1.28 'BP Serif',Georgia,serif;color:var(--ink-soft);overflow:hidden;margin-top:1px;flex:1;min-height:0}
.bcell p{font-size:8.3px;line-height:1.32;color:var(--ink-body);overflow:hidden;flex:1;min-height:0}
.prices{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;flex:1;align-content:center}
.prices div{text-align:center;border:1px solid var(--rule-soft);padding:3px 1px;min-width:0;overflow:hidden}
.prices b{display:block;font:900 13px/1.05 'BP Display',serif;color:var(--ink);white-space:nowrap}
.prices i{display:block;font:700 5.8px/1.2 system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;font-style:normal;color:var(--ink-faint);white-space:nowrap}
.ygrid{grid-column:1 / -1;display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;overflow:hidden}
.ygrid div{display:flex;gap:5px;font-size:8.6px;line-height:1.33;color:var(--ink-body);min-width:0;overflow:hidden}
.ygrid span{flex:none;font:900 8.8px/1.3 'BP Display',serif;color:var(--ink)}
.ygrid p{flex:1;min-width:0;overflow:hidden}
.note{flex:none;padding:7px 44px 4px;text-align:center;overflow:hidden}
.note .orn{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:3px}
.note .orn i{display:block;width:44px;height:1px;background:var(--rule-soft)}
.note .orn b{display:block;width:6px;height:6px;border:1px solid var(--rule);transform:rotate(45deg);background:var(--paper-hi)}
.note .to{display:block;font:700 8px/1.2 'BP Display',serif;letter-spacing:.24em;text-transform:uppercase;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.note .mm{font:italic 400 14px/1.4 'BP Serif',Georgia,serif;color:var(--ink-body);max-height:40px;overflow:hidden;margin-top:2px}
.note .sig{display:block;font:400 10px/1.2 'BP Serif',Georgia,serif;letter-spacing:.1em;color:var(--ink-soft);margin-top:2px}
.note .sig .rel{font-style:italic}
.foot{display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--rule);padding-top:3px;height:14px;overflow:hidden;white-space:nowrap}
.foot .src{overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.foot .src:last-child{flex:none;max-width:36%}
`,render(e){let{v:o,counts:l,has:r}=e,f=`
  <div class="bcell"><small>Best Picture</small><b data-fit="7">${i(e,"fact.movie")}</b><span class="subb" data-fit="6.5">${t(o["fact.movieShort"]||"")}</span></div>
  <div class="bcell"><small>No. 1 Song</small><b data-fit="7">\u201C${i(e,"fact.song")}\u201D</b><span class="subb" data-fit="6.5">${t(o["fact.songShort"]||"")}</span></div>
  <div class="bcell"><small>On the Field</small><p data-fit="6.4">${i(e,"fact.sports")}</p></div>
  <div class="bcell"><small>What Things Cost</small>
    <div class="prices">
      <div><b>${i(e,"fact.gas")}</b><i>Gas / gal</i></div>
      <div><b>${i(e,"fact.stamp")}</b><i>1 oz stamp</i></div>
      <div><b>${i(e,"fact.wage")}</b><i>Min. wage</i></div>
    </div>
  </div>`,c=`<div class="ygrid">${s(l.yr,a=>`<div>${i(e,`yr.${a}.d`,"span")}<p>${i(e,`yr.${a}.t`)}</p></div>`)}</div>`;return`<article class="paper noir" data-theme="${t(e.theme)}" data-finish="${t(e.finish)}" lang="en">
<div class="topline"><span>Vol. I \xB7 No. 1</span><span class="mid">${i(e,"issue")} \xB7 ${i(e,"dateLine")}</span><span>Price: Priceless</span></div>
<header class="mast">
  <div class="mh">The <b>Silver</b> Noir</div>
  <div class="mh-sub">A keepsake edition in black, white &amp; silver \xB7 BornPaper \xB7 ${i(e,"year")}</div>
</header>
<div class="rules"></div>
<h2 class="hl" data-fit="24">${i(e,"headline","span")}</h2>
<p class="sub" data-fit="8.5">${i(e,"subhead")}</p>
<section class="pzone">
  <div class="flank">
    <div class="fs"><small>${i(e,"stDaysLabel")}</small><b>${i(e,"stDays")}</b></div>
    <div class="fs"><small>${i(e,"stNextLabel")}</small><b>${i(e,"stNext")}</b></div>
    <div class="fs"><small>${i(e,"stAgeLabel")}</small><b>${i(e,"stAge")}</b></div>
  </div>
  <div class="center">
    <div class="frame">${n(e,"","Click to add a photo")}${e.photo?"":`<div class="mono" aria-hidden="true">${t(r.name?o.name.trim().charAt(0).toUpperCase():"")}</div><div class="seal"><b>${t(o.mm)}\xB7${t(o.dd)}</b><span>${t(o.year)}</span></div>`}</div>
    <div class="cap"><b>${i(e,"name")}</b><i>\xB7</i>${i(e,"place")}<i>\xB7</i>${i(e,"weekday")}</div>
    ${r.baby?`<div class="babyline">${i(e,"babyLine")}</div>`:""}
  </div>
  <div class="flank">
    <div class="fs txt"><small>Day of the Year</small><b data-fit="7.5">${i(e,"stDoy")}</b></div>
    <div class="fs txt"><small>Star Sign</small><b data-fit="7.5">${i(e,"sign")}</b></div>
    <div class="fs txt"><small>Born at</small><b data-fit="7.5">${i(e,"time")}</b></div>
  </div>
</section>
<section class="cols">
  <div class="col"><div class="kh">The Story of the Day</div><div class="body" data-fit="7.5">${i(e,"lead")}</div><div class="nfoot"><b>Weather</b>${i(e,"wx")} \xB7 ${i(e,"wxNote")}</div></div>
  <div class="col"><div class="kh">On This Day \xB7 ${i(e,"mds")}</div><ul class="list" data-list="ev" data-fit="6.5">${s(l.ev,a=>`<li data-item="ev.${a}">${i(e,`ev.${a}.y`,"span","y")}${i(e,`ev.${a}.t`)}</li>`)}</ul></div>
  <div class="col"><div class="kh">Born on This Day</div><ul class="list" data-list="bi" data-fit="6.5">${s(l.bi,a=>`<li>${i(e,`bi.${a}.y`,"span","y")}${i(e,`bi.${a}.n`,"span","n")}<span class="d">${i(e,`bi.${a}.d`)}</span></li>`)}</ul></div>
</section>
<section class="band">${r.pack?f:c}</section>
<section class="note">
  <div class="orn"><i></i><b></b><i></i></div>
  <span class="to">A Note for ${i(e,"to")}</span>
  <div class="mm" data-fit="9">${i(e,"message")}</div>
  ${d(e,"sig","\u2014 ")}
</section>
<div class="foot"><span class="src">${p}</span><span class="src">${i(e,"hol")}</span></div>
</article>`}};export{h as default};
