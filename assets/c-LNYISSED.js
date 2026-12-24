import{a as t,b as e,c as s,d as r,i as l}from"./c-GWFGIFSE.js";var c={slug:"magazine",lang:"en",limits:{ev:3,bi:3,yr:0},fields:["occasion","name","date","time","place","headline","photo","to","from","relation","message"],css:`
.paper{--mg-ink:var(--ink);--mg-soft:var(--ink-soft);--mg-rule:var(--rule);--mg-cl:var(--ink-faint);background:var(--paper-bg);color:var(--mg-ink);padding:0}
.paper.has-photo{--mg-ink:#ffffff;--mg-soft:rgba(255,255,255,.92);--mg-rule:rgba(255,255,255,.72);--mg-cl:rgba(255,255,255,.72)}
.cover{position:absolute;inset:0;z-index:0;background:radial-gradient(ellipse at 28% 22%,var(--paper-hi) 0%,var(--paper) 46%,var(--paper-deep) 100%)}
.cover .ph{position:absolute;inset:0;background:transparent}
.cover .ph img{filter:saturate(.92) contrast(1.03)}
.cover .art{position:absolute;right:-34px;top:230px;font:900 390px/1 'BP Display',serif;color:var(--accent);opacity:.13;letter-spacing:-.04em;pointer-events:none}
.cover .art::after{content:attr(data-y)}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.58) 0,rgba(0,0,0,.08) 28%,rgba(0,0,0,0) 46%,rgba(0,0,0,.72) 76%,rgba(0,0,0,.9) 100%);pointer-events:none}
.top{position:absolute;left:40px;right:40px;top:26px;z-index:2}
.mast{font:900 190px/.86 'BP Display',serif;letter-spacing:-.02em;text-align:center;color:var(--mg-ink);text-shadow:0 2px 22px rgba(0,0,0,.22)}
.bar{display:flex;justify-content:space-between;align-items:center;gap:10px;font:700 11.5px/1 'BP Display',Georgia,serif;letter-spacing:.2em;text-transform:uppercase;border-top:1px solid var(--mg-rule);border-bottom:1px solid var(--mg-rule);padding:8px 2px;margin-top:8px;color:var(--mg-ink);white-space:nowrap}
.bar .tag{background:var(--accent);color:var(--accent-ink);padding:5px 9px;letter-spacing:.18em;font-weight:900}
.lines{position:absolute;left:40px;top:300px;width:252px;display:flex;flex-direction:column;gap:15px;z-index:2}
.cl{border-left:3px solid var(--accent);padding-left:12px;color:var(--mg-ink);text-shadow:0 1px 8px rgba(0,0,0,.28)}
.lines .cl .k{font:700 10px/1 system-ui,sans-serif;letter-spacing:.2em;color:var(--accent);display:block;margin-bottom:6px;text-transform:uppercase;text-shadow:none}
.paper.has-photo .lines .cl .k{color:#ffd9c9}
.cl .y{font:900 28px/1 'BP Display',serif;display:block}
.cl .t{font-size:13px;line-height:1.48;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px}
.side{position:absolute;right:40px;top:300px;width:208px;text-align:right;display:flex;flex-direction:column;gap:12px;color:var(--mg-ink);z-index:2;max-height:470px;overflow:hidden}
.side .big{font:900 42px/1 'BP Display',serif;display:block;text-shadow:0 1px 8px rgba(0,0,0,.25)}
.side small{font:700 10px/1.3 system-ui,sans-serif;letter-spacing:.14em;display:block;opacity:.88;margin-top:3px;text-transform:uppercase}
.side .bi{font-size:12.5px;line-height:1.45}
.side .bi b{font-weight:900}
.side .bi .by{font-weight:900;color:var(--mg-ink);margin-right:4px}
.mfact{border-top:1px solid var(--mg-rule);padding-top:7px;text-align:right}
.mfact h4{font:900 10px/1 'BP Display',serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mg-ink);margin-bottom:4px;opacity:.95}
.paper.has-photo .mfact h4{color:#ffd9c9}
.mfact p{font-size:10.5px;line-height:1.36;color:var(--mg-soft)}
.mfact p b{color:var(--mg-ink);font-weight:700}
.mfact .prices{display:flex;justify-content:flex-end;gap:6px;margin-top:5px}
.mfact .prices span{border:1px solid var(--mg-rule);padding:3px 6px;font-size:9px;line-height:1.25;text-align:center;white-space:nowrap}
.mfact .prices b{display:block;font:900 13px/1.1 'BP Display',serif}
.bottom{position:absolute;left:40px;right:40px;bottom:34px;z-index:2;color:var(--mg-ink)}
.kick{display:inline-block;background:var(--accent);color:var(--accent-ink);font-weight:900;font-size:12.5px;letter-spacing:.24em;padding:6px 11px;margin-bottom:10px;text-transform:uppercase}
.hl{font-weight:900;font-size:66px;line-height:1.06;height:146px;overflow:hidden;display:flex;align-items:flex-end;letter-spacing:.005em}
.hl span{display:block;width:100%}
.sub{font-size:16px;line-height:1.45;margin-top:8px;height:46px;overflow:hidden;opacity:.95}
.babyline{font:700 13px/1.3 'BP Display',Georgia,serif;letter-spacing:.06em;margin-top:4px;color:var(--mg-ink)}
.meta{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-top:14px;border-top:1px solid var(--mg-rule);padding-top:11px}
.msg{flex:1;min-width:0;font-size:14.5px;line-height:1.55;height:74px;overflow:hidden}
.msg .to{font-weight:700;margin-right:5px}
.msg .sig{display:block;font:700 12.5px/1.2 'BP Display',serif;margin-top:4px;opacity:.9}
.code{width:146px;flex:none;text-align:center;background:#ffffff;color:#111111;padding:6px 6px 4px}
.code i{display:block;height:42px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 12px)}
.code span{display:block;font:700 8px/1.4 system-ui,sans-serif;letter-spacing:.11em;color:#111}
.srcbar{position:absolute;left:40px;right:40px;bottom:11px;text-align:center;color:var(--mg-cl);z-index:2;font-size:8px}
`,render(a){let{v:p,counts:o,has:n}=a,d=n.pack?`
    <div class="mfact">
      <h4>On the Field</h4>
      <p data-fit="8.5">${e(a,"fact.sports")}</p>
      <p style="margin-top:4px"><b>${e(a,"fact.movie")}</b> \xB7 \u201C${e(a,"fact.song")}\u201D</p>
      <div class="prices">
        <span><b>${e(a,"fact.gas")}</b>gas / gal</span>
        <span><b>${e(a,"fact.stamp")}</b>stamp</span>
        <span><b>${e(a,"fact.wage")}</b>min. wage</span>
      </div>
    </div>`:"";return`<article class="paper magazine${a.photo?" has-photo":""}" data-theme="${t(a.theme)}" data-finish="${t(a.finish)}" lang="en">
<div class="cover">${r(a,"","Click to add a photo")}${a.photo?"":`<div class="art" data-y="${p.dd}">${p.mm}</div>`}${a.photo?'<div class="shade"></div>':""}</div>
<div class="top">
  <div class="mast">${e(a,"masthead")}</div>
  <div class="bar"><span>${e(a,"year")} \xB7 ${e(a,"md")}</span><span class="tag">${e(a,"tag")}</span><span>${e(a,"weekday")}</span></div>
</div>
<div class="lines" data-list="ev">
  ${s(o.ev,i=>`<div class="cl" data-item="ev.${i}"><span class="k">On This Day</span>${e(a,`ev.${i}.y`,"span","y")}${e(a,`ev.${i}.t`,"span","t")}</div>`)}
</div>
<div class="side">
  <div>${e(a,"stDays","span","big")}<small>${e(a,"stDaysLabel")}</small></div>
  <div>${e(a,"stNext","span","big")}<small>${e(a,"stNextLabel")}</small></div>
  <div><span class="big">${e(a,"sign")}</span><small>${e(a,"weekday")} \xB7 ${e(a,"issue")}</small></div>
  <div class="bi" data-list="bi" data-fit="9"><small style="margin-bottom:4px">Born on This Day</small>${s(o.bi,i=>`<div><b>${e(a,`bi.${i}.y`,"span","by")}${e(a,`bi.${i}.n`)}</b></div>`)}</div>
  ${d}
</div>
<div class="bottom">
  ${e(a,"kicker","span","kick")}
  <h2 class="hl" data-fit="32">${e(a,"headline","span")}</h2>
  <p class="sub" data-fit="10">${e(a,"subhead")}</p>${n.baby?`<p class="babyline" data-fit="9">${e(a,"babyLine")}</p>`:""}
  <div class="meta"><div class="msg" data-fit="10">${a.has.to?`<b class="to">${e(a,"to")}:</b>`:""}${e(a,"message")}${l(a)}</div>
  <div class="code"><i></i><span>BORNPAPER \xB7 KEEPSAKE ISSUE \xB7 PRICELESS</span></div></div>
</div>
<div class="srcbar src">Historical notes: Wikipedia \u201COn this day\u201D (CC BY-SA 4.0) \xB7 BornPaper keepsake \u2014 not a real magazine</div>
</article>`}};export{c as default};
