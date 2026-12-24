var r=e=>String(e??"").replace(/[&<>"]/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[a]),n=(e,a,t="span",i="")=>`<${t}${i?` class="${i}"`:""} data-f="${a}">${r(e.v[a])}</${t}>`,d=(e,a)=>Array.from({length:e},(t,i)=>a(i)).join("");function f(e,a="",t="Click to add a photo",i=!1){if(e.photo)return`<figure class="ph ${a}" data-photo><img src="${e.photo}" alt="" decoding="async" style="object-position:50% ${e.photoY??35}%"></figure>`;let p=e.has?.name?(e.v?.name||"").trim().charAt(0).toUpperCase():"",o=i?`<div class="ph-art" aria-hidden="true">${p?`<span class="ph-mono">${r(p)}</span>`:""}<span class="ph-datestamp"><b>${r(e.v?.mm||"")}\xB7${r(e.v?.dd||"")}</b><i>${r(e.v?.year||"")}</i></span></div>`:"";return`<figure class="ph ${a}" data-photo><div class="ph-empty">${o}<span class="ph-hint">${t}</span></div></figure>`}var s=`
.paper{
  --paper:#f6f0e4;--paper-hi:#fbf7ee;--paper-deep:#e9dfca;
  --paper-bg:radial-gradient(ellipse at 50% 42%,#f9f4ea 0%,#f6f0e4 52%,#eee5d2 100%);
  --vignette:inset 0 0 70px rgba(120,88,44,.14);
  --ink:#231d16;--ink-soft:#4d4234;--ink-faint:#7a6a55;--ink-body:#372e24;
  --accent:#8e2f25;--accent-deep:#74251d;--accent-ink:#ffffff;
  --gold:#9c7738;--gold-bright:#e4c07d;
  --rule:#231d16;--rule-soft:rgba(35,29,22,.22);
  --panel:rgba(255,252,244,.55);--panel-2:rgba(233,223,202,.65);
  --grain:.55;--wm-op:1;
}
.paper[data-theme="aged"]{
  --paper:#ebd9b2;--paper-hi:#f4e6c6;--paper-deep:#d8c08e;
  --paper-bg:radial-gradient(ellipse at 50% 38%,#f3e5c4 0%,#ead7ae 55%,#d9c18d 100%);
  --vignette:inset 0 0 105px rgba(96,66,24,.30),inset 0 0 18px rgba(70,45,14,.22);
  --ink:#2b2115;--ink-soft:#4a3a26;--ink-faint:#7b6648;--ink-body:#382b1c;
  --accent:#7a2f1c;--accent-deep:#5f2214;--accent-ink:#ffffff;
  --gold:#7d5f29;--gold-bright:#dfb96c;
  --rule:#2b2115;--rule-soft:rgba(43,33,21,.26);
  --panel:rgba(255,248,226,.34);--panel-2:rgba(216,192,142,.55);
  --grain:.85;
}
.paper[data-theme="modern"]{
  --paper:#fcfcfb;--paper-hi:#ffffff;--paper-deep:#eef0f2;
  --paper-bg:linear-gradient(180deg,#ffffff 0%,#fbfbfa 60%,#f2f3f5 100%);
  --vignette:inset 0 0 0 rgba(0,0,0,0);
  --ink:#15171a;--ink-soft:#3c434c;--ink-faint:#6a737d;--ink-body:#262c33;
  --accent:#1d4f91;--accent-deep:#163d71;--accent-ink:#ffffff;
  --gold:#4c5a68;--gold-bright:#9fb0c0;
  --rule:#15171a;--rule-soft:rgba(21,23,26,.18);
  --panel:rgba(240,244,248,.65);--panel-2:rgba(238,240,242,.9);
  --grain:.14;
}
.paper[data-theme="midnight"]{
  --paper:#141a22;--paper-hi:#1d2530;--paper-deep:#0b1016;
  --paper-bg:radial-gradient(ellipse at 50% 40%,#1f2733 0%,#141a22 55%,#0b0f15 100%);
  --vignette:inset 0 0 110px rgba(0,0,0,.55),inset 0 0 24px rgba(0,0,0,.40);
  --ink:#efe6d2;--ink-soft:#cbbfa4;--ink-faint:#9c9078;--ink-body:#e6dabf;
  --accent:#d1a95c;--accent-deep:#e6c27a;--accent-ink:#141a22;
  --gold:#d1a95c;--gold-bright:#f0d28a;
  --rule:rgba(239,230,210,.82);--rule-soft:rgba(239,230,210,.22);
  --panel:rgba(255,255,255,.06);--panel-2:rgba(255,255,255,.09);
  --grain:.30;
}
.paper[data-theme="rose"]{
  --paper:#fdf1ef;--paper-hi:#fff9f8;--paper-deep:#f3d9d8;
  --paper-bg:radial-gradient(ellipse at 50% 40%,#fff7f5 0%,#fceceb 55%,#f2d5d6 100%);
  --vignette:inset 0 0 80px rgba(176,90,110,.14);
  --ink:#3c2028;--ink-soft:#6a4350;--ink-faint:#96697a;--ink-body:#4a2a34;
  --accent:#b13a63;--accent-deep:#8e2c4e;--accent-ink:#ffffff;
  --gold:#96633a;--gold-bright:#e0b388;
  --rule:#3c2028;--rule-soft:rgba(60,32,40,.22);
  --panel:rgba(255,250,250,.6);--panel-2:rgba(243,217,216,.6);
  --grain:.42;
}
.paper[data-theme="emerald"]{
  --paper:#14332b;--paper-hi:#1c4237;--paper-deep:#0c241e;
  --paper-bg:radial-gradient(ellipse at 50% 40%,#1d453a 0%,#14332b 55%,#0b211b 100%);
  --vignette:inset 0 0 110px rgba(0,0,0,.55),inset 0 0 22px rgba(0,0,0,.42);
  --ink:#f2ecd9;--ink-soft:#cfd9c8;--ink-faint:#9fb4a6;--ink-body:#e9e2cc;
  --accent:#d9b96c;--accent-deep:#e9cd86;--accent-ink:#14332b;
  --gold:#d9b96c;--gold-bright:#f0d893;
  --rule:rgba(242,236,217,.82);--rule-soft:rgba(242,236,217,.22);
  --panel:rgba(255,255,255,.06);--panel-2:rgba(255,255,255,.09);
  --grain:.30;
}
.paper[data-theme="royal"]{
  --paper:#f7f3e8;--paper-hi:#fdfbf4;--paper-deep:#ebe3cf;
  --paper-bg:radial-gradient(ellipse at 50% 40%,#fdfbf4 0%,#f6f1e4 55%,#e8dfca 100%);
  --vignette:inset 0 0 75px rgba(70,82,110,.16);
  --ink:#15264b;--ink-soft:#3f4f70;--ink-faint:#6e7b93;--ink-body:#22335a;
  --accent:#8f2d2d;--accent-deep:#6f2020;--accent-ink:#ffffff;
  --gold:#7e5f1d;--gold-bright:#e0bd72;
  --rule:#15264b;--rule-soft:rgba(21,38,75,.22);
  --panel:rgba(255,253,245,.6);--panel-2:rgba(235,227,207,.65);
  --grain:.50;
}
.paper[data-theme="amber"]{
  --paper:#f5e0ae;--paper-hi:#fbefcd;--paper-deep:#e4c47f;
  --paper-bg:radial-gradient(ellipse at 50% 40%,#fbf0cf 0%,#f4dda6 55%,#e2bf74 100%);
  --vignette:inset 0 0 95px rgba(140,90,20,.24);
  --ink:#38220f;--ink-soft:#654423;--ink-faint:#8f6a3c;--ink-body:#4a2e14;
  --accent:#a34412;--accent-deep:#7f330c;--accent-ink:#ffffff;
  --gold:#8f6419;--gold-bright:#e6b95a;
  --rule:#38220f;--rule-soft:rgba(56,34,15,.24);
  --panel:rgba(255,248,226,.42);--panel-2:rgba(228,196,127,.55);
  --grain:.72;
}
`,l=`
.paper::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;opacity:0;transition:opacity .2s}
.paper[data-finish="warm"]::after{opacity:1;background:radial-gradient(ellipse at 50% 42%,rgba(255,246,226,.20) 0%,rgba(255,238,205,.16) 55%,rgba(150,108,50,.12) 100%);mix-blend-mode:multiply}
.paper[data-finish="aged"]::after{opacity:1;background:radial-gradient(ellipse at 50% 34%,rgba(255,238,196,.24) 0%,rgba(205,160,80,.20) 58%,rgba(120,80,28,.30) 100%);mix-blend-mode:multiply}
.paper[data-finish="aged"]::before{opacity:calc(var(--grain,.55) * 1.45)}
.paper[data-finish="aged"] img{filter:sepia(.32) contrast(1.03)}
.paper[data-finish="aged"][data-theme="midnight"]::after{background:radial-gradient(ellipse at 50% 40%,rgba(255,220,150,.12) 0%,rgba(120,90,40,.14) 70%,rgba(0,0,0,.25) 100%);mix-blend-mode:normal}
.paper[data-finish="aged"][data-theme="emerald"]::after{background:radial-gradient(ellipse at 50% 40%,rgba(255,225,160,.10) 0%,rgba(90,70,30,.16) 70%,rgba(0,0,0,.25) 100%);mix-blend-mode:normal}
.paper[data-finish="warm"][data-theme="midnight"]::after,.paper[data-finish="warm"][data-theme="emerald"]::after{mix-blend-mode:screen;opacity:.35}
`,c=`
:host{all:initial;display:block}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
.paper{position:relative;width:794px;height:1123px;overflow:hidden;isolation:isolate;
  display:flex;flex-direction:column;color:var(--ink);background:var(--paper-bg);
  font-family:'BP Serif',Georgia,'Times New Roman',serif;line-height:1.4;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;font-kerning:normal;
  -webkit-print-color-adjust:exact;print-color-adjust:exact}
.paper::before{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;box-shadow:var(--vignette);
  background-image:repeating-linear-gradient(0deg,rgba(120,100,70,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(120,100,70,.035) 0 1px,transparent 1px 4px);
  opacity:var(--grain,.55);mix-blend-mode:multiply}
.paper[data-theme="midnight"]::before,.paper[data-theme="emerald"]::before{mix-blend-mode:screen;opacity:.18;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(255,255,255,.03) 0 1px,transparent 1px 4px)}
.paper>*{position:relative;z-index:1}
.paper img{display:block;width:100%;height:100%;object-fit:cover}
.ph{position:relative;overflow:hidden;margin:0;background:var(--paper-deep)}
.ph-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(ellipse at 50% 35%,var(--paper-hi) 0%,var(--paper-deep) 100%)}
.ph-empty::before{content:"";position:absolute;inset:10px;border:1px solid var(--rule-soft)}
.ph-hint{font:600 13px/1.4 system-ui,sans-serif;color:var(--ink-soft);border:1px dashed var(--rule-soft);padding:8px 12px;border-radius:4px;background:var(--panel);display:none;position:relative;z-index:2}
.is-editing .ph-hint{display:block}
.ph-art{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.ph-mono{font:900 168px/1 'BP Display',Georgia,serif;color:var(--ink);opacity:.09;letter-spacing:-.03em}
.ph-datestamp{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;width:104px;height:104px;border-radius:50%;border:2px solid var(--accent);outline:1px solid var(--accent);outline-offset:-6px;background:var(--paper-hi);color:var(--ink)}
.ph-datestamp b{font:900 26px/1 'BP Display',Georgia,serif}
.ph-datestamp i{font:700 8.5px/1 system-ui,sans-serif;letter-spacing:.24em;font-style:normal;margin-top:5px}
.is-export .ph-hint{display:none!important}
.is-editing .ph{cursor:pointer}
.is-editing [data-f]{cursor:text;outline:1px dashed transparent;outline-offset:2px;border-radius:1px;transition:outline-color .15s}
.is-editing [data-f]:hover{outline-color:var(--accent)}
.is-editing [data-f]:focus{outline:2px solid var(--accent);background:var(--panel)}
.bp-clean-only{display:none}
.is-export [data-f]{outline:none!important;background:none!important}
.is-export .ph-hint{display:none!important}
.is-ph{color:var(--ink-faint)!important;opacity:.92;font-style:italic}
.tap-edit{cursor:pointer}
[data-list]>*{flex-shrink:0}
.src{font:400 8.5px/1.3 system-ui,sans-serif;letter-spacing:.02em;opacity:.72}
.kt{font:900 11px/1.1 'BP Display',Georgia,serif;letter-spacing:.16em;text-transform:uppercase;border-bottom:2px solid var(--rule);padding-bottom:5px;margin-bottom:6px;white-space:nowrap}
@media print{.ph-hint{display:none!important}[data-f]{outline:none!important;background:none!important}:host(.print-free) .paper{transform:scale(.946);transform-origin:top left}}
`,g="Historical notes: Wikipedia \u201COn this day\u201D (CC BY-SA 4.0) \xB7 Verified year facts: EIA, USPS, U.S. Dept. of Labor, AMPAS, Billboard \xB7 BornPaper keepsake \u2014 not a real newspaper";function b(e,a="sig",t="\u2014 "){if(!e.has?.from)return"";let i=e.has.relation?` <span class="rel">(${n(e,"relation")})</span>`:"";return`<span class="${a}">${t}${n(e,"from")}${i}</span>`}function m(e,a="dedi"){let{has:t}=e;if(!t?.from&&!t?.to)return"";let i=t.to?`Dedicated to ${n(e,"name","b")}`:"",p=t.from?`from ${n(e,"from","b")}${t.relation?` (${n(e,"relation")})`:""}`:"";return`<span class="${a}">${[i,p].filter(Boolean).join(" \xB7 ")}</span>`}export{r as a,n as b,d as c,f as d,s as e,l as f,c as g,g as h,b as i,m as j};
