/* built by tools/build_embed.py from src-pages: do not edit here */
window.EMBED=window.EMBED||{};
EMBED["civ"]={css:":host{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}:host{scroll-padding-top:env(safe-area-inset-top,0px)}.page{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}\n\n\n:host{--f-display:Faruma,\"MV Boli\",sans-serif;--f-body:Faruma,\"MV Boli\",sans-serif;--f-thaana:Faruma,\"MV Boli\",sans-serif}\n:host{font-family:Faruma,\"MV Boli\",sans-serif}\n.page{font-size:16px;line-height:1.8}\nh1,h2,h3,.card h2{font-family:Faruma,sans-serif;font-weight:700}\ninput,select,textarea,button{font-family:Faruma,\"MV Boli\",sans-serif}\n.court{text-align:right}\nheader.top{padding-block:14px 6px}\n\n\n/* One working column: numbered input boxes that follow the stages of the Civil Procedure Act, then the judgement as editable parts. Sticky action bar. */\n:host{\n  --bg:#f3f5f8; --surface:#ffffff; --ink:#152033; --muted:#5a6678; --line:#d8dee8;\n  --accent:#1d4e89; --accent-ink:#ffffff; --accent-soft:#e6eef8; --warn:#a8322a; --warn-soft:#fbeae8; --flag:#8a5a00; --flag-soft:#fbf1dc;\n  --f-display:\"Source Serif 4\", Georgia, \"Times New Roman\", serif;\n  --f-body:\"IBM Plex Sans\", system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  --f-thaana:\"Noto Sans Thaana\", Faruma, \"MV Boli\", \"IBM Plex Sans\", sans-serif;\n}\n\n\n*{box-sizing:border-box}\n.page{background:var(--bg);color:var(--ink);font-family:var(--f-body);font-size:15px;line-height:1.5;\n  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:0 130px}\n.wrap{max-width:920px;margin:0 auto}\nheader.top{padding-block:28px 12px}\nh1{font-family:var(--f-display);font-weight:600;font-size:28px;line-height:1.15;margin:0;text-wrap:balance}\n.sub{color:var(--muted);margin:4px 0 0;max-width:66ch}\n.court{font-family:var(--f-thaana);direction:rtl;text-align:left;font-size:17px;color:var(--accent)}\n.tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-block:16px 20px;overflow-x:auto}\n.tab{appearance:none;border:0;background:none;color:var(--muted);font:inherit;font-weight:500;padding:10px 14px;border-bottom:2px solid transparent;cursor:pointer;white-space:nowrap}\n.tab[aria-selected=\"true\"]{color:var(--ink);border-bottom-color:var(--accent)}\n.tab:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.banner{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--flag-soft);border:1px solid var(--line);border-radius:8px;padding:10px 14px;margin-bottom:18px;font-size:14px}\n.stack{display:flex;flex-direction:column;gap:18px}\n.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px 18px 20px}\n.card h2{font-family:var(--f-display);font-weight:600;font-size:19px;margin:0;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}\n.card h2 .n{font-family:var(--f-body);font-size:13px;font-weight:600;color:var(--accent);letter-spacing:.04em}\n.card h2 .dv{font-family:var(--f-thaana);font-weight:400;font-size:15px;color:var(--muted);margin-inline-start:auto}\n.act{display:inline-block;font-size:12px;font-weight:500;color:var(--accent);background:var(--accent-soft);border-radius:999px;padding:2px 9px;margin-top:8px}\n.card .why{color:var(--muted);font-size:13.5px;margin:6px 0 14px;max-width:72ch}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}\n.field{display:flex;flex-direction:column;gap:5px;min-width:0}\n.field.full{grid-column:1/-1}\nlabel{font-weight:500;font-size:14px}\nlabel .req{color:var(--warn);margin-inline-start:3px}\n.hint{color:var(--muted);font-size:12.5px}\ninput[type=text],select,textarea{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:9px 11px}\ntextarea{min-height:80px;resize:vertical;line-height:1.55}\n.check{display:flex;gap:8px;align-items:center;font-size:14px;font-weight:400}\n.row{padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);display:grid;gap:10px}\n.row .top{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.row .lbl{font-size:13px;font-weight:600;color:var(--accent)}\n.row input[type=text],.row select,.row textarea{background:var(--surface)}\n.ev{grid-template-columns:150px 1fr 1fr}\n.ev .full{grid-column:1/-1}\n.iss{grid-template-columns:1fr 160px}\n.iss .full{grid-column:1/-1}\n@media (max-width:640px){.ev,.iss{grid-template-columns:1fr}}\n.sub2{font-size:13.5px;font-weight:600;margin:16px 0 8px;color:var(--ink)}\n.btn{appearance:none;font:inherit;font-weight:500;border-radius:7px;padding:9px 14px;cursor:pointer;border:1px solid var(--line);background:var(--surface);color:var(--ink)}\n.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.btn.ghost{background:none;border-color:transparent;color:var(--muted)}\n.btn.small{padding:5px 10px;font-size:13px}\n.btn:disabled{opacity:.55;cursor:not-allowed}\n.checks{background:var(--warn-soft);border:1px solid var(--line);border-radius:10px;padding:14px 16px}\n.checks h3{margin:0 0 6px;font-size:15px}\n.checks ul{margin:0;padding-inline-start:20px}\n.checks li{margin-bottom:4px;font-size:14px}\n.bar{position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-top:1px solid var(--line);\n  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:12px calc(12px + env(safe-area-inset-bottom,0px));z-index:5}\n.bar .in{max-width:920px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}\n.status{font-size:13.5px;color:var(--muted);min-width:0;flex:1 1 260px}\n.status.bad{color:var(--warn)}\n.actions{display:flex;gap:8px;flex-wrap:wrap}\n.part{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px}\n.part .ph{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.part .ph input{flex:1 1 220px;font-weight:600;font-size:16px}\n.part .tag{font-size:12px;font-weight:600;color:var(--accent);letter-spacing:.04em;text-transform:uppercase}\n.part textarea{min-height:140px}\n.stale{font-size:12.5px;color:var(--flag);background:var(--flag-soft);border-radius:6px;padding:6px 8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.rewrite{display:flex;gap:8px;flex-wrap:wrap}\n.rewrite input{flex:1 1 240px}\n.empty{color:var(--muted);text-align:center;padding:40px 16px;border:1px dashed var(--line);border-radius:10px}\n.points li{margin-bottom:8px}\n.flagnote{font-size:13px;color:var(--muted)}\n.flagnote b{color:var(--flag)}\n.cl-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px}\n.cl-tools input{flex:1 1 240px}\n.cl-count{font-size:13px;color:var(--muted)}\n.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n.chip{appearance:none;font:inherit;font-size:12.5px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:4px 11px;cursor:pointer}\n.chip[aria-pressed=\"true\"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.cl-list{display:flex;flex-direction:column;gap:8px;max-height:620px;overflow:auto;overscroll-behavior:contain}\n.cl-item{border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:10px 12px}\n.cl-item.on{border-color:var(--accent);background:var(--accent-soft)}\n.cl-head{display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-weight:400}\n.cl-head input{margin-top:3px;width:18px;height:18px;flex:none;accent-color:var(--accent)}\n.cl-body{min-width:0;flex:1}\n.cl-cite{font-weight:600;font-size:14px}\n.cl-parties{font-family:var(--f-thaana);font-size:14.5px;line-height:1.7;margin-top:2px}\n.cl-meta{font-size:12px;color:var(--muted);margin-top:2px}\n.cl-use{margin-top:8px}\n.cl-use input{background:var(--surface)}\n.cl-item details{margin-top:6px}\n.cl-item summary{cursor:pointer;font-size:13px;color:var(--accent)}\n.cl-item ol{margin:6px 0 0;padding-inline-start:20px;font-size:13.5px}\n.cl-item li{margin-bottom:5px}\n.cl-links{display:flex;gap:14px;flex-wrap:wrap;margin-top:6px}\n.cl-links a{font-size:12.5px;color:var(--accent)}\n.cl-court{display:inline-block;font-size:11.5px;font-weight:600;letter-spacing:.04em;border-radius:4px;padding:1px 6px;margin-right:6px;vertical-align:1px}\n.cl-court.sc{background:var(--accent);color:var(--accent-ink)}\n.cl-court.hc{background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent)}\n.cl-flag{font-size:12px;color:var(--warn);background:var(--warn-soft);border-radius:6px;padding:4px 8px;margin-top:6px}\n.cl-later{font-size:12px;color:var(--muted);margin-top:2px}\n.cl-sugg{border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:12px 14px;margin-bottom:14px}\n.cl-sugg h3{margin:0 0 4px;font-size:15px}\n.cl-sugg .why2{font-size:13px;color:var(--muted);margin:0 0 10px}\n.cl-why{font-size:12px;color:var(--accent);margin-top:2px}\n.cl-more{margin-top:10px}\n.cl-row2{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}\n.cl-empty{color:var(--muted);font-size:13.5px;padding:14px;text-align:center;border:1px dashed var(--line);border-radius:8px}\n[lang=dv],.thaana{font-family:var(--f-thaana)}\n.startbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:14px}\n.startbar .sb-l{font-size:13px;font-weight:600;color:var(--muted);margin-inline-end:2px}\n.startbar .sb-note{flex:1 1 220px;font-size:13px;color:var(--flag);min-width:0}\n.startbar .btn.armed{border-color:var(--warn);color:var(--warn)}\n.steps{position:sticky;top:env(safe-area-inset-top,0px);z-index:4;background:var(--bg);margin:0 0 14px;padding-block:6px;border-bottom:1px solid var(--line)}\n.steps .in{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}\n.step{appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:12.5px;font-weight:500;color:var(--muted);background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:5px 11px;cursor:pointer;white-space:nowrap}\n.step b{font-weight:600;color:var(--accent);font-size:11.5px}\n.step .dot{width:8px;height:8px;border-radius:50%;background:var(--line);flex:none}\n.step.done .dot{background:var(--accent)}\n.step.miss .dot{background:var(--warn)}\n.step.cur{color:var(--ink);border-color:var(--accent);background:var(--accent-soft)}\n.secnav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:4px}\n.secnav .btn{min-width:120px}\n#view-in .card{scroll-margin-top:calc(env(safe-area-inset-top,0px) + 96px)}\n@media (min-width:760px){.steps .in{flex-wrap:wrap;overflow:visible}}\n.ready{appearance:none;font:inherit;font-size:12.5px;font-weight:600;border-radius:999px;padding:4px 11px;border:1px solid var(--line);background:var(--bg);color:var(--muted);cursor:pointer;margin-inline-end:8px}\n.ready.ok{color:var(--accent);border-color:var(--accent);background:var(--accent-soft);cursor:default}\n.ready.no{color:var(--warn);border-color:var(--warn);background:var(--warn-soft)}\n.row .top .mv{display:flex;gap:2px;margin-inline-start:auto}\n.row .top .mv .btn{padding:3px 8px}\n.kbd{appearance:none;font:inherit;font-size:13px;border-radius:7px;padding:8px 11px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}\n.kbd[aria-pressed=\"true\"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.kbd .t{font-family:var(--f-thaana)}\n.cl-picked{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;margin:0 0 12px}\n.cl-picked .pk{display:inline-flex;gap:6px;align-items:center;background:var(--accent-soft);border:1px solid var(--accent);color:var(--accent);border-radius:999px;padding:3px 4px 3px 10px;font-weight:500}\n.cl-picked .pk button{appearance:none;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0 6px;font-size:15px;line-height:1}\n.cl-lib>summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:10px 0;color:var(--accent)}\n.cl-lib[open]>summary{margin-bottom:8px}\n.cl-showsugg{margin-top:8px}\n@media (max-width:640px){.bar .actions .btn{padding:8px 11px}.status{flex-basis:100%}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n/* Shell: a fixed side menu (cases, the six stages of a judgement, reference) beside one working column. On a phone the menu becomes a strip across the top. */\n:host{--side-w:252px;--good:#1f6b45;--good-soft:#e4f2ea}\n\n\n[hidden]:not([hidden=until-found i]){display:none!important}\n:host{height:auto;margin:0}\nimg{max-width:100%}\n.page{padding:0 0 110px;font-size:15px}\n.app{display:grid;grid-template-columns:var(--side-w) minmax(0,1fr);min-height:100vh}\n.side{background:var(--surface);border-right:1px solid var(--line);position:sticky;top:0;align-self:start;height:100vh;display:flex;flex-direction:column;gap:6px;padding:18px 12px 96px;overflow-y:auto}\n.brand{padding:2px 8px 12px;border-bottom:1px solid var(--line);margin-bottom:6px}\n.brand .court{font-family:var(--f-thaana);font-size:15px;color:var(--muted);text-align:left;direction:rtl}\n.brand .prod{font-weight:600;font-size:16.5px;letter-spacing:-.01em;margin-top:2px}\n.nav{display:flex;flex-direction:column;gap:2px}\n.nav-h{font-size:11.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);padding:14px 10px 4px}\n.nv{appearance:none;border:0;background:none;font:inherit;color:var(--ink);display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;cursor:pointer;text-align:left;width:100%}\n.nv:hover{background:var(--bg)}\n.nv[aria-selected=\"true\"]{background:var(--accent-soft);color:var(--accent);font-weight:600}\n.nv .nn{flex:none;width:22px;height:22px;border-radius:6px;background:var(--bg);border:1px solid var(--line);font-size:12px;font-weight:600;display:grid;place-items:center;color:var(--muted)}\n.nv[aria-selected=\"true\"] .nn{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.nv .ni{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.nb{flex:none;font-size:11.5px;font-weight:600;border-radius:999px;padding:1px 8px;background:var(--bg);color:var(--muted);border:1px solid var(--line)}\n.nb.ok{background:var(--good-soft);color:var(--good);border-color:transparent}\n.nb.warn{background:var(--flag-soft);color:var(--flag);border-color:transparent}\n.nb.bad{background:var(--warn-soft);color:var(--warn);border-color:transparent}\n.saveline{margin-top:auto;font-size:12.5px;color:var(--muted);padding:10px;border-top:1px solid var(--line)}\n.saveline.bad{color:var(--warn)}\n.main{min-width:0;padding-left:max(20px,env(safe-area-inset-left,0px));padding-right:max(20px,env(safe-area-inset-right,0px))}\n.wrap{max-width:900px;margin:0 auto}\nheader.top{padding-block:26px 18px}\nh1{font-family:var(--f-body);font-weight:600;font-size:25px;letter-spacing:-.015em}\n.eyebrow{font-size:12.5px;font-weight:600;color:var(--accent);margin-bottom:4px}\n.sub{font-size:14.5px}\n.card h2{font-family:var(--f-body);font-size:16.5px;letter-spacing:-.005em}\n.card{border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.04)}\n.bar{left:var(--side-w)}\n.bar .in{max-width:900px}\n.btn{border-radius:8px}\n.btn.primary:hover{filter:brightness(1.08)}\n.pc-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.pill{display:inline-block;font-size:11.5px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.pill.good{background:var(--good-soft);color:var(--good)}\n.pill.mid{background:var(--flag-soft);color:var(--flag)}\n.pill.bad{background:var(--warn-soft);color:var(--warn)}\n.meta{font-size:12.5px;color:var(--muted)}\n.none{font-size:13.5px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:12px 14px}\n.warnline{font-size:13px;color:var(--warn);background:var(--warn-soft);border-radius:8px;padding:8px 10px}\n.qblock{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 16px 18px;display:flex;flex-direction:column;gap:12px}\n.qblock h3{margin:0;font-size:15.5px;font-weight:600;display:flex;flex-direction:column;gap:3px}\n.qblock .qn{font-size:11.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--accent)}\n.qblock .issue{margin:0;font-size:13.5px;color:var(--muted)}\n.qblock textarea{min-height:160px}\n.pcard{border:1px solid var(--line);border-radius:10px;background:var(--bg);padding:12px 14px;display:flex;flex-direction:column;gap:9px}\n.pcard.ok{border-color:var(--good);background:var(--good-soft)}\n.pcard input[type=text],.pcard textarea,.pcard select{background:var(--surface)}\n.pcard textarea{min-height:64px}\n.pc-head{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}\n.court{font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;border-radius:4px;padding:2px 7px}\n.court.sc{background:var(--accent);color:var(--accent-ink)}\n.court.hc{background:var(--surface);color:var(--accent);border:1px solid var(--accent)}\n.brand .court{background:none;border:0;padding:0;text-transform:none;letter-spacing:0;font-weight:400}\n.cite{font-weight:600;font-size:14px}\n.parties{font-family:var(--f-thaana);font-size:14.5px;line-height:1.8;text-align:right}\n.kv{display:grid;grid-template-columns:minmax(120px,170px) 1fr;gap:6px 14px;margin:0;font-size:13.5px}\n.kv dt{color:var(--muted)} .kv dd{margin:0}\n.links{display:flex;gap:16px;flex-wrap:wrap}\n.links a{font-size:13px;font-weight:500;color:var(--accent)}\n.ownbox{padding:12px;border:1px dashed var(--line);border-radius:10px}\n.outcome{margin:0;font-size:13.5px}\n.pcard details summary{cursor:pointer;font-size:13px;color:var(--accent)}\n.pcard ol{margin:8px 0 0;padding-inline-start:20px;font-size:13.5px}\n.pcard li{margin-bottom:8px}\n.modeltext{font-size:14px;line-height:1.8;white-space:pre-wrap}\n.caserow{display:flex;gap:12px;justify-content:space-between;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px}\n.caserow.on{border-color:var(--accent)}\n.caserow .ci{flex:1 1 280px;min-width:0}\n.caserow .ct{font-family:var(--f-display);font-weight:600;font-size:17px}\n.caserow .cs{font-size:13.5px;margin-top:4px;overflow-wrap:anywhere}\n.caserow .ca{display:flex;flex-direction:column;gap:8px;align-items:flex-end}\n.flow ol{margin:10px 0 0;padding-inline-start:20px;font-size:14px;max-width:70ch}\n.flow li{margin-bottom:6px}\n.auditsum{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}\n.audith{font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:16px 0 8px}\n.audit{border:1px solid var(--line);border-inline-start:4px solid var(--flag);border-radius:8px;padding:10px 12px;margin-bottom:8px;background:var(--bg);display:flex;flex-direction:column;gap:5px}\n.audit.hi{border-inline-start-color:var(--warn)}\n.audit .ak{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.audit .at{font-size:14px} .audit .af{font-size:13.5px;color:var(--muted)}\n.part textarea,.thaana{line-height:1.9}\n.banner{margin-bottom:14px}\n.steps{top:0}\n@media (max-width:900px){\n  .app{display:block}\n  .side{position:sticky;top:0;z-index:6;height:auto;border-right:0;border-bottom:1px solid var(--line);padding:calc(8px + env(safe-area-inset-top,0px)) 0 0;gap:0;overflow:visible}\n  .brand{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border:0;margin:0;padding:0 16px 6px}\n  .brand .prod{font-size:15px;margin:0} .brand .court{font-size:13px}\n  .nav{flex-direction:row;overflow-x:auto;gap:4px;padding:0 12px 8px;scrollbar-width:none}\n  .nav::-webkit-scrollbar{display:none}\n  .nav-h{display:none}\n  .nv{width:auto;flex:none;padding:6px 10px;border:1px solid var(--line);border-radius:999px;gap:6px;font-size:13.5px}\n  .nv[aria-selected=\"true\"]{border-color:var(--accent)}\n  .nv .nn{width:18px;height:18px;font-size:11px;border-radius:50%}\n  .nb{font-size:11px;padding:0 6px}\n  .saveline{margin:0;border-top:1px solid var(--line);padding:5px 16px;font-size:12px}\n  .main{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n  header.top{padding-block:16px 12px} h1{font-size:21px}\n  .bar{left:0}\n  .steps{position:static}\n  .kv{grid-template-columns:1fr;gap:2px 0} .kv dd{margin-bottom:6px}\n  .caserow .ca{align-items:flex-start}\n}\n\n/* Laws view: each provision as its own sheet, Dhivehi text right to left, sub-paragraphs stepped in by level. */\n.lw-sec{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}\n.lw-h{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;justify-content:space-between}\n.lw-n{font-size:12.5px;font-weight:600;color:var(--accent);letter-spacing:.03em;font-variant-numeric:tabular-nums}\n.lw-t{font-family:var(--f-thaana);font-weight:600;font-size:16px;line-height:1.8;text-align:right}\n.lw-c{font-size:12px;color:var(--muted)}\n.lw-body{font-family:var(--f-thaana);font-size:15.5px;line-height:2;text-align:right;overflow-wrap:anywhere;border-top:1px solid var(--line);padding-top:8px}\n.lw-body p{margin:0 0 6px}\n.lw-body p.l1{padding-inline-start:26px}\n.lw-body p.l2{padding-inline-start:52px}\n#view-in span.act{cursor:pointer}\n#view-in span.act::after{content:\" \\203A\"}\n#view-in span.act:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\n\n/* Glass: translucent panels floating over a soft colour field; system type for English, Faruma for Dhivehi; capsule controls. */\n:host{\n  --bg:#eef1f7; --surface:rgba(255,255,255,.72); --ink:#1d1d1f; --muted:#62646b; --line:rgba(60,60,67,.16);\n  --accent:#0068d6; --accent-ink:#ffffff; --accent-soft:rgba(0,113,227,.12); --warn:#c4001a; --warn-soft:rgba(215,0,21,.09); --flag:#a04a00; --flag-soft:rgba(255,149,0,.17);\n  --good:#147a35; --good-soft:rgba(52,199,89,.17);\n  --glass:rgba(255,255,255,.58); --glass-brd:rgba(255,255,255,.8); --glass-in:rgba(255,255,255,.62); --glass-shadow:0 10px 36px rgba(28,39,70,.10), 0 1px 0 rgba(255,255,255,.7) inset;\n  --blob1:rgba(110,165,255,.50); --blob2:rgba(120,220,205,.42); --blob3:rgba(255,186,150,.34);\n  --f-display:-apple-system,BlinkMacSystemFont,\"SF Pro Display\",\"Segoe UI Variable Display\",\"Segoe UI\",system-ui,Roboto,sans-serif;\n  --f-body:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Segoe UI Variable Text\",\"Segoe UI\",system-ui,Roboto,sans-serif;\n  --f-thaana:\"Faruma\",\"MV Faseyha\",\"MV Boli\",-apple-system,sans-serif;\n  --side-w:276px; color-scheme:light}\n\n\n.page{background:var(--bg);font-family:var(--f-body);font-size:15px;letter-spacing:-.003em;-webkit-font-smoothing:antialiased}\n.page::before{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;background:\n  radial-gradient(62vw 52vh at 8% -4%,var(--blob1),transparent 62%),\n  radial-gradient(52vw 46vh at 98% 8%,var(--blob2),transparent 62%),\n  radial-gradient(64vw 60vh at 72% 104%,var(--blob3),transparent 62%)}\n.side,.card,.qblock,.caserow,.part,.bar .in,.steps,.paper,.empty{background:var(--glass);-webkit-backdrop-filter:blur(26px) saturate(180%);backdrop-filter:blur(26px) saturate(180%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n.app{grid-template-columns:calc(var(--side-w) + 28px) minmax(0,1fr)}\n.side{margin:14px;top:14px;height:calc(100vh - 28px);border-radius:28px;padding:20px 12px 16px;gap:4px}\n.brand{border-bottom:0;padding:2px 10px 10px}\n.brand .prod{font-family:var(--f-display);font-size:18px;font-weight:700;letter-spacing:-.02em}\n.brand .court{font-size:15.5px;color:var(--muted);line-height:1.9}\n.nav{gap:3px}\n.nav-h{font-size:11.5px;letter-spacing:.04em;padding:16px 12px 5px}\n.nv{border-radius:14px;padding:9px 12px;font-size:14.5px;transition:background .15s}\n.nv:hover{background:var(--accent-soft)}\n.nv[aria-selected=\"true\"]{background:var(--accent);color:var(--accent-ink);box-shadow:0 4px 14px rgba(0,113,227,.28)}\n.nv .nn{width:22px;height:22px;background:none;border:0;color:var(--accent);display:grid;place-items:center}\n.nv .nn svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.nv[aria-selected=\"true\"] .nn{background:none;color:var(--accent-ink)}\n.nv[aria-selected=\"true\"] .nb{background:rgba(255,255,255,.24);color:var(--accent-ink)}\n.nb{border:0;font-size:11.5px;padding:2px 8px}\n.saveline{border-top:1px solid var(--line);padding:12px 12px 2px}\n.main{padding-left:8px;padding-right:22px}\nheader.top{padding-block:30px 20px}\nh1{font-family:var(--f-display);font-size:32px;font-weight:700;letter-spacing:-.028em}\n.eyebrow{font-size:13px;font-weight:600}\n.sub{font-size:15px;color:var(--muted);margin-top:6px}\n.card,.qblock{border-radius:24px;padding:22px}\n.caserow{border-radius:22px;padding:18px 20px}\n.part{border-radius:22px;padding:18px}\n.card h2{font-family:var(--f-display);font-size:19px;font-weight:700;letter-spacing:-.018em}\n.card h2 .n{font-size:12px;font-weight:700;background:var(--accent-soft);color:var(--accent);border-radius:8px;padding:3px 8px;letter-spacing:0}\n.card h2 .dv{font-size:17px}\n.act{background:var(--accent-soft);font-size:11.5px;padding:3px 10px}\n.card .why{font-size:13.5px;line-height:1.5}\nlabel{font-size:13.5px;font-weight:600}\ninput[type=text],select,textarea,.pcard input[type=text],.pcard textarea,.pcard select,.row input[type=text],.row select,.row textarea{background:var(--glass-in);border:1px solid var(--line);border-radius:13px;padding:11px 13px;transition:border-color .15s,box-shadow .15s}\ninput[type=text]:focus,select:focus,textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}\n.row,.pcard{background:var(--glass-in);border:1px solid var(--line);border-radius:18px;padding:16px}\n.pcard.ok{background:var(--good-soft);border-color:var(--good)}\n.btn{border-radius:999px;padding:9px 18px;font-weight:600;font-size:14.5px;background:var(--glass-in);border:1px solid var(--line);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:transform .12s,filter .15s,background .15s}\n.btn:hover{background:var(--surface)}\n.btn:active{transform:scale(.97)}\n.btn.small{padding:6px 14px;font-size:13px}\n.btn.primary{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 86%,#fff),var(--accent));border-color:transparent;color:var(--accent-ink);box-shadow:0 4px 14px rgba(0,113,227,.28)}\n.btn.primary:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 86%,#fff),var(--accent));filter:brightness(1.07)}\n.btn.ghost{background:none;border-color:transparent;color:var(--accent);backdrop-filter:none;-webkit-backdrop-filter:none}\n.btn.armed,.startbar .btn.armed{color:var(--warn);border-color:var(--warn)}\n.kbd{border-radius:999px;background:var(--glass-in);border:1px solid var(--line);padding:9px 14px;font-weight:600}\n.kbd .t{font-size:15px}\n.bar{background:none;border:0;pointer-events:none;left:calc(var(--side-w) + 28px);padding-right:22px;padding-left:8px;padding-block:0 calc(14px + env(safe-area-inset-bottom,0px))}\n.bar .in{pointer-events:auto;border-radius:26px;padding:10px 12px 10px 18px}\n.status{font-size:13.5px}\n.steps{border-radius:20px;padding:8px;margin-bottom:16px;border-bottom:1px solid var(--glass-brd);top:10px}\n.step{border:0;background:none;padding:6px 12px;font-size:13px}\n.step.cur{background:var(--accent);color:var(--accent-ink)}\n.step.cur b{color:var(--accent-ink)}\n.step.done .dot{background:var(--good)}\n.ready{border:0;font-size:12.5px;padding:6px 12px}\n.ready.ok{background:var(--good-soft);color:var(--good)}\n.pill{font-size:11.5px;padding:3px 10px}\n.court{border-radius:999px;font-size:10.5px;padding:3px 9px}\n.court.hc{background:none}\n.brand .court{padding:0}\n.none,.empty{border-radius:18px;border-style:solid;border-color:var(--line);background:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}\n.warnline{border-radius:12px}\n.banner{background:var(--flag-soft);border:0;border-radius:16px;color:var(--flag);font-weight:600}\n.checks{border-radius:20px;border:0}\n.audit{border-radius:14px;background:var(--glass-in)}\n.qblock .qn{letter-spacing:.04em}\n.caserow .ct{font-family:var(--f-display);font-weight:700;font-size:18px;letter-spacing:-.015em}\n[lang=dv],.thaana,.parties,.part textarea[lang=dv],.part input[lang=dv]{font-family:var(--f-thaana)}\n.part textarea,.thaana,textarea[lang=dv]{font-size:17px;line-height:2.1}\n.part .ph input{font-size:18px;font-weight:400}\n.parties{font-size:16px;line-height:2}\n.seg{display:inline-flex;background:var(--glass-in);border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px;align-self:flex-start}\n.seg button{appearance:none;border:0;background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--muted);padding:6px 16px;border-radius:999px;cursor:pointer}\n.seg button[aria-pressed=\"true\"]{background:var(--surface);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.12)}\n.paper{border-radius:22px;padding:clamp(22px,6vw,64px);font-family:var(--f-thaana);font-size:18px;line-height:2.3;direction:rtl;text-align:justify;background:var(--surface)}\n.paper .hd{text-align:center;white-space:pre-wrap;margin-bottom:28px}\n.paper h3{font-family:var(--f-thaana);font-weight:400;font-size:20px;text-align:center;margin:30px 0 12px;text-decoration:underline;text-underline-offset:8px}\n.paper p{margin:0 0 14px;white-space:pre-wrap}\n.hometools{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.hometools input{flex:1 1 220px}\n.flow ol{font-size:14.5px}\n@media (max-width:900px){\n  .app{display:block}\n  .side{margin:0;top:0;height:auto;border-radius:0 0 22px 22px;border-top:0;border-inline:0;padding:calc(10px + env(safe-area-inset-top,0px)) 0 0}\n  .brand{padding:0 18px 8px}\n  .brand .prod{font-size:16px}\n  .nav{padding:0 12px 10px;gap:6px}\n  .nv{border:0;background:var(--glass-in);padding:7px 12px;font-size:13.5px;border-radius:999px}\n  .nv .nn,.nv .nn svg{width:17px;height:17px}\n  .saveline{padding:6px 18px 8px;font-size:12px}\n  .main{padding-left:14px;padding-right:14px}\n  header.top{padding-block:18px 14px} h1{font-size:26px}\n  .card,.qblock{border-radius:22px;padding:18px}\n  .bar{left:0;padding-inline:10px;padding-block:0 calc(10px + env(safe-area-inset-bottom,0px))}\n  .bar .in{border-radius:24px;padding:10px 12px}\n  .bar .actions{width:100%;justify-content:flex-end}\n  .steps{position:static}\n  .page{padding-bottom:170px}\n}\n\n/* Liquid glass, Apple Modern palette: #F5F5F7 ground, #1D1D1F ink, #AAAAAA quiet grey, #007AFF accent. Panels are translucent layers with blur and a lit top edge; the active tab is a soft blue pill. */\n:host{\n  --bg:#F5F5F7; --ink:#1D1D1F; --muted:#6E6E73; --quiet:#AAAAAA; --line:rgba(29,29,31,.11); --surface:rgba(255,255,255,.8);\n  --accent:#007AFF; --accent-ink:#FFFFFF; --accent-soft:rgba(0,122,255,.13);\n  --glass-bg:linear-gradient(140deg,rgba(255,255,255,.80),rgba(255,255,255,.50)); --glass-brd:rgba(255,255,255,.9); --glass-in:rgba(255,255,255,.66);\n  --glass-shadow:0 14px 40px rgba(29,29,31,.09),0 1px 0 rgba(255,255,255,.95) inset,0 -1px 0 rgba(29,29,31,.04) inset;\n  --blob1:rgba(0,122,255,.17); --blob2:rgba(170,170,170,.30); --blob3:rgba(0,122,255,.09)}\n\n\n.side,.card,.qblock,.caserow,.part,.bar .in,.steps,.paper,.lw-sec{background:var(--glass-bg);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n.lw-sec{border-radius:22px;padding:18px}\n.nv{color:var(--ink);font-weight:500}\n.nv .nn{color:var(--muted)}\n.nv:hover{background:rgba(127,127,127,.10)}\n.nv[aria-selected=\"true\"]{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:none}\n.nv[aria-selected=\"true\"] .nn{color:var(--accent)}\n.nv[aria-selected=\"true\"] .nb{background:var(--accent-soft);color:var(--accent)}\n.step.cur{background:var(--accent-soft);color:var(--accent)}\n.step.cur b{color:var(--accent)}\n.btn.primary,.btn.primary:hover{background:var(--accent);box-shadow:0 6px 18px rgba(0,122,255,.30),0 1px 0 rgba(255,255,255,.35) inset}\n.btn{box-shadow:0 1px 0 rgba(255,255,255,.6) inset}\n.card h2 .n{background:var(--accent-soft);color:var(--accent)}\n::placeholder{color:var(--quiet)}\n@media (max-width:900px){\n  .side{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;position:static;border-radius:0;padding:calc(12px + env(safe-area-inset-top,0px)) 0 0}\n  .brand{padding:0 18px 2px}\n  .saveline{border:0;padding:0 18px;font-size:12px}\n  .nav{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9;flex-direction:row;align-items:center;justify-content:space-between;gap:2px;padding:6px;border-radius:999px;overflow-x:auto;scrollbar-width:none;\n    background:var(--glass-bg);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n  .nv{flex:0 0 auto;width:auto;background:none;border:0;border-radius:999px;padding:10px 10px;gap:7px;font-size:14px;min-height:44px}\n  .nv .nn,.nv .nn svg{width:22px;height:22px}\n  .nv .ni{display:none}\n  .nv[aria-selected=\"true\"]{padding:10px 14px}\n  .nv[aria-selected=\"true\"] .ni{display:inline}\n  .nv .nb{display:none}\n  .bar{bottom:calc(68px + env(safe-area-inset-bottom,0px));padding-block:0 8px;z-index:8}\n  .bar .in{padding:8px 10px;gap:8px}\n  .bar .btn,.bar .kbd{padding:7px 13px;font-size:13.5px}\n  .page{padding-bottom:250px}\n}\n\n\n\n:host{--f-display:Faruma,\"MV Boli\",sans-serif;--f-body:Faruma,\"MV Boli\",sans-serif;--f-thaana:Faruma,\"MV Boli\",sans-serif}\n:host{font-family:Faruma,\"MV Boli\",sans-serif}\n.page{font-size:16px;line-height:1.8}\nh1,h2,h3,.card h2{font-family:Faruma,sans-serif;font-weight:700}\ninput,select,textarea,button{font-family:Faruma,\"MV Boli\",sans-serif}\n.court{text-align:right}\nheader.top{padding-block:14px 6px}\n",html:"<div class=\"app\">\n<aside class=\"side\" id=\"side\">\n  <div class=\"brand\">\n    <div class=\"court\" lang=\"dv\" dir=\"rtl\">ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު</div>\n    <div class=\"prod\">Civil Judgement Desk</div>\n  </div>\n  <nav class=\"nav\" role=\"tablist\" aria-label=\"Desk sections\">\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-home\" aria-selected=\"true\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7.5A2.5 2.5 0 0 1 6.5 5H10l2 2.5h5.5A2.5 2.5 0 0 1 20 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z\"/></svg></span><span class=\"ni\">Cases</span><span class=\"nb\" id=\"nb-home\" hidden></span></button>\n    <div class=\"nav-h\">This case</div>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-in\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z\"/><path d=\"M14 3.5V8h4M9 12h6M9 15.5h6\"/></svg></span><span class=\"ni\">Case file</span><span class=\"nb\" id=\"nb-in\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-cl\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4v16M6 20h12M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z\"/></svg></span><span class=\"ni\">Precedents</span><span class=\"nb\" id=\"nb-cl\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-ol\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"12\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"18\" r=\"1.2\"/></svg></span><span class=\"ni\">Reasoning</span><span class=\"nb\" id=\"nb-ol\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-dv\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z\"/><path d=\"M14.5 6.5l3 3\"/></svg></span><span class=\"ni\">Judgement</span><span class=\"nb\" id=\"nb-dv\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-pt\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M8.2 12.3l2.6 2.6 5-5.4\"/></svg></span><span class=\"ni\">Review</span><span class=\"nb\" id=\"nb-pt\" hidden></span></button>\n    <div class=\"nav-h\">Reference</div>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-lib\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4.5v15M9.5 4.5v15M14 5l4.5 14M3.5 19.5h17\"/></svg></span><span class=\"ni\">Case-law library</span><span class=\"nb\" id=\"nb-lib\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-act\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5.5 5A1.5 1.5 0 0 1 7 3.5h11.5v14H7A1.5 1.5 0 0 0 5.5 19z\"/><path d=\"M5.5 19A1.5 1.5 0 0 0 7 20.5h11.5v-3M9.5 8h5.5M9.5 11.5h5.5\"/></svg></span><span class=\"ni\">Laws</span><span class=\"nb\" id=\"nb-act\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-set\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/></svg></span><span class=\"ni\">Standing instructions</span><span class=\"nb\" id=\"nb-set\" hidden></span></button>\n  </nav>\n  <div class=\"saveline\" id=\"saveLine\" aria-live=\"polite\"></div>\n</aside>\n<main class=\"main\"><div class=\"wrap\">\n  <header class=\"top\">\n    <div class=\"eyebrow\" id=\"hCase\" dir=\"auto\" hidden></div>\n    <h1 id=\"hTitle\">Cases</h1>\n    <p class=\"sub\" id=\"hSub\"></p>\n  </header>\n\n  <section id=\"view-home\">\n    <div class=\"stack\">\n      <div class=\"card\">\n        <div class=\"hometools\">\n          <button type=\"button\" class=\"btn primary\" id=\"homeNew\">New case</button>\n          <input type=\"text\" id=\"homeQ\" dir=\"auto\" placeholder=\"Search your cases\" aria-label=\"Search your cases\">\n          <button type=\"button\" class=\"btn\" id=\"homeEx\">Test case</button>\n          <button type=\"button\" class=\"btn\" id=\"homeBackup\">Back up</button>\n          <button type=\"button\" class=\"btn\" id=\"homeRestore\">Restore</button>\n          <input type=\"file\" id=\"homeFile\" accept=\".json,application/json\" hidden>\n        </div>\n        <p class=\"hint\" id=\"homeNote\" style=\"margin-top:10px\"></p>\n      </div>\n      <div class=\"stack\" id=\"homeList\" style=\"gap:10px\"></div>\n      <div class=\"card flow\">\n        <h2>How a judgement is made here</h2>\n        <ol>\n          <li><b>Case file.</b> The claim, defence, evidence, your questions and your findings.</li>\n          <li><b>Precedents.</b> The desk looks for judgments that decided the same legal question. You read the paragraph and confirm it, or remove it.</li>\n          <li><b>Reasoning.</b> For each question: facts found, rule, application, answer. You correct and approve it.</li>\n          <li><b>Judgement.</b> Written in Dhivehi to the approved reasoning, citing only what you confirmed.</li>\n          <li><b>Review.</b> Every citation, section, finding and amount is checked against what you gave.</li>\n          <li><b>Issue.</b> Read it through as a document, copy it into the court system, or download it as a Word file set in Faruma.</li>\n        </ol>\n      </div>\n    </div>\n  </section>\n\n  <section id=\"view-in\" hidden>\n    <div class=\"banner\" id=\"exBanner\" hidden><span id=\"startNote\" aria-live=\"polite\"></span></div>\n    <nav class=\"steps\" id=\"steps\" aria-label=\"Jump to a section\"><div class=\"in\" id=\"stepsIn\"></div></nav>\n\n    <div class=\"stack\">\n      <!-- 01 -->\n      <div class=\"card\" id=\"sec-01\">\n        <h2><span class=\"n\">01</span>Case and parties <span class=\"dv\" lang=\"dv\">މައްސަލައާއި ޚަޞްމުން</span></h2>\n        <span class=\"act\">Act s.75–80, s.91(n)(r), s.177–180, s.261(a)</span>\n        <p class=\"why\">Use placeholders for names; fill them in after copying. Note the capacity if a party sues or is sued for someone else (s.91(n)(r)).</p>\n        <div class=\"grid\">\n          <div class=\"field\"><label for=\"caseNo\">Case number</label><input type=\"text\" id=\"caseNo\" data-k=\"caseNo\" dir=\"auto\"><span class=\"hint\">Leave blank for a placeholder</span></div>\n          <div class=\"field\"><label for=\"regNo\">Court register number</label><input type=\"text\" id=\"regNo\" data-k=\"regNo\" dir=\"auto\"><span class=\"hint\">e.g. 55-2025. Shown in brackets under the case number on the cover</span></div>\n          <div class=\"field\"><label for=\"acceptedOn\">Date the claim was accepted</label><input type=\"text\" id=\"acceptedOn\" data-k=\"acceptedOn\" dir=\"auto\"><span class=\"hint\">The cover shows three dates: filed, accepted, decided. Give Hijri and Gregorian if you have them</span></div>\n          <div class=\"field full\"><label for=\"courtFooter\">Page footer (court address and contacts)</label><input type=\"text\" id=\"courtFooter\" data-k=\"courtFooter\" dir=\"auto\" lang=\"dv\"><span class=\"hint\">Printed at the foot of every page with \"page X of Y\". Fill in the street.</span></div>\n          <div class=\"field\"><label for=\"claimType\">Kind of claim<span class=\"req\">*</span></label><input type=\"text\" id=\"claimType\" data-k=\"claimType\" dir=\"auto\"><span class=\"hint\">e.g. recovery of a debt, breach of contract, rent arrears</span></div>\n          <div class=\"field\"><label for=\"track\">Track (s.177)</label><select id=\"track\" data-k=\"track\">\n            <option value=\"\">Not stated</option><option value=\"small\">Small claims (s.178)</option><option value=\"fast\">Fast track (s.179)</option><option value=\"large\">Large claims (s.180)</option></select></div>\n          <div class=\"field\"><label for=\"decidedBy\">How the case is being decided</label><select id=\"decidedBy\" data-k=\"decidedBy\">\n            <option value=\"trial\">After full trial (s.260)</option><option value=\"default\">In the absence of the Respondent (s.115)</option><option value=\"admission\">On the Respondent's admission (ch.11)</option><option value=\"summary\">Without trial (s.164)</option></select></div>\n          <div class=\"field\"><label for=\"filedOn\">Date the claim was filed</label><input type=\"text\" id=\"filedOn\" data-k=\"filedOn\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"judgedOn\">Date of judgement (s.261(a)(2))</label><input type=\"text\" id=\"judgedOn\" data-k=\"judgedOn\" dir=\"auto\"><span class=\"hint\">e.g. 12 ނޮވެމްބަރު 2026</span></div>\n          <div class=\"field\"><label for=\"claimant\">Claimant</label><input type=\"text\" id=\"claimant\" data-k=\"claimant\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"claimantCounsel\">Claimant's counsel</label><input type=\"text\" id=\"claimantCounsel\" data-k=\"claimantCounsel\" dir=\"auto\"><span class=\"hint\">Name, or \"none\"</span></div>\n          <div class=\"field\"><label for=\"respondent\">Respondent</label><input type=\"text\" id=\"respondent\" data-k=\"respondent\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"respondentCounsel\">Respondent's counsel</label><input type=\"text\" id=\"respondentCounsel\" data-k=\"respondentCounsel\" dir=\"auto\"></div>\n          <div class=\"field full\"><label for=\"capacity\">Capacity / other parties (optional)</label><input type=\"text\" id=\"capacity\" data-k=\"capacity\" dir=\"auto\"><span class=\"hint\">e.g. \"Claimant sues as heir of the deceased\"; added or third parties (s.81, s.53)</span></div>\n        </div>\n      </div>\n\n      <!-- 02 -->\n      <div class=\"card\" id=\"sec-02\">\n        <h2><span class=\"n\">02</span>The claim <span class=\"dv\" lang=\"dv\">ދަޢުވާ</span></h2>\n        <span class=\"act\">Act s.91–92</span>\n        <p class=\"why\">What the claim form says: the facts relied on, the relief sought and, for money, the amount and how it is made up.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"claimSummary\">Summary of the claim (s.91(a)(1))<span class=\"req\">*</span></label><textarea id=\"claimSummary\" data-k=\"claimSummary\" dir=\"auto\"></textarea></div>\n          <div class=\"field full\"><label for=\"claimFacts\">Facts the Claimant relies on (s.91(a)(2))<span class=\"req\">*</span></label><textarea id=\"claimFacts\" data-k=\"claimFacts\" dir=\"auto\"></textarea><span class=\"hint\">Dates, documents, payments, demands, in order</span></div>\n          <div class=\"field full\"><label for=\"remedy\">Relief sought (s.91(a)(3))<span class=\"req\">*</span></label><textarea id=\"remedy\" data-k=\"remedy\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Exactly as asked. The judgement cannot give more or different relief (s.39).</span></div>\n          <div class=\"field\"><label for=\"amountClaimed\">Amount claimed, MVR (s.92)</label><input type=\"text\" id=\"amountClaimed\" data-k=\"amountClaimed\" inputmode=\"decimal\"></div>\n          <div class=\"field\"><label for=\"amountBasis\">How the amount is made up</label><input type=\"text\" id=\"amountBasis\" data-k=\"amountBasis\" dir=\"auto\"><span class=\"hint\">e.g. 45,000 lent − 10,000 repaid</span></div>\n          <div class=\"field\"><label for=\"interestClaimed\">Interest claimed (s.92(r))</label><input type=\"text\" id=\"interestClaimed\" data-k=\"interestClaimed\" dir=\"auto\"><span class=\"hint\">Basis (contract/law), rate, from which date; or blank</span></div>\n          <div class=\"field\"><label for=\"damagesClaimed\">Damages claimed (s.91(a)(6))</label><input type=\"text\" id=\"damagesClaimed\" data-k=\"damagesClaimed\" dir=\"auto\"><span class=\"hint\">Economic / non-economic, and why; or blank</span></div>\n          <div class=\"field full\"><label class=\"check\"><input type=\"checkbox\" id=\"costsClaimed\" data-k=\"costsClaimed\"> The Claimant asked for costs</label></div>\n        </div>\n      </div>\n\n      <!-- 03 -->\n      <div class=\"card\" id=\"sec-03\">\n        <h2><span class=\"n\">03</span>The defence <span class=\"dv\" lang=\"dv\">ދިފާޢު</span></h2>\n        <span class=\"act\">Act s.139–140, s.154</span>\n        <p class=\"why\">The Act requires the defence to separate admitted facts, denied facts (with reasons and the Respondent's own version) and facts the Claimant is put to prove. Anything not denied is treated as admitted (s.139(ބ)). Leave blank if no defence was filed.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"defAdmitted\">Facts admitted (s.139(ހ)(2))</label><textarea id=\"defAdmitted\" data-k=\"defAdmitted\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n          <div class=\"field full\"><label for=\"defDenied\">Facts denied, reasons, and the Respondent's version (s.139(ހ)(1), (ށ))</label><textarea id=\"defDenied\" data-k=\"defDenied\" dir=\"auto\"></textarea></div>\n          <div class=\"field full\"><label for=\"defProof\">Facts the Respondent can neither admit nor deny, put to proof (s.139(ހ)(3))</label><textarea id=\"defProof\" data-k=\"defProof\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n          <div class=\"field\"><label for=\"admittedAmount\">Amount the Respondent admits owing, MVR</label><input type=\"text\" id=\"admittedAmount\" data-k=\"admittedAmount\" inputmode=\"decimal\"><span class=\"hint\">The judgement cannot award less (s.39)</span></div>\n          <div class=\"field\"><label for=\"setOff\">Set-off claimed (s.140)</label><input type=\"text\" id=\"setOff\" data-k=\"setOff\" dir=\"auto\"><span class=\"hint\">What the Claimant owes the Respondent; or blank</span></div>\n          <div class=\"field full\"><label for=\"counterclaim\">Counterclaim (s.154)</label><textarea id=\"counterclaim\" data-k=\"counterclaim\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">What is counterclaimed and the relief sought; or blank</span></div>\n        </div>\n      </div>\n\n      <!-- 04 -->\n      <div class=\"card\" id=\"sec-04\">\n        <h2><span class=\"n\">04</span>Reply to the defence <span class=\"dv\" lang=\"dv\">ދިފާޢުގެ ރައްދުގައި ދިން ޖަވާބު</span></h2>\n        <span class=\"act\">Act s.146–147</span>\n        <p class=\"why\">Optional. The Claimant's single reply to the defence, and the Respondent's answer to it. No reply does not mean the defence is admitted (s.147(a)).</p>\n        <div class=\"field\"><textarea id=\"reply\" data-k=\"reply\" dir=\"auto\"></textarea></div>\n      </div>\n\n      <!-- 05 -->\n      <div class=\"card\" id=\"sec-05\">\n        <h2><span class=\"n\">05</span>Course of the case <span class=\"dv\" lang=\"dv\">މައްސަލަ ކުރިއަށް ދިޔަ ގޮތް</span></h2>\n        <span class=\"act\">Act s.185–195, s.242–250, s.203</span>\n        <p class=\"why\">The stages the judgement should record. Leave blank anything that did not happen.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"prelim\">Preliminary hearing and settlement (s.185–195)</label><textarea id=\"prelim\" data-k=\"prelim\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Date; whether the parties tried to settle in or out of court; result</span></div>\n          <div class=\"field full\"><label for=\"interim\">Interim orders (s.242–250)</label><input type=\"text\" id=\"interim\" data-k=\"interim\" dir=\"auto\"></div>\n          <div class=\"field full\"><label for=\"procedure\">Other procedural events</label><textarea id=\"procedure\" data-k=\"procedure\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Amendments, evidence refused, rulings on objections, adjournments</span></div>\n          <div class=\"field\"><label for=\"closedOn\">Date hearings were closed (s.203)</label><input type=\"text\" id=\"closedOn\" data-k=\"closedOn\" dir=\"auto\"></div>\n        </div>\n      </div>\n\n      <!-- 06 -->\n      <div class=\"card\" id=\"sec-06\">\n        <h2><span class=\"n\">06</span>Evidence <span class=\"dv\" lang=\"dv\">ހުށަހެޅުނު ހެކި</span></h2>\n        <span class=\"act\">Act s.201–202, s.322–361</span>\n        <p class=\"why\">One row per document or witness, in the order produced: Claimant's evidence first, then the Respondent's (s.202). Summarise what each says. Put cross-examination points in their own box. Your view of the evidence goes in box 07.</p>\n        <div class=\"stack\" id=\"evList\" style=\"gap:10px\"></div>\n        <div style=\"margin-top:12px\"><button class=\"btn small\" id=\"addEv\">Add evidence</button></div>\n      </div>\n\n      <!-- 07 -->\n      <div class=\"card\" id=\"sec-07\">\n        <h2><span class=\"n\">07</span>Issues and your findings <span class=\"dv\" lang=\"dv\">ސުވާލުތަކާއި ނިންމުންތައް</span></h2>\n        <span class=\"act\">Act s.261(b), s.265</span>\n        <p class=\"why\">The judgement must decide every factual and legal question raised, with reasons, and cannot rest on a single point when there are several (s.265). One row per question. Each becomes its own heading. The draft writes up your findings; it never decides anything for you.</p>\n        <div class=\"stack\" id=\"issList\" style=\"gap:10px\"></div>\n        <div style=\"margin-top:12px\"><button class=\"btn small\" id=\"addIss\">Add a question</button></div>\n        <div class=\"field\" style=\"margin-top:16px\"><label for=\"args\">Every other point the parties raised, and your answer to each</label><textarea id=\"args\" data-k=\"args\" dir=\"auto\" style=\"min-height:80px\"></textarea><span class=\"hint\">One per line: who raised it, the point, your answer and why. The judgement answers every point raised, including the ones you reject.</span></div>\n        <div class=\"field\" style=\"margin-top:16px\"><label for=\"credibility\">General view of the witnesses (optional)</label><textarea id=\"credibility\" data-k=\"credibility\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Whose evidence you prefer overall and why. For hearsay, the s.346 factors you weighed.</span></div>\n      </div>\n\n      <!-- 08 -->\n      <div class=\"card\" id=\"sec-08\">\n        <h2><span class=\"n\">08</span>Law and Shari'ah to cite <span class=\"dv\" lang=\"dv\">ޤާނޫނާއި ޝަރުޢީ އުޞޫލުތައް</span></h2>\n        <p class=\"why\">Optional. Statutes, sections and precedents you want cited, and any Qur'anic verse or principle. The Civil Procedure Act is built in word for word (see Laws). Anything else not given here is marked for you to check.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"law\">Statutes and precedents</label><textarea id=\"law\" data-k=\"law\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n          <div class=\"field full\"><label for=\"shariah\">Shari'ah principles</label><textarea id=\"shariah\" data-k=\"shariah\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n        </div>\n      </div>\n\n\n      <!-- 09 -->\n      <div class=\"card\" id=\"sec-09\">\n        <h2><span class=\"n\">09</span>Judgement and orders <span class=\"dv\" lang=\"dv\">ޙުކުމް</span></h2>\n        <span class=\"act\">Act s.39, s.261–264, s.270–272</span>\n        <p class=\"why\">Your decision and the exact orders. For a payment order the Act requires the total, who pays, who receives, the start date and the completion date. For instalments it also requires each instalment's amount and due date (s.262).</p>\n        <div class=\"grid\">\n          <div class=\"field\"><label for=\"outcome\">Outcome of the claim<span class=\"req\">*</span></label><select id=\"outcome\" data-k=\"outcome\">\n            <option value=\"full\">Claim succeeds in full</option><option value=\"part\">Claim succeeds in part</option><option value=\"dismissed\">Claim dismissed</option></select></div>\n          <div class=\"field\"><label for=\"counterOutcome\">Outcome of the counterclaim</label><input type=\"text\" id=\"counterOutcome\" data-k=\"counterOutcome\" dir=\"auto\"><span class=\"hint\">Only if there was one</span></div>\n        </div>\n        <div class=\"sub2\">Payment order (s.262)</div>\n        <div class=\"grid\">\n          <div class=\"field\"><label for=\"payAmount\">Total to be paid, MVR</label><input type=\"text\" id=\"payAmount\" data-k=\"payAmount\" inputmode=\"decimal\"><span class=\"hint\">Net of any set-off or counterclaim (s.262(n))</span></div>\n          <div class=\"field\"><label for=\"payer\">Who pays</label><input type=\"text\" id=\"payer\" data-k=\"payer\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"payee\">Who receives</label><input type=\"text\" id=\"payee\" data-k=\"payee\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"payStart\">Payment starts</label><input type=\"text\" id=\"payStart\" data-k=\"payStart\" dir=\"auto\"><span class=\"hint\">e.g. within 30 days of the judgement</span></div>\n          <div class=\"field\"><label for=\"payEnd\">Payment to be completed by</label><input type=\"text\" id=\"payEnd\" data-k=\"payEnd\" dir=\"auto\"><span class=\"hint\">If left blank, the default is 14 days (s.264(a))</span></div>\n          <div class=\"field\"><label for=\"interestOrder\">Interest ordered</label><input type=\"text\" id=\"interestOrder\" data-k=\"interestOrder\" dir=\"auto\"><span class=\"hint\">Only if claimed</span></div>\n          <div class=\"field full\"><label class=\"check\"><input type=\"checkbox\" id=\"instalments\" data-k=\"instalments\"> To be paid in instalments</label></div>\n          <div class=\"field\"><label for=\"instAmount\">Each instalment, MVR</label><input type=\"text\" id=\"instAmount\" data-k=\"instAmount\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"instDates\">Instalment due dates</label><input type=\"text\" id=\"instDates\" data-k=\"instDates\" dir=\"auto\"><span class=\"hint\">e.g. 7 monthly, before the 12th of each month</span></div>\n        </div>\n        <div class=\"sub2\">Other orders and costs</div>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"otherOrders\">Other orders, one per line</label><textarea id=\"otherOrders\" data-k=\"otherOrders\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Non-money orders: who must do what, by when. For a dismissal, write that.</span></div>\n          <div class=\"field\"><label for=\"enforceDate\">Takes effect from (s.261(a)(4))</label><input type=\"text\" id=\"enforceDate\" data-k=\"enforceDate\" dir=\"auto\"><span class=\"hint\">Only if not the date of judgement</span></div>\n          <div class=\"field\"><label for=\"costsOrder\">Costs (s.270)</label><input type=\"text\" id=\"costsOrder\" data-k=\"costsOrder\" dir=\"auto\"><span class=\"hint\">Who pays whom, how much, by when; or \"no order\"</span></div>\n        </div>\n      </div>\n\n      <!-- 10 -->\n      <div class=\"card\" id=\"sec-10\">\n        <h2><span class=\"n\">10</span>Style <span class=\"dv\" lang=\"dv\">ލިޔުމުގެ ގޮތް</span></h2>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"format\">Judgement format</label>\n            <select id=\"format\" data-k=\"format\"><option value=\"hs\">Magistrate's format: this court's cover, page frame, footnotes and annex, with Supreme Court headings and writing, and the Civil Court's checks, costs and appeal handling</option><option value=\"cc\">Civil Court format (ދަޢުވާގެ ޚުލާޞާ → ފާހަގަކުރެވުނު ނުކުތާތައް → prose ޙުކުމް)</option><option value=\"sc\">Supreme Court format as in the Supreme Court samples</option></select>\n            <span class=\"hint\">The first is your chosen format. The other two are kept for comparison.</span></div>\n          <div class=\"field\"><label for=\"closing\">Closing line of the ḥukum</label>\n            <select id=\"closing\" data-k=\"closing\" class=\"thaana\"><option value=\"ޙުކުމް ކޮށްފީމެވެ.\">ޙުކުމް ކޮށްފީމެވެ. (Civil Court and Supreme Court)</option><option value=\"ޙުކުމް ކުރަމެވެ.\">ޙުކުމް ކުރަމެވެ. (single judge)</option></select></div>\n          <div class=\"field\"><label for=\"voice\">Voice of the reasoning</label>\n            <select id=\"voice\" data-k=\"voice\"><option value=\"impersonal\">Impersonal (ޝަރީޢަތަށް ފެނެއެވެ)</option><option value=\"first\">First person where apt (އަހުރެން ދެކެމެވެ)</option></select></div>\n          <div class=\"field full\"><label for=\"notes\">Anything else for the draft (optional)</label><textarea id=\"notes\" data-k=\"notes\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n        </div>\n      </div>\n\n      <div class=\"checks\" id=\"checksBox\" hidden><h3>Checks against the Act</h3><ul id=\"checksList\"></ul></div>\n    </div>\n  </section>\n\n  <section id=\"view-dv\" hidden><div class=\"stack\"><div class=\"seg\" id=\"dvMode\" hidden><button type=\"button\" id=\"dvEdit\" aria-pressed=\"true\">Edit parts</button><button type=\"button\" id=\"dvRead\" aria-pressed=\"false\">Read as document</button></div><div class=\"paper\" id=\"paper\" dir=\"rtl\" lang=\"dv\" hidden></div><div class=\"stack\" id=\"dvParts\"></div></div></section>\n  <section id=\"view-en\" hidden><div class=\"stack\" id=\"enParts\"></div></section>\n  <section id=\"view-pt\" hidden><div class=\"stack\"><div class=\"card\"><h2>Review of the draft</h2><p class=\"why\">When the Dhivehi draft is finished the desk checks it: every case cited against the precedents you confirmed, every section, finding and amount against what you gave, and the language. Correct the draft, then check again.</p><div class=\"pc-act\"><button type=\"button\" class=\"btn\" id=\"auditRun\" hidden>Check the draft again</button></div><div id=\"auditBody\"></div></div><div class=\"card\"><h2>Checks on the case file</h2><p class=\"why\">Raised from the form before writing. Not part of the judgement.</p><ul class=\"points\" id=\"pointsList\"></ul>\n    <p class=\"flagnote\">Inside the text, anything marked <b>[ޔަގީންކުރައްވާ: …]</b> or <b>[VERIFY: …]</b> needs your check. Delete each mark once you've confirmed it.</p></div></div></section>\n\n  <section id=\"view-cl\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Precedents, question by question</h2>\n      <p class=\"why\">The desk finds, for each question, the judgments that decided the same legal point and uses them automatically in the reasoning and the judgement. They come from Saeed Lex summaries, so each is marked in the draft until you have read the paragraph and confirmed it. Similar but not identical judgments are shown and left out unless you choose to use them.</p>\n      <div class=\"pc-act\"><button type=\"button\" class=\"btn primary\" id=\"precRun\">Find precedents for my questions</button><button type=\"button\" class=\"btn\" id=\"precStop\" hidden>Stop</button></div>\n      <p class=\"hint\" id=\"precProg\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n      <p class=\"hint\" id=\"precLib\"></p>\n    </div>\n    <div class=\"stack\" id=\"precBody\"></div>\n  </div></section>\n\n  <section id=\"view-ol\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Reasoning outline</h2>\n      <p class=\"why\">Before any Dhivehi is written, the desk sets out for each question the facts you found, the rule that answers it, how the rule applies and your answer. Correct it here in plain words. The judgement is then written to this outline and may not add any other ground, section or case.</p>\n      <div class=\"pc-act\"><button type=\"button\" class=\"btn primary\" id=\"olRun\">Prepare the outline</button><button type=\"button\" class=\"btn\" id=\"olStop\" hidden>Stop</button><button type=\"button\" class=\"btn\" id=\"olApprove\" hidden>Approve the outline</button></div>\n      <p class=\"hint\" id=\"olNote\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"olBody\"></div>\n  </div></section>\n\n  <section id=\"view-lib\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Search the library</h2>\n      <p class=\"why\" id=\"libMeta\"></p>\n      <div class=\"grid\">\n        <div class=\"field full\"><label for=\"libQ\">Search</label><input type=\"text\" id=\"libQ\" dir=\"auto\" placeholder=\"A legal term in English, a case number, or a party's name\"><span class=\"hint\">The notes are in English; party names are in Dhivehi. Several words narrow the search.</span></div>\n        <div class=\"field\"><label for=\"libCourt\">Court</label><select id=\"libCourt\"><option value=\"\">Both courts</option><option value=\"SC\">Supreme Court</option><option value=\"HC\">High Court</option></select></div>\n        <div class=\"field\" id=\"libForBox\"><label for=\"libForSel\">Add to which question</label><select id=\"libForSel\"></select></div>\n      </div>\n      <p class=\"hint\" id=\"libCount\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"libList\" style=\"gap:10px\"></div>\n    <div><button type=\"button\" class=\"btn\" id=\"libMore\" hidden>Show more</button></div>\n  </div></section>\n\n  <section id=\"view-act\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Read the law</h2>\n      <p class=\"why\" id=\"lwMeta\"></p>\n      <div class=\"grid\">\n        <div class=\"field\"><label for=\"lwLaw\">Law</label><select id=\"lwLaw\"></select></div>\n        <div class=\"field\" id=\"lwChapBox\"><label for=\"lwChap\">Chapter</label><select id=\"lwChap\"></select></div>\n        <div class=\"field full\"><label for=\"lwQ\">Section number, or words</label><input type=\"text\" id=\"lwQ\" dir=\"auto\" placeholder=\"139   or   262-264   or   ފައިސާ ދެއްކުމަށް\"><span class=\"hint\">Several numbers or a range work: 39, 262-264. Words are searched in the Dhivehi headings and text.</span></div>\n      </div>\n      <p class=\"hint\" id=\"lwCount\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"lwList\" style=\"gap:10px\"></div>\n    <div><button type=\"button\" class=\"btn\" id=\"lwMore\" hidden>Show more</button></div>\n  </div></section>\n\n  <section id=\"view-set\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Your style instructions</h2>\n      <p class=\"why\">Write here whatever the desk keeps getting wrong in its Dhivehi: words to use or avoid, how you open a part, how you refer to the parties, spellings. They are applied to every judgement and override the desk's own phrase lists.</p>\n      <div class=\"field\"><label for=\"gStyle\">Standing style instructions</label><textarea id=\"gStyle\" dir=\"auto\" style=\"min-height:120px\"></textarea></div>\n    </div>\n    <div class=\"card\">\n      <h2>Law you have confirmed</h2>\n      <p class=\"why\">The Civil Procedure Act is held word for word under Laws, with checked sections of the Judicature Act and the Evidence Act, so none of that needs listing here. List sections of any other law you have checked against the Act itself, one per line, with what each provides, and the exact wording if you want it quoted. The desk quotes a section only from Laws, from here, or from box 08 of a case.</p>\n      <div class=\"field\"><label for=\"gLaw\">Confirmed law</label><textarea id=\"gLaw\" dir=\"auto\" style=\"min-height:120px\" placeholder=\"e.g. Law No. …, section …: what it provides. Exact wording: …\"></textarea></div>\n    </div>\n    <div class=\"card\">\n      <h2>Model passages</h2>\n      <p class=\"why\">The surest way to get your standard of Dhivehi is to show it. Paste a passage you consider well written, from one of your own judgements or a Supreme Court judgment, and the desk follows its register and sentence construction, never its facts. Up to four are kept.</p>\n      <div class=\"stack\" id=\"gModels\" style=\"gap:10px\"></div>\n      <div class=\"grid\" style=\"margin-top:14px\">\n        <div class=\"field\"><label for=\"gModelLabel\">What it is</label><input type=\"text\" id=\"gModelLabel\" dir=\"auto\" placeholder=\"e.g. weighing two witnesses\"></div>\n        <div class=\"field full\"><label for=\"gModelText\">Passage</label><textarea id=\"gModelText\" class=\"thaana\" dir=\"auto\" style=\"min-height:120px\"></textarea></div>\n      </div>\n      <div class=\"pc-act\" style=\"margin-top:10px\"><button type=\"button\" class=\"btn\" id=\"gAdd\">Add this passage</button><span class=\"hint\" id=\"setNote\" aria-live=\"polite\"></span></div>\n    </div>\n  </div></section>\n\n</div></main></div>\n\n<div class=\"bar\"><div class=\"in\">\n  <div class=\"status\"><button type=\"button\" class=\"ready\" id=\"ready\"></button><span id=\"status\" aria-live=\"polite\"></span></div>\n  <div class=\"actions\">\n    <button type=\"button\" class=\"kbd\" id=\"kbdBtn\" aria-pressed=\"false\" title=\"Type Thaana with a Latin keyboard (Dhivehi phonetic layout)\"><span class=\"t\" lang=\"dv\">ތާނަ</span> keyboard</button>\n    <button class=\"btn\" id=\"stopBtn\" hidden>Stop</button>\n    <button class=\"btn\" id=\"copyAll\" hidden>Copy all</button>\n    <button class=\"btn\" id=\"saveTxt\" hidden>Text file</button>\n    <button class=\"btn\" id=\"saveDoc\" hidden>Word file</button>\n    <button class=\"btn primary\" id=\"createBtn\">Write the judgement</button>\n  </div>\n</div></div>",run:function(document,window,HOST){


(function(){
"use strict";
const COURT_DV = "ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު";
const STORE = "jd2-current";
const C = "[ދަޢުވާކުރާ ފަރާތް]", R = "[ދަޢުވާ ލިބޭ ފަރާތް]";

const EXAMPLE = {
  caseNo:"", regNo:"", acceptedOn:"", courtFooter:"މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު، [މަގު]، ބ. އޭދަފުށި، ދިވެހިރާއްޖެ، ފޯން: 6608313، އީމެއިލް: info@b-eydhafushi.court.gov.mv", claimType:"Recovery of a debt (ދަރަނި ހޯދުން)", track:"small", decidedBy:"trial", filedOn:"3 March 2026", judgedOn:"",
  claimant:C, claimantCounsel:"none", respondent:R, respondentCounsel:"[name]", capacity:"",
  claimSummary:"EXAMPLE. Claim for MVR 35,000 still owed on a loan of MVR 45,000.",
  claimFacts:"On 10 Feb 2025 the Claimant lent the Respondent MVR 45,000 by bank transfer, under a debt document signed that day, repayable before 10 Aug 2025. On 2 Sep 2025 the Respondent paid back MVR 10,000. Repeated requests for the rest went unanswered.",
  remedy:"Order the Respondent to pay the Claimant MVR 35,000.", amountClaimed:"35,000", amountBasis:"45,000 lent − 10,000 repaid", interestClaimed:"", damagesClaimed:"", costsClaimed:false,
  defAdmitted:"Receiving MVR 45,000 on 10 Feb 2025 and signing the document. Paying MVR 10,000 on 2 Sep 2025.",
  defDenied:"Denies it was a loan: says the money was investment in his fishing-boat business, to be repaid only from profits; the business made losses. Says the MVR 10,000 was a share of profit, not repayment.",
  defProof:"", admittedAmount:"", setOff:"", counterclaim:"",
  reply:"The Claimant says the document is a plain debt document with no partnership terms, and the transfer was described as 'loan'.",
  prelim:"Preliminary hearing on 2 April 2026. The parties did not want to settle. The case was put on the small claims track.",
  interim:"", procedure:"", closedOn:"20 October 2026",
  evidence:[
    {party:"Claimant", kind:"Document", title:"Debt document, 10 Feb 2025", summary:"Signed by the Respondent and two witnesses. Says MVR 45,000 received as a loan, repayable before 10 Aug 2025. No partnership or profit terms.", cross:""},
    {party:"Claimant", kind:"Official or business record (s.347)", title:"Bank statement, 10 Feb 2025 transfer", summary:"MVR 45,000 from Claimant to Respondent; description 'loan'. Stamped and signed by the bank.", cross:""},
    {party:"Claimant", kind:"Official or business record (s.347)", title:"Bank statement, 2 Sep 2025 transfer", summary:"MVR 10,000 from Respondent to Claimant; no description.", cross:""},
    {party:"Claimant", kind:"Witness, oral testimony (s.202)", title:"First witness: signed the debt document", summary:"Was present when the document was read out and signed. The Respondent said he would repay before 10 Aug 2025. No mention of a partnership.", cross:"Under cross-examination: admits he is the Claimant's cousin; firm that there was no talk of profit."},
    {party:"Respondent", kind:"Witness, oral testimony (s.202)", title:"Crew member on the Respondent's boat", summary:"Heard the Respondent say the Claimant was a partner in the boat.", cross:"Under cross-examination: was not present when the money was given; does not know the terms; only heard it from the Respondent."}
  ],
  issues:[
    {q:"Was the MVR 45,000 a loan, or investment in the Respondent's business?", kind:"fact", finding:"A loan.", reasons:"The signed document is clear and has no partnership terms. The Claimant's witness is consistent with it and with the bank record; the relationship to the Claimant does not undermine his account. The transfer says 'loan'. The Respondent's witness only repeats what the Respondent told him and was not present. The partnership defence is a positive defence the Respondent had to prove (s.139(ނ)), and it is not proved."},
    {q:"How much of the loan is unpaid?", kind:"fact", finding:"MVR 35,000.", reasons:"The MVR 10,000 paid on 2 Sep 2025 was part-payment of the loan. Calling it a share of profit contradicts the Respondent's own case that the business made losses. 45,000 − 10,000 = 35,000."},
    {q:"Should payment be ordered in instalments?", kind:"law", finding:"Yes: 7 monthly instalments of MVR 5,000.", reasons:"The Respondent showed his business made losses; instalments are fair and still discharge the full debt."}
  ],
  credibility:"", args:"",
  law:"Contract Act (Law No. 4/91)", shariah:"Qur'an 5:1 (fulfil contracts); 2:282 (write debts down); 2:280 (respite for a debtor in hardship)",
  outcome:"full", counterOutcome:"",
  payAmount:"35,000", payer:R, payee:C, payStart:"First instalment within 30 days of the judgement", payEnd:"Within 7 months of the judgement", interestOrder:"",
  instalments:true, instAmount:"5,000", instDates:"7 monthly instalments; each later one before the same date of each following month",
  otherOrders:"", enforceDate:"", costsOrder:"",
  prec:[],
  closing:"ޙުކުމް ކޮށްފީމެވެ.", voice:"impersonal", format:"hs", notes:""
};
(()=>{
const C="[ދަޢުވާކުރާ ފަރާތް]", R="[ދަޢުވާ ލިބޭ ފަރާތް]";
const EX={
  caseNo:"", regNo:"", acceptedOn:"", claimType:"Recovery of the price of goods sold on credit (ދަރަންޏަށް ވިއްކި މުދަލުގެ އަގު ހޯދުން)", track:"small", decidedBy:"trial", filedOn:"14 June 2026", judgedOn:"",
  claimant:C, claimantCounsel:"none", respondent:R, respondentCounsel:"none", capacity:"The Claimant runs a hardware shop in B. Eydhafushi as a sole trader. The Respondent is a building contractor.",
  claimSummary:"TEST CASE (fictional). Claim for MVR 186,450 said to be the unpaid price of building materials supplied on credit between January and September 2025.",
  claimFacts:"From 6 January 2025 the Claimant supplied cement, steel bars, sand and timber to the Respondent on credit for the Respondent's house-building jobs, on an oral arrangement that the account would be settled at the end of each month. No written contract or purchase orders were made. Each delivery was written in the Claimant's shop credit book by the Claimant or his shop assistant. The book shows 41 deliveries totalling MVR 312,450 and payments of MVR 126,000, leaving MVR 186,450. The Respondent or his workers collected the goods; for 17 of the 41 deliveries a delivery slip signed by the Respondent or a worker exists. A demand letter was sent on 2 November 2025. Nothing was paid after it.",
  remedy:"Order the Respondent to pay the Claimant MVR 186,450.", amountClaimed:"186,450", amountBasis:"312,450 supplied − 126,000 paid", interestClaimed:"", damagesClaimed:"", costsClaimed:false,
  defAdmitted:"That he bought materials from the Claimant on credit during 2025 without any written contract. That he paid MVR 126,000 by bank transfer.",
  defDenied:"Denies the amount. Says he took goods worth about MVR 200,000 only, that many entries in the credit book are for goods he never received, and that the book is the Claimant's own record which he never signed or saw. Says he also paid MVR 40,000 in cash to the shop assistant in July 2025, for which he got no receipt. Says that on his own figures he owes at most MVR 34,000.",
  defProof:"Puts the Claimant to proof of every delivery not supported by a signed delivery slip.", admittedAmount:"34,000", setOff:"", counterclaim:"",
  reply:"The Claimant says the credit book was kept daily in the ordinary course of the shop's business, and denies receiving any cash payment of MVR 40,000.",
  prelim:"Preliminary hearing on 9 July 2026. The parties did not settle. The case was put on the small claims track.", interim:"", procedure:"", closedOn:"22 October 2026",
  evidence:[
    {party:"Claimant",kind:"Official or business record (s.347)",title:"Shop credit book, January to September 2025",ref:"Claimant's document 1",summary:"Handwritten book kept at the shop. 41 entries in the Respondent's name with date, goods and price, totalling MVR 312,450. Not signed by the Respondent. Entries are in two handwritings.",cross:""},
    {party:"Claimant",kind:"Document",title:"17 delivery slips",ref:"Claimant's documents 2 to 18",summary:"Each names the goods and price and is signed by the Respondent or by one of two named workers. Together they total MVR 171,300. Each matches an entry in the credit book.",cross:""},
    {party:"Claimant",kind:"Official or business record (s.347)",title:"Bank statement of the Claimant",ref:"Claimant's document 19",summary:"Shows five transfers from the Respondent totalling MVR 126,000 between February and August 2025. Stamped by the bank.",cross:""},
    {party:"Claimant",kind:"Witness, oral testimony (s.202)",title:"The shop assistant",ref:"",summary:"Wrote most of the entries on the day of each delivery. Says goods were sometimes collected by workers who did not sign a slip because the slip book had run out. Denies ever receiving MVR 40,000 in cash from the Respondent.",cross:"Under cross-examination: accepts that he cannot remember each of the 24 deliveries without slips, and that some entries were written by the Claimant in the evening from memory."},
    {party:"Respondent",kind:"Witness, oral testimony (s.202)",title:"A worker of the Respondent",ref:"",summary:"Collected goods from the shop many times. Says he always signed a slip when asked. Says he was with the Respondent in July 2025 when the Respondent handed an envelope to the shop assistant, and was told it was MVR 40,000.",cross:"Under cross-examination: did not see the money counted; does not know what the envelope contained except what the Respondent told him; still works for the Respondent."}
  ],
  issues:[
    {q:"Was there a binding agreement for sale on credit although nothing was put in writing?",kind:"law",finding:"Yes.",reasons:"The Respondent admits buying on credit and paying MVR 126,000 on account. The dealings themselves prove the agreement. The only dispute is the amount."},
    {q:"Does the Claimant's own credit book, by itself, prove the deliveries that have no signed delivery slip?",kind:"evidence",finding:"No. Only the 17 deliveries supported by signed slips, MVR 171,300, are proved.",reasons:"The book is admissible as a record kept in the course of business, but it is the Claimant's own unsigned record and the Respondent denies those entries. The shop assistant cannot recall the 24 deliveries without slips and admits some entries were written later from memory. Nothing independent supports them. The Claimant carries the burden of proving the amount and has not discharged it for those 24 deliveries."},
    {q:"Did the Respondent pay MVR 40,000 in cash in July 2025?",kind:"fact",finding:"Not proved.",reasons:"Payment is a positive defence which the Respondent must prove. There is no receipt. His worker did not see the money and only repeats what the Respondent told him, and he is the Respondent's employee. The shop assistant denies it."},
    {q:"How much is owed?",kind:"fact",finding:"MVR 45,300.",reasons:"Proved deliveries 171,300 − payments 126,000 = 45,300. This is more than the MVR 34,000 the Respondent admits."}
  ],
  credibility:"", args:"The Respondent argued that without a written contract the claim cannot succeed at all. Answer: rejected; see question 1.",
  law:"", shariah:"Qur'an 2:282 (write debts down)",
  outcome:"part", counterOutcome:"", payAmount:"45,300", payer:R, payee:C, payStart:"The date of this judgement", payEnd:"Within 14 days of this judgement", interestOrder:"",
  instalments:false, instAmount:"", instDates:"", otherOrders:"The rest of the claim, MVR 141,150, is dismissed as not proved.", enforceDate:"", costsOrder:"",
  prec:[], matchRun:null, outline:null, closing:"ޙުކުމް ކޮށްފީމެވެ.", voice:"impersonal", format:"hs", notes:""
};
Object.assign(EXAMPLE, EX);
})();
let CASELAW = [];
const CL_TOPICS = ["Contract","Debt and loans","Cheques and banking","Sale and services","Construction","Rent and leases","Land and property","Torts and compensation","Company","Evidence and burden","Pleadings and admissions","Procedure and appeal","Interim orders","Limitation and time","Enforcement","Costs","Jurisdiction","Administrative review (art. 43)","Rights remedies (art. 65)","Detention compensation (art. 58)","Precedent"];

const blankEv = () => ({party:"Claimant",kind:"Document",title:"",summary:"",cross:"",ref:""});
const blankIss = () => ({q:"",kind:"fact",finding:"",reasons:""});
const BLANK = {caseNo:"",regNo:"",acceptedOn:"",courtFooter:"މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު، [މަގު]، ބ. އޭދަފުށި، ދިވެހިރާއްޖެ، ފޯން: 6608313، އީމެއިލް: info@b-eydhafushi.court.gov.mv",claimType:"",track:"",decidedBy:"trial",filedOn:"",judgedOn:"",claimant:C,claimantCounsel:"",respondent:R,respondentCounsel:"",capacity:"",
  claimSummary:"",claimFacts:"",remedy:"",amountClaimed:"",amountBasis:"",interestClaimed:"",damagesClaimed:"",costsClaimed:false,
  defAdmitted:"",defDenied:"",defProof:"",admittedAmount:"",setOff:"",counterclaim:"",reply:"",prelim:"",interim:"",procedure:"",closedOn:"",
  evidence:[blankEv()],issues:[blankIss()],credibility:"",args:"",law:"",shariah:"",outcome:"full",counterOutcome:"",
  payAmount:"",payer:R,payee:C,payStart:"",payEnd:"",interestOrder:"",instalments:false,instAmount:"",instDates:"",otherOrders:"",enforceDate:"",costsOrder:"",prec:[],matchRun:null,outline:null,
  closing:"ޙުކުމް ކޮށްފީމެވެ.",voice:"impersonal",format:"hs",notes:""};
const clone = o => JSON.parse(JSON.stringify(o));

let S = {id:null, form: clone(EXAMPLE), isExample:true, out:null};
try{ const raw = localStorage.getItem(STORE); if(raw){ const s = JSON.parse(raw); if(s && s.form) S = Object.assign(S, s); } }catch(e){}
S.form = Object.assign(clone(BLANK), S.form);
function saveLocal(){ try{ localStorage.setItem(STORE, JSON.stringify({id:S.id||null,form:S.form,isExample:S.isExample,out:S.out,unread:!!S.unread})); }catch(e){} }
function save(){ saveLocal(); pcTouch(); try{ HOST.changed(S.form); }catch(e){} }

const $ = id => document.getElementById(id);
const status = (msg, bad) => { const el=$("status"); el.textContent = msg||""; el.parentNode.classList.toggle("bad", !!bad); };
const num = v => { const n = parseFloat(String(v||"").replace(/[^\d.]/g,"")); return isNaN(n) ? null : n; };

/* ---------- form binding ---------- */
function loadForm(){
  document.querySelectorAll("[data-k]").forEach(el=>{
    const v = S.form[el.dataset.k];
    if(el.type==="checkbox") el.checked = !!v; else el.value = v==null ? "" : v;
  });
  renderEvidence(); renderIssues(); renderCaseLaw(); renderChecks();
  $("startNote").textContent = S.isExample ? "You are looking at the fictional example. It is not saved. Open Cases to start your own." : ""; $("exBanner").hidden=!S.isExample;
}
document.querySelectorAll("[data-k]").forEach(el=>{
  const h = ()=>{ S.form[el.dataset.k] = el.type==="checkbox" ? el.checked : el.value; save(); renderChecks(); };
  el.addEventListener("input", h); el.addEventListener("change", h);
});

function mkField(label, el, full){
  const f=document.createElement("div"); f.className="field"+(full?" full":"");
  const l=document.createElement("label"); l.textContent=label; l.htmlFor=el.id;
  f.appendChild(l); f.appendChild(el); return f;
}
function mkInput(id, val, onv, tag, rows){
  const el=document.createElement(tag||"input"); el.id=id;
  if(!tag) el.type="text"; el.dir="auto"; el.value=val||"";
  if(rows) el.style.minHeight=rows+"px";
  el.addEventListener("input",()=>{ onv(el.value); save(); renderChecks(); }); return el;
}
function mkSelect(id, opts, val, onv){
  const el=document.createElement("select"); el.id=id;
  opts.forEach(o=>{ const op=document.createElement("option"); op.value=o[0]; op.textContent=o[1]; el.appendChild(op); });
  if(val && !opts.some(o=>o[0]===val)){ const op=document.createElement("option"); op.value=val; op.textContent=val; el.appendChild(op); }
  el.value=val||opts[0][0]; el.addEventListener("change",()=>{ onv(el.value); save(); renderChecks(); }); return el;
}
const isWitness = ev => /witness|affidavit|expert/i.test(ev.kind||"") || !!(ev.cross||"").trim();
function moveBtns(arr, i, rerender, what){
  const box=document.createElement("span"); box.className="mv";
  [["↑",-1,"Move "+what+" "+(i+1)+" up"],["↓",1,"Move "+what+" "+(i+1)+" down"]].forEach(([t,d,a])=>{
    const b=document.createElement("button"); b.type="button"; b.className="btn ghost small"; b.textContent=t; b.setAttribute("aria-label",a);
    const j=i+d; b.disabled = j<0 || j>=arr.length;
    b.onclick=()=>{ const x=arr[i]; arr[i]=arr[j]; arr[j]=x; save(); rerender(); renderChecks(); };
    box.appendChild(b);
  });
  return box;
}
const EVKINDS = ["Document","Official or business record (s.347)","Witness, oral testimony (s.202)","Witness statement (s.325)","Affidavit (s.335)","Hearsay evidence (s.342)","Expert report (s.350)","Admission","Other"].map(k=>[k,k]);
function renderEvidence(){
  const list=$("evList"); list.textContent="";
  S.form.evidence.forEach((ev,i)=>{
    const row=document.createElement("div"); row.className="row ev";
    const top=document.createElement("div"); top.className="top full";
    const lb=document.createElement("span"); lb.className="lbl"; lb.textContent="Evidence "+(i+1); top.appendChild(lb);
    top.appendChild(moveBtns(S.form.evidence, i, renderEvidence, "evidence"));
    const rm=document.createElement("button"); rm.className="btn ghost small"; rm.textContent="Remove"; rm.setAttribute("aria-label","Remove evidence "+(i+1));
    rm.onclick=()=>{ S.form.evidence.splice(i,1); if(!S.form.evidence.length) S.form.evidence.push(blankEv()); save(); renderEvidence(); renderChecks(); };
    top.appendChild(rm); row.appendChild(top);
    row.appendChild(mkField("Produced by", mkSelect("evp"+i,[["Claimant","Claimant"],["Respondent","Respondent"],["Court","Court"]],ev.party,v=>ev.party=v)));
    row.appendChild(mkField("Kind", mkSelect("evk"+i,EVKINDS,ev.kind,v=>{ ev.kind=v; crossF.hidden=!isWitness(ev); })));
    row.appendChild(mkField("What it is", mkInput("evt"+i,ev.title,v=>ev.title=v)));
    row.appendChild(mkField("Reference (for the footnote and annex)", mkInput("evr"+i,ev.ref,v=>ev.ref=v)));
    row.appendChild(mkField("What it says or shows", mkInput("evs"+i,ev.summary,v=>ev.summary=v,"textarea",60), true));
    const crossF=mkField("Cross-examination / re-examination", mkInput("evc"+i,ev.cross,v=>ev.cross=v,"textarea",44), true);
    crossF.hidden=!isWitness(ev); row.appendChild(crossF);
    list.appendChild(row);
  });
}
function renderIssues(){
  const list=$("issList"); list.textContent="";
  S.form.issues.forEach((it,i)=>{
    const row=document.createElement("div"); row.className="row iss";
    const top=document.createElement("div"); top.className="top full";
    const lb=document.createElement("span"); lb.className="lbl"; lb.textContent="Question "+(i+1); top.appendChild(lb);
    top.appendChild(moveBtns(S.form.issues, i, renderIssues, "question"));
    const rm=document.createElement("button"); rm.className="btn ghost small"; rm.textContent="Remove"; rm.setAttribute("aria-label","Remove question "+(i+1));
    rm.onclick=()=>{ S.form.issues.splice(i,1); if(!S.form.issues.length) S.form.issues.push(blankIss()); save(); renderIssues(); renderChecks(); };
    top.appendChild(rm); row.appendChild(top);
    row.appendChild(mkField("The question to decide", mkInput("isq"+i,it.q,v=>it.q=v)));
    row.appendChild(mkField("Type", mkSelect("isk"+i,[["fact","Question of fact"],["evidence","Question on the evidence (admissible? what weight?)"],["law","Question of law"]],it.kind,v=>it.kind=v)));
    row.appendChild(mkField("Your finding", mkInput("isf"+i,it.finding,v=>it.finding=v,"textarea",50), true));
    row.appendChild(mkField("Your reasons: which evidence you accept or reject, and why", mkInput("isr"+i,it.reasons,v=>it.reasons=v,"textarea",90), true));
    list.appendChild(row);
  });
}
$("addEv").onclick=()=>{ S.form.evidence.push(blankEv()); save(); renderEvidence(); };
$("addIss").onclick=()=>{ S.form.issues.push(blankIss()); save(); renderIssues(); renderChecks(); };


/* ---------- checks against the Act ---------- */
function missing(){
  const f=S.form, m=[];
  if(!f.claimType.trim()) m.push("the kind of claim (box 01)");
  if(!f.claimSummary.trim()) m.push("the summary of the claim (box 02)");
  if(!f.claimFacts.trim()) m.push("the facts relied on (box 02)");
  if(!f.remedy.trim()) m.push("the relief sought (box 02)");
  if(f.decidedBy==="trial" && !(f.defAdmitted+f.defDenied+f.defProof).trim()) m.push("the defence (box 03)");
  if(!f.issues.some(x=>x.q.trim() && x.finding.trim())) m.push("at least one question with your finding (box 07)");
  if(!num(f.payAmount) && !f.otherOrders.trim()) m.push("the orders (box 09): a payment order or other orders");
  return m;
}
function warnings(){
  const f=S.form, w=[];
  const claimed=num(f.amountClaimed), awarded=num(f.payAmount), admitted=num(f.admittedAmount);
  if(claimed!=null && awarded!=null && awarded>claimed) w.push("s.39: the amount ordered ("+f.payAmount+") is more than the amount claimed ("+f.amountClaimed+"). The Court cannot give more than was asked.");
  if(admitted!=null && awarded!=null && awarded<admitted) w.push("s.39: the amount ordered is less than the amount the Respondent admitted ("+f.admittedAmount+").");
  if(f.outcome==="dismissed" && awarded) w.push("The claim is marked dismissed, but a payment is ordered.");
  if(f.outcome==="full" && claimed!=null && awarded!=null && awarded<claimed) w.push("The claim is marked as succeeding in full, but less than the amount claimed is ordered.");
  if(awarded){
    if(!f.payStart.trim()) w.push("s.262(a)(4): the date payment starts is missing.");
    if(!f.payEnd.trim()) w.push("s.262(a)(5): the date payment must be completed is missing (default 14 days, s.264(a)).");
    if(f.instalments && (!f.instAmount.trim() || !f.instDates.trim())) w.push("s.262(b): instalments need the amount of each and the date each is due.");
    if(f.instalments){ const ia=num(f.instAmount), cnt=(f.instDates.match(/(\d+)\s*(monthly|instal|month)/i)||[])[1];
      if(ia && cnt && Math.abs(ia*Number(cnt)-awarded)>0.5) w.push("The instalments ("+cnt+" × "+f.instAmount+") do not add up to the total ordered ("+f.payAmount+")."); }
  }
  if(f.interestOrder.trim() && !f.interestClaimed.trim()) w.push("s.39: interest is ordered but none was claimed.");
  if(f.costsOrder.trim() && !/no order/i.test(f.costsOrder) && !f.costsClaimed) w.push("Costs are ordered but box 02 says costs were not asked for.");
  f.issues.forEach((x,i)=>{ if(x.q.trim() && (!x.finding.trim() || !x.reasons.trim())) w.push("s.265: question "+(i+1)+" needs both a finding and reasons."); });
  if(f.counterclaim.trim() && !f.counterOutcome.trim()) w.push("A counterclaim was made but its outcome is not stated (box 09).");
  return w.concat(precWarnings(f));
}
const SECS=[["01","Parties"],["02","Claim"],["03","Defence"],["04","Reply"],["05","Course"],["06","Evidence"],["07","Issues"],["08","Law"],["09","Orders"],["10","Style"]];
function secOf(m){ return /box 01/.test(m)?"01":/box 02/.test(m)?"02":/box 03/.test(m)?"03":/box 07/.test(m)?"07":/box 09/.test(m)?"09":""; }
function secFilled(id){
  const f=S.form;
  if(id==="06") return f.evidence.some(e=>(e.title+e.summary).trim());
  if(id==="07") return f.issues.some(x=>(x.q+x.finding).trim());
  if(id==="cl") return (f.cases||[]).length>0;
  const card=$(id==="cl"?"clCard":"sec-"+id); if(!card) return false;
  const skip={claimant:1,respondent:1,payer:1,payee:1,closing:1,voice:1,decidedBy:1,outcome:1};
  return [...card.querySelectorAll("[data-k]")].some(el=>!skip[el.dataset.k] && (el.type==="checkbox"?el.checked:String(el.value||"").trim()));
}
let curSec="01";
function renderSteps(){
  const box=$("stepsIn"); if(!box) return; box.textContent="";
  const miss=new Set(missing().map(secOf));
  const all=document.createElement("button"); all.type="button"; all.className="step"+(secMode==="all"?" cur":"");
  all.textContent="All sections"; all.title="Show the whole form on one page"; all.onclick=()=>{ secMode="all"; saveSecMode(); applySecMode(); renderSteps(); };
  SECS.forEach(([id,name])=>{
    const b=document.createElement("button"); b.type="button";
    b.className="step"+(miss.has(id)?" miss":(secFilled(id)?" done":""))+(secMode!=="all"&&curSec===id?" cur":"");
    b.innerHTML='<span class="dot"></span>'+(id==="cl"?"":"<b>"+id+"</b>")+"<span></span>";
    b.lastChild.textContent=name;
    b.title = miss.has(id) ? "Something required is still missing here" : (secFilled(id) ? "Filled in" : "Empty");
    b.onclick=()=>goSec(id);
    box.appendChild(b);
  });
  box.appendChild(all);
  const m=missing(), r=$("ready");
  if(r){
    r.className="ready "+(m.length?"no":"ok");
    r.textContent = m.length ? m.length+" still needed" : "Case file complete";
    r.title = m.length ? "Still needed: "+m.join("; ")+". Click to go to the first." : "Everything required is filled in.";
    r.onclick = m.length ? ()=>goSec(secOf(m[0])||"01") : null;
  }
}
let secMode="one"; try{ secMode = localStorage.getItem("judgement-desk-secmode")==="all" ? "all" : "one"; }catch(e){}
function saveSecMode(){ try{ localStorage.setItem("judgement-desk-secmode", secMode); }catch(e){} }
const secCard = id => $(id==="cl"?"clCard":"sec-"+id);
function applySecMode(){
  SECS.forEach(([id])=>{ const c=secCard(id); if(c) c.hidden = secMode!=="all" && id!==curSec; });
  document.querySelectorAll(".secnav").forEach(n=>n.hidden = secMode==="all");
  const cb=$("checksBox"); if(cb && secMode!=="all") cb.dataset.one="1";
}
function goSec(id){
  show("in"); secMode = secMode==="all" ? "all" : "one"; curSec=id; applySecMode(); renderSteps();
  const el=secCard(id);
  if(secMode==="all"){ if(el) try{ el.scrollIntoView({block:"start"}); }catch(e){} }
  else { try{ window.scrollTo(0,0); }catch(e){} try{ $("steps").scrollIntoView({block:"start"}); }catch(e){} }
}
function addSecNav(){
  SECS.forEach(([id,name],i)=>{
    const c=secCard(id); if(!c || c.querySelector(".secnav")) return;
    const n=document.createElement("div"); n.className="secnav";
    const prev=SECS[i-1], next=SECS[i+1];
    const a=document.createElement("button"); a.type="button"; a.className="btn small"; a.textContent = prev ? "← "+prev[1] : ""; a.hidden=!prev; if(prev) a.onclick=()=>goSec(prev[0]);
    const b=document.createElement("button"); b.type="button"; b.className="btn small primary"; b.textContent = next ? next[1]+" →" : "Next: precedents →";
    b.onclick = next ? ()=>goSec(next[0]) : ()=>{ const m=missing(); if(m.length) goSec(secOf(m[0])||"01"); else { show("cl"); status("Case file complete. Next: find the precedents for your questions."); } };
    n.appendChild(a); n.appendChild(b); c.appendChild(n);
  });
}
if("IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>{ if(secMode!=="all") return; es.forEach(e=>{ if(e.isIntersecting){ const id=e.target.id==="clCard"?"cl":e.target.id.slice(4); if(id!==curSec){ curSec=id; renderSteps(); const c=document.querySelector(".step.cur"); if(c) c.scrollIntoView({block:"nearest",inline:"nearest"}); } } }); },{rootMargin:"-30% 0px -60% 0px"});
  document.querySelectorAll("#view-in .card[id]").forEach(c=>io.observe(c));
}
function renderChecks(){
  renderSteps(); renderNav();
  const w=warnings(), box=$("checksBox"), ul=$("checksList"); ul.textContent="";
  w.forEach(t=>{ const li=document.createElement("li"); li.textContent=t; ul.appendChild(li); });
  box.hidden=!w.length;
}


/* ---------- precedents: matched by legal question, confirmed against the judgment ---------- */
const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; };
const btn=(label,cls,fn)=>{ const b=el("button","btn "+(cls||""),label); b.type="button"; b.onclick=()=>fn(b); return b; };
let clLoaded=false, LIBMETA=null;
const clFind = id => CASELAW.find(c=>c.id===id);
const clLabel = c => [c.cite,c.no].filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i).join(" · ");
const clHay = c => c._hay || (c._hay=(c.cite+" "+c.no+" "+(c.parties||"")+" "+(c.t||[]).join(" ")+" "+(c.outcome||"")+" "+(c.question||"")+" "+(c.facts||"")+" "+(c.hn||[]).map(x=>x[1]).join(" ")).toLowerCase());
const courtName = c => c.court==="SC" ? "Supreme Court" : "High Court";
const qList = f => (f.issues||[]).map((x,i)=>({x,i})).filter(o=>o.x.q.trim());
const precOf = f => { if(!Array.isArray(f.prec)) f.prec=[]; return f.prec; };
/* a confirmed precedent, joined to its library record (or to what the magistrate typed for a case outside the library) */
/* later treatment: "bad" overruled or set aside, "part" partly varied, "doubt" history unclear, "pending" appeal pending */
function laterKind(c){
  const s=String((c&&c.later)||"");
  if(!c) return "";
  if(c.status==="setaside") return "bad";
  if(/^prior\b/i.test(s)) return "";
  if(/partly|partially|in part|varied by/i.test(s)) return "part";
  if(/inconsistent|conflict|contradict|unclear/i.test(s)) return /set aside|overturn|overrul|annul|revers|stayed|suspended/i.test(s)?"doubt":/pending|under appeal|being heard|leave to appeal granted|granted leave/i.test(s)?"pending":"";
  if(/set aside|overturn|overrul|annul|revers/i.test(s)) return "bad";
  if(/appeal pending|pending appeal|leave to appeal granted|under appeal|being heard/i.test(s)) return "pending";
  return "";
}
const LATER_MSG={bad:"overruled or set aside by a later judgment. Do not rely on it; check its later history.",part:"partly varied by a later judgment. Check which part before relying on it.",doubt:"its later history is unclear. Check it on Saeed Lex before relying on it.",pending:"an appeal against it is pending in the Supreme Court."};
const LATER_PILL={bad:"Overruled or set aside",part:"Partly varied",doubt:"Later history unclear",pending:"Appeal pending"};
function precWarnings(f){ const w=[]; precOf(f).filter(inUse).forEach(p=>{ const c=precFull(p), k=laterKind(c); if(k&&k!=="pending") w.push("Precedent "+clLabel(c)+": "+LATER_MSG[k]); }); return w; }
function precFull(p){ const c=(p.id&&clFind(p.id))||p.own||{}; return Object.assign({court:"SC",cite:"",no:"",parties:"",hn:[],t:[]},c,{p}); }
const inUse = p => p.confirmed || p.auto;
const clSelected = () => precOf(S.form).filter(inUse).map(precFull).filter(c=>c.no||c.cite);

const idfCache={};
function idf(term){ if(idfCache[term]!=null) return idfCache[term]; let n=0; CASELAW.forEach(c=>{ if(clHay(c).includes(term)) n++; }); return idfCache[term]=Math.log(1+(CASELAW.length+1)/(n+0.5)); }
function libSearch(terms, topics, limit){
  terms=[...new Set((terms||[]).map(t=>String(t).toLowerCase().trim()).filter(t=>t.length>2))];
  const tp=new Set(topics||[]);
  return CASELAW.filter(c=>laterKind(c)!=="bad").map(c=>{
    const hay=clHay(c); let s=0, hits=0;
    terms.forEach(t=>{ if(hay.includes(t)){ s+=idf(t); hits++; } });
    if(hits && (c.t||[]).some(t=>tp.has(t))) s+=2;
    if(c.court==="SC") s*=1.15;
    return {c,s,hits};
  }).filter(x=>x.hits>=Math.min(2,terms.length)).sort((a,b)=>b.s-a.s).slice(0,limit||30).map(x=>x.c);
}
function caseBrief(f){
  return ["Kind of claim: "+f.claimType,"Claim: "+f.claimSummary,"Facts relied on: "+f.claimFacts,"Relief sought: "+f.remedy,
    "Defence, admitted: "+(f.defAdmitted||"-"),"Defence, denied and the Respondent's version: "+(f.defDenied||"-"),"Counterclaim / set-off: "+((f.counterclaim||"")+" "+(f.setOff||"")).trim()||"-"].join("\n");
}
function candText(c){
  return "ID "+c.id+" | "+courtName(c)+" | "+clLabel(c)+" | "+(c.date||"")+"\n  Subject: "+(c.t||[]).join(", ")+"\n  What the case was and how it ended: "+(c.outcome||"-")+(c.later?"\n  Later history: "+c.later:"")+
    "\n  Principles noted:\n"+(c.hn||[]).map((x,i)=>"    ["+i+"]"+(x[0]?" (para "+x[0]+")":"")+" "+x[1]).join("\n");
}
let matching=false, matchCtl=null;
async function runMatch(){
  const f=S.form, qs=qList(f);
  if(!qs.length){ status("Write your questions in box 07 first.", true); goSec("07"); return; }
  if(!clLoaded||!CASELAW.length){ status("The case-law library has not loaded yet. Try again in a moment.", true); return; }
  const sample=await samplePromise; if(!sample){ status("Matching needs this page open in Claude.", true); return; }
  matching=true; matchCtl=new AbortController(); renderPrec();
  const prog=m=>{ status(m); const p=$("precProg"); if(p) p.textContent=m; };
  try{
    prog("Reading your questions…");
    const plan=await sample.json(
      "You help a magistrate of a Maldivian magistrate court find binding precedent in a library of English notes on Supreme Court and High Court civil judgments. The case information may be in Dhivehi or English.\n"+
      "For EACH numbered question: (1) restate in one English sentence the precise LEGAL question the court must answer (the rule or doctrine in dispute, not the story); a pure question of fact that turns only on which witness or document is believed has no legal question beyond burden and weight of evidence, so say that. (2) give 10 to 16 English search terms, lower case, single words or two-word phrases, as they would appear in an English headnote on that legal question (doctrines, remedies, kinds of document or transaction, procedural steps); no party names, no generic words like 'case' or 'court'. (3) pick up to 3 topics from: "+CL_TOPICS.join("; ")+".\n"+
      "Reply with only a JSON array: [{\"q\":1,\"issue\":\"...\",\"terms\":[\"...\"],\"topics\":[\"...\"]}]\n\n=== CASE ===\n"+caseBrief(f)+"\n\n=== QUESTIONS ===\n"+
      qs.map((o,n)=>"Q"+(n+1)+" ("+o.x.kind+"): "+o.x.q+"\n   Magistrate's finding: "+o.x.finding+"\n   Reasons: "+o.x.reasons).join("\n"),
      {modelTier:"default",cache:false,signal:matchCtl.signal});
    const run={at:Date.now(),q:{}};
    for(let n=0;n<qs.length;n++){
      const o=qs[n], pl=(Array.isArray(plan)?plan:[]).find(x=>Number(x.q)===n+1)||{};
      const cands=libSearch((pl.terms||[]).concat(String(pl.issue||"").toLowerCase().split(/[^a-z]+/).filter(w=>w.length>5)), pl.topics, 28);
      prog("Question "+(n+1)+" of "+qs.length+": comparing "+cands.length+" judgments with your case…");
      let picks=[];
      if(cands.length){
        picks=await sample.json(
          "You are a careful Maldivian appellate lawyer screening precedents for a magistrate of the B. Eydhafushi Magistrate Court, who is bound by the ratio of Supreme Court and High Court decisions (Constitution art. 143(d)).\n\n"+
          "THE TEST. A judgment is ON POINT only if the higher court decided the SAME legal question that the magistrate must decide (the same rule, doctrine or procedural point in dispute), in circumstances materially comparable, so that its ratio would bind or directly guide the answer here. Sharing a subject (both are debt cases, both mention evidence, both involve a lease), a statute or a word is NOT enough. A general remark made in passing is not a ratio.\n"+
          "The notes below are AI-written summaries of each judgment, not its text. Judge relevance from them, and add nothing they do not say. Where two judgments decide the same point, prefer the Supreme Court and the more recent. A WRONG PRECEDENT IS WORSE THAN NONE: if no candidate meets the test, reply []. Select at most 3.\n\n"+
          "Reply with only a JSON array. Each item: {\"id\":\"the candidate's ID\",\"principle\":the number in square brackets of the one principle relied on,\"proposition\":\"what the court held on this point, in one or two English sentences, faithful to the note and no wider\",\"fit\":\"why it is the same legal question as the magistrate's, naming the comparable facts of both cases\",\"differences\":\"material differences in facts, law or procedure that the magistrate should weigh, or 'None apparent from the summary'\",\"strength\":\"direct\" or \"analogous\"}\n\n"+
          "=== THE MAGISTRATE'S CASE ===\n"+caseBrief(f)+"\n\n=== THE QUESTION TO BE DECIDED ===\n"+o.x.q+"\nLegal question: "+(pl.issue||"-")+"\nMagistrate's finding: "+o.x.finding+"\nReasons: "+o.x.reasons+
          "\n\n=== CANDIDATE JUDGMENTS ===\n"+cands.map(candText).join("\n\n"),
          {modelTier:"complex",cache:false,signal:matchCtl.signal});
      }
      const prec=precOf(f);
      f.prec=prec.filter(p=>!(p.qi===o.i && p.src==="match" && !p.confirmed && !p.kept));
      (Array.isArray(picks)?picks:[]).slice(0,3).forEach(pk=>{
        const c=clFind(String(pk.id||"")); if(!c || laterKind(c)==="bad") return;
        if(f.prec.some(p=>p.qi===o.i && p.id===c.id)) return;
        const h=(c.hn||[])[Number(pk.principle)]||null;
        f.prec.push({id:c.id,qi:o.i,src:"match",prop:String(pk.proposition||"").trim(),fit:String(pk.fit||"").trim(),diff:String(pk.differences||"").trim(),strength:pk.strength==="direct"?"direct":"analogous",
          note:h?h[1]:"",para:h&&h[0]?String(h[0]):"",text:"",confirmed:false,auto:pk.strength==="direct"&&!laterKind(c)});
      });
      run.q[o.i]={issue:String(pl.issue||""),seen:cands.length};
      f.matchRun=run; save(); renderPrec();
    }
    const n=f.prec.filter(inUse).length, m=f.prec.length-n;
    status(n||m ? n+" precedent"+(n===1?"":"s")+" on the same legal question will be used automatically"+(m?"; "+m+" similar one"+(m===1?" is":"s are")+" shown for you to decide":"")+"." : "No judgment in the library decides these questions.");
    markOutlineStale();
  }catch(e){ status(e&&e.code==="cancelled"?"Matching stopped.":errText(e), !(e&&e.code==="cancelled")); }
  matching=false; renderPrec(); renderNav();
}
function precCard(p){
  const c=precFull(p), f=S.form;
  const card=el("div","pcard"+(p.confirmed?" ok":""));
  const head=el("div","pc-head");
  head.appendChild(el("span","court "+(c.court==="SC"?"sc":"hc"),courtName(c)));
  head.appendChild(el("span","cite",clLabel(c)+(c.date?" · "+c.date:"")));
  if(p.src==="match") head.appendChild(el("span","pill "+(p.strength==="direct"?"good":"mid"),p.strength==="direct"?"Same legal question":"Similar question"));
  if(p.confirmed) head.appendChild(el("span","pill good","Read and confirmed by you")); else if(p.auto) head.appendChild(el("span","pill mid","In use, from the summary")); else head.appendChild(el("span","pill bad","Not used"));
  card.appendChild(head);
  if(c.parties){ const pt=el("div","parties",c.parties); pt.lang="dv"; pt.dir="rtl"; card.appendChild(pt); }
  { const k=laterKind(c); if(k&&k!=="pending") card.appendChild(el("div","warnline",(k==="bad"&&c.status==="setaside"?"Set aside on appeal. Do not rely on it.":"Later treatment: "+LATER_MSG[k]))); }
  if(c.later) card.appendChild(el("div","meta","Later history: "+c.later));
  const dl=el("dl","kv");
  const kv=(k,v)=>{ if(!v) return; dl.appendChild(el("dt",null,k)); dl.appendChild(el("dd",null,v)); };
  kv("Why it may fit your case",p.fit); kv("How it differs",p.diff); if((c.hn||[]).some(x=>/\b(Act|Law No|s\.\s?\d|section|art\.)/i.test(x[1]))) kv("Law the summary mentions",(c.hn||[]).filter(x=>/\b(Act|Law No|s\.\s?\d|section|art\.)/i.test(x[1])).map(x=>x[1]).join(" ").slice(0,400)); kv("Summary note relied on",p.note?(p.note+" (AI-written summary on Saeed Lex, not the judgment)"):"");
  card.appendChild(dl);
  const links=el("div","links");
  [["Read the judgment on Saeed Lex",c.url],["Official PDF",c.pdf]].filter(x=>x[1]).forEach(([t,h])=>{ const a=el("a",null,t+" ↗"); a.href=h; a.target="_blank"; a.rel="noopener"; links.appendChild(a); });
  if(links.childNodes.length) card.appendChild(links);
  const g=el("div","grid");
  const mk=(label,key,tag,hint,ph)=>{
    const id="pr_"+key+"_"+f.prec.indexOf(p), inp=el(tag); inp.id=id; inp.dir="auto"; if(tag==="input") inp.type="text"; inp.value=p[key]||""; if(ph) inp.placeholder=ph;
    inp.addEventListener("input",()=>{ p[key]=inp.value; if(key!=="text" && p.confirmed && !String(p.prop).trim()) p.confirmed=false; save(); });
    const fld=el("div","field"+(tag==="textarea"?" full":"")); const l=el("label",null,label); l.htmlFor=id; fld.appendChild(l); fld.appendChild(inp); if(hint) fld.appendChild(el("span","hint",hint)); g.appendChild(fld); return inp;
  };
  mk("What the court held (the only thing the draft may cite it for)","prop","textarea","Correct this against the judgment. Keep it no wider than what the court decided.");
  const para=mk("Paragraph number(s) in the judgment","para","input","The paragraph you read and rely on","e.g. 28, or 14–15");
  mk("The paragraph in the court's own words (optional)","text","textarea","Paste it from the judgment. Only pasted words can be quoted; without them the draft paraphrases.").classList.add("thaana");
  card.appendChild(g);
  const msg=el("div","warnline"); msg.hidden=true; card.appendChild(msg);
  const act=el("div","pc-act");
  act.appendChild(btn(p.confirmed?"Confirmed. Undo":"I have read the paragraph: confirm","small",()=>{
    if(!p.confirmed){
      if(!String(p.prop||"").trim()){ msg.textContent="Write what the court held before confirming."; msg.hidden=false; return; }
      if(!String(p.para||"").trim()){ msg.textContent="Enter the paragraph number you read in the judgment. This is what keeps a wrong precedent out of the draft."; msg.hidden=false; para.focus(); return; }
    }
    p.confirmed=!p.confirmed; save(); renderPrec(); renderNav(); markOutlineStale();
  }));
  if(!p.confirmed) act.appendChild(btn(p.auto?"Do not use":"Use this one","small",()=>{ p.auto=!p.auto; p.kept=true; save(); renderPrec(); renderNav(); markOutlineStale(); }));
  act.appendChild(btn("Remove","small ghost",()=>{ f.prec=f.prec.filter(x=>x!==p); save(); renderPrec(); renderNav(); markOutlineStale(); }));
  card.appendChild(act);
  return card;
}
function renderPrec(){
  const box=$("precBody"); if(!box) return; box.textContent="";
  const f=S.form, qs=qList(f), prec=precOf(f);
  $("precRun").disabled=matching; $("precRun").textContent=matching?"Matching…":(f.matchRun?"Match again":"Find precedents for my questions");
  $("precStop").hidden=!matching;
  const prog=$("precProg"); prog.textContent = matching ? prog.textContent : (f.matchRun ? "Last matched "+fmtWhen(f.matchRun.at)+". Matching again replaces unconfirmed suggestions and keeps what you confirmed." : "");
  $("precLib").textContent = clLoaded ? "Library: "+CASELAW.length+" civil judgments ("+CASELAW.filter(c=>c.court==="SC").length+" Supreme Court, "+CASELAW.filter(c=>c.court==="HC").length+" High Court)"+(LIBMETA&&LIBMETA.checked?"; last checked against Saeed Lex "+LIBMETA.checked:"")+"." : "Loading the library…";
  if(!qs.length){ box.appendChild(el("div","empty","Your questions in box 07 decide which precedents matter. Write them first.")); return; }
  qs.forEach((o,n)=>{
    const sec=el("section","qblock");
    const h=el("h3"); h.appendChild(el("span","qn","Question "+(n+1))); const qt=el("span","qt",o.x.q); qt.dir="auto"; h.appendChild(qt); sec.appendChild(h);
    const info=f.matchRun&&f.matchRun.q&&f.matchRun.q[o.i];
    if(info&&info.issue) sec.appendChild(el("p","issue","Legal question: "+info.issue));
    const mine=prec.filter(p=>p.qi===o.i);
    mine.forEach(p=>sec.appendChild(precCard(p)));
    if(!mine.length) sec.appendChild(el("div","none", info ? "No judgment in the library decides this question ("+info.seen+" compared). The draft will cite no precedent here. That is the correct result when nothing is on point." : "Not matched yet."));
    const add=el("div","pc-act");
    add.appendChild(btn("Search the library for this question","small",()=>{ libFor=o.i; show("lib"); renderLib(); $("libQ").focus(); }));
    add.appendChild(btn("Add a judgment that is not in the library","small ghost",()=>{ f.prec.push({id:"",own:{court:"SC",cite:"",no:"",parties:"",url:"",pdf:""},qi:o.i,src:"manual",prop:"",fit:"",diff:"",para:"",text:"",confirmed:false,editOwn:true}); save(); renderPrec(); }));
    sec.appendChild(add);
    mine.filter(p=>p.own&&p.editOwn).forEach(p=>{
      const g=el("div","grid ownbox"); const cardIdx=f.prec.indexOf(p);
      [["Court","court"],["Citation or case number","no"],["Parties","parties"]].forEach(([l,k])=>{
        const id="own_"+k+"_"+cardIdx; let inp;
        if(k==="court"){ inp=el("select"); [["SC","Supreme Court"],["HC","High Court"]].forEach(([v,t])=>{ const op=el("option",null,t); op.value=v; inp.appendChild(op); }); inp.value=p.own.court; }
        else { inp=el("input"); inp.type="text"; inp.dir="auto"; inp.value=p.own[k]||""; }
        inp.id=id; inp.addEventListener(k==="court"?"change":"input",()=>{ p.own[k]=inp.value; save(); });
        const fld=el("div","field"); const lb=el("label",null,l); lb.htmlFor=id; fld.appendChild(lb); fld.appendChild(inp); g.appendChild(fld);
      });
      sec.insertBefore(g, add);
    });
    box.appendChild(sec);
  });
}
const renderCaseLaw = renderPrec;
function fmtWhen(t){ const d=new Date(t), p=n=>String(n).padStart(2,"0"); return p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()+" "+p(d.getHours())+":"+p(d.getMinutes()); }

/* library view: search everything, add a judgment to a question by hand */
let libFor=-1, libQ="", libCourt="", libShow=20;
function renderLib(){
  const list=$("libList"); if(!list) return; list.textContent="";
  const qs=qList(S.form), sel=$("libForSel"); sel.textContent="";
  qs.forEach((o,n)=>{ const op=el("option",null,"Question "+(n+1)+": "+o.x.q.slice(0,70)); op.value=o.i; sel.appendChild(op); });
  if(qs.length){ if(!qs.some(o=>o.i===libFor)) libFor=qs[0].i; sel.value=libFor; }
  $("libForBox").hidden=!qs.length;
  $("libMeta").textContent = clLoaded ? CASELAW.length+" civil judgments within magistrate court jurisdiction, from saeedlex.com."+(LIBMETA&&LIBMETA.checked?" Last checked "+LIBMETA.checked+(LIBMETA.through?" (judgments to "+LIBMETA.through+")":"")+".":"")+" New judgments are added each week." : "Loading…";
  if(!clLoaded) return;
  const words=libQ.toLowerCase().split(/\s+/).filter(Boolean);
  let res=CASELAW.filter(c=>(!libCourt||c.court===libCourt) && words.every(w=>clHay(c).includes(w)));
  $("libCount").textContent=res.length+" shown";
  if(!res.length) list.appendChild(el("div","empty","Nothing matches. Try an English legal term, a case number or a party's name."));
  res.slice(0,libShow).forEach(c=>{
    const card=el("div","pcard");
    const head=el("div","pc-head"); head.appendChild(el("span","court "+(c.court==="SC"?"sc":"hc"),courtName(c))); head.appendChild(el("span","cite",clLabel(c)+(c.date?" · "+c.date:"")));
    { const k=laterKind(c); if(k) head.appendChild(el("span","pill "+(k==="bad"?"bad":"mid"),c.status==="setaside"?"Set aside on appeal":LATER_PILL[k])); } card.appendChild(head);
    if(c.parties){ const pt=el("div","parties",c.parties); pt.lang="dv"; pt.dir="rtl"; card.appendChild(pt); }
    card.appendChild(el("div","meta",(c.t||[]).join(" · ")));
    if(c.outcome) card.appendChild(el("p","outcome",c.outcome));
    const d=el("details"); d.appendChild(el("summary",null,(c.hn||[]).length+" principle"+((c.hn||[]).length===1?"":"s")+" noted (AI-written summary, not the judgment)"));
    const ol=el("ol"); (c.hn||[]).forEach((x,i)=>{ const li=el("li",null,(x[0]?"Para "+x[0]+": ":"")+x[1]); if(qs.length && laterKind(c)!=="bad"){ li.appendChild(document.createTextNode(" ")); li.appendChild(btn("Use this","small",()=>{
      const f=S.form; precOf(f); if(f.prec.some(p=>p.qi===libFor&&p.id===c.id)){ status("That judgment is already listed under this question."); return; }
      f.prec.push({id:c.id,qi:libFor,src:"manual",prop:x[1],fit:"",diff:"",strength:"",note:x[1],para:x[0]?String(x[0]):"",text:"",confirmed:false}); save(); markOutlineStale(); show("cl"); status("Added. Read the paragraph in the judgment, then confirm it.");
    })); } ol.appendChild(li); });
    d.appendChild(ol); card.appendChild(d);
    const links=el("div","links"); [["Saeed Lex page",c.url],["Official PDF",c.pdf]].filter(x=>x[1]).forEach(([t,h])=>{ const a=el("a",null,t+" ↗"); a.href=h; a.target="_blank"; a.rel="noopener"; links.appendChild(a); }); card.appendChild(links);
    list.appendChild(card);
  });
  const more=$("libMore"); more.hidden=res.length<=libShow;
}
function caseLawText(f){
  const sel=clSelected();
  if(!sel.length) return "PRECEDENTS IN USE: none. Cite no Supreme Court or High Court case anywhere in the judgement.";
  const qs=qList(f);
  return "PRECEDENTS IN USE (follow the PRECEDENT rule):\n"+sel.map(c=>{
    const n=qs.findIndex(o=>o.i===c.p.qi);
    return "  - FOR "+(n>=0?"Q"+(n+1):"the question it was added to")+" ONLY: ["+courtName(c).toUpperCase()+"] "+(c.parties||"[cite by case number]")+" ("+clLabel(c).replace(" · ",", ")+"), paragraph "+(c.p.para||"[not known]")+(c.p.confirmed?" | READ AND CONFIRMED BY THE MAGISTRATE":" | NOT YET READ BY THE MAGISTRATE: taken from a summary; after its first citation add the mark [ޔަގީންކުރައްވާ: "+(c.cite||c.no)+(c.p.para?" ޕެރ. "+c.p.para:"")+"]")+
      "\n      HELD (cite it for this and nothing wider): "+c.p.prop+
      ((c.hn||[]).length?"\n      Other points noted in the summary of this judgment, including any statute it applied (context only): "+(c.hn||[]).map(x=>x[1]).join(" | ").slice(0,900):"")+
      (c.p.fit?"\n      Why it applies here: "+c.p.fit:"")+(c.p.diff&&!/^none/i.test(c.p.diff)?"\n      Difference to address: "+c.p.diff:"")+
      (String(c.p.text||"").trim()?"\n      THE COURT'S OWN WORDS (supplied by the magistrate; may be quoted exactly): «"+c.p.text.trim()+"»":"\n      The court's own words were not supplied: paraphrase, no quotation marks.");
  }).join("\n");
}
function libNormalize(d){
  if(!d||!d.id||!(d.no||d.cite)) return null;
  return {id:String(d.id),court:d.court==="SC"?"SC":"HC",cite:d.cite||"",no:d.no||d.cite||"",date:d.date||"",parties:d.parties||"",t:Array.isArray(d.t)?d.t:[],sched:d.sched||"",outcome:d.outcome||"",question:d.question||"",facts:d.facts||"",
    later:d.later||"",status:d.status||"ok",url:d.url||"",pdf:d.pdf||"",hn:(Array.isArray(d.hn)?d.hn:[]).map(x=>Array.isArray(x)?x:[String(x.p||""),String(x.t||"")])};
}
function libSort(){ CASELAW.sort((a,b)=>(a.court===b.court?0:(a.court==="SC"?-1:1)) || ((Date.parse(b.date)||0)-(Date.parse(a.date)||0))); Object.keys(idfCache).forEach(k=>delete idfCache[k]); }
fetch("civ/caselaw.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(d=>{
  CASELAW=(Array.isArray(d)?d:[]).map(libNormalize).filter(Boolean); libSort(); clLoaded=true; renderPrec(); renderLib(); renderNav();
  libFromDb();
});
/* judgments added by the weekly Saeed Lex check live in the page's database and are merged over the published file */
async function libFromDb(){
  try{
    const db=await dbP; if(!db) return;
    const snap=await withTimeout(db.collection("library_civ").get(),10000);
    let n=0; snap.docs.forEach(doc=>{ const r=libNormalize(doc.data()); if(!r) return; const i=CASELAW.findIndex(c=>c.id===r.id); if(i>=0) CASELAW[i]=r; else CASELAW.push(r); n++; });
    const m=await withTimeout(db.doc("meta/library").get(),10000); if(m.exists) LIBMETA=m.data();
    if(n) libSort(); renderPrec(); renderLib();
  }catch(e){}
}
$("precRun").onclick=runMatch;
$("precStop").onclick=()=>{ if(matchCtl) matchCtl.abort(); };
$("libQ").addEventListener("input",e=>{ libQ=e.target.value.trim(); libShow=20; renderLib(); });
$("libCourt").addEventListener("change",e=>{ libCourt=e.target.value; libShow=20; renderLib(); });
$("libForSel").addEventListener("change",e=>{ libFor=Number(e.target.value); });
$("libMore").onclick=()=>{ libShow+=20; renderLib(); };



/* ---------- the law, word for word: act.json, published beside the page, holds the Civil Procedure Act in full and checked extracts of the Judicature Act and the Evidence Act ---------- */
let LAW=null, lawLoaded=false, lawFailed=false, lwLaw="cpa", lwChap="", lwQ="", lwShow=12, lawCorpus=null;
const lawOf=k=>LAW?(LAW.find(l=>l.key===k)||null):null;
const lawSec=(k,n)=>{ const l=lawOf(k); return l?(l.byN[String(n)]||null):null; };
const lawMark=p=>p[0]?"("+p[0]+") ":p[1]?(/^[ivx]+$/.test(p[1])?p[1]+". ":"("+p[1]+") "):"";
const lawNorm=s=>String(s||"").replace(/\((?:[ހ-ޥ]|\d{1,2}|[ivx]{1,4})\)/g,"").replace(/[^ހ-ޱA-Za-z0-9]/g,"");
const lawHay=s=>s._h||(s._h=lawNorm(s.h+" "+s.p.map(p=>p[3]).join(" ")));
function lawSecText(k,n,plain){
  const l=lawOf(k), s=lawSec(k,n); if(!s) return "";
  return l.dv+" ގެ "+(s.label||(s.n+" ވަނަ މާއްދާ"))+(s.h?" ("+s.h+")":"")+(s.partial&&!plain?" [only these paragraphs are supplied]":"")+"\n"+s.p.map(p=>"  ".repeat(p[2]||0)+lawMark(p)+p[3]).join("\n");
}
/* section numbers named in a piece of text, each given to the law named nearest before it (the Civil Procedure Act when none is named) */
const LAW_CPA=/civil procedure|32\/2021|މަދަނީ އިޖުރާއަތު/gi, LAW_EA=/evidence act|11\/2022|ހެއްކާބެހޭ ޤާނޫނު/gi,
  LAW_OTHER=/contract act|land act|companies act|judicature act|interpretation act|constitution|\bart\.\s?\d|4\/91|22\/2010|1\/2002|10\/96|4\/2011|ކޮންޓްރެކްޓާބެހޭ|ކޯޓުތަކުގެ ޤާނޫނު|ޤާނޫނުއަސާސީ|ބިމާބެހޭ ޤާނޫނު|ކުންފުންޏާބެހޭ/gi;
function lawNums(t){
  const out=[]; t=String(t||"");
  const last=(re,w)=>{ let i=-1, m; re.lastIndex=0; while((m=re.exec(w))) i=m.index; return i; };
  const put=(idx,a,b)=>{ const w=t.slice(Math.max(0,idx-90),idx), c=last(LAW_CPA,w), e=last(LAW_EA,w), o=last(LAW_OTHER,w);
    if(o>c&&o>e) return; const key=e>c?"ea":"cpa"; for(let i=a;i<=b;i++) out.push([key,i]); };
  let m; const r1=/\b(?:ss?\.|sections?)\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?/gi;
  while((m=r1.exec(t))){ const a=Number(m[1]); let b=m[2]?Number(m[2]):a; if(b<a||b-a>5) b=a; put(m.index,a,b); }
  const r2=/(\d{1,3})\s*ވަނަ މާއްދާ/g;
  while((m=r2.exec(t))){ const a=Number(m[1]); put(m.index,a,a); }
  return out;
}
/* which provisions go with which part of the judgement ("all" for the outline and the review) */
function lawRefs(f,k,extra){
  const all=k==="all", isQ=/^q\d+$/.test(k), refs=[], seen=new Set();
  const add=(key,arr)=>arr.forEach(n=>{ const id=key+":"+n; if(!seen.has(id)&&lawSec(key,n)){ seen.add(id); refs.push([key,n]); } });
  const costs=f.costsClaimed||(String(f.costsOrder||"").trim()&&!/no order/i.test(f.costsOrder));
  if(all||k==="intro") add("ja",[66,"sch5-1","sch5-2","sch5-3"]);
  if(all||k==="bg"||k==="pts"){ if(f.decidedBy==="default") add("cpa",[115]); if(f.decidedBy==="admission") add("cpa",[125]); if(f.decidedBy==="summary") add("cpa",[164]); if(String(f.reply||"").trim()) add("cpa",[147]); }
  if(all||k==="ev"||k==="pts"||k==="args"||isQ){ add("cpa",[139]); add("ea",[137,145]); }
  if((all||k==="costs")&&costs) add("cpa",[270,272,274]);
  if(all||k==="concl"||k==="appeal") add("cpa",[268,283]);
  if(all||k==="hukum"){ add("cpa",[39,262,264]); if(String(f.enforceDate||"").trim()) add("cpa",[263]); if(f.format==="sc") add("cpa",[283]); }
  if(all) add("cpa",[261,265]);
  let scan="";
  if(isQ){ const i=Number(k.slice(1)), x=f.issues[i]; if(x) scan+=[x.q,x.finding,x.reasons].join(" "); const o=f.outline, it=o&&o.items&&o.items.find(y=>y.qi===i); if(it) scan+=" "+it.text; }
  if(all||isQ||k==="args"||k==="pts"||k==="rewrite") scan+=" . "+[f.law,f.args,f.credibility,f.notes,G.law].join(" . ");
  if(all||k==="ev"||k==="pts") scan+=" . "+f.evidence.map(e=>e.kind).join(" . ");
  if(all&&f.outline&&f.outline.items) scan+=" . "+f.outline.items.map(x=>x.text).join(" . ");
  if(extra) scan+=" . "+extra;
  lawNums(scan).forEach(([key,n])=>add(key,[n]));
  return refs;
}
function lawText(f,k,extra){
  if(!lawLoaded) return "";
  const cap=k==="all"?16000:9000, parts=[]; let used=0;
  lawRefs(f,k,extra).forEach(([key,n])=>{ const t=lawSecText(key,n); if(!t||used+t.length>cap) return; used+=t.length; parts.push(t); });
  if(!parts.length) return "";
  return "\n\n=== ACT TEXT: THE EXACT WORDING OF THE LAW, CHECKED AGAINST THE OFFICIAL TEXT ===\nThese provisions are supplied so that they can be cited and quoted accurately. A provision being here does not mean it applies: cite one only where it governs the point. When you quote, quote word for word from here, and name the sub-section by the Thaana letter shown here.\n\n"+parts.join("\n\n");
}
/* quotations that follow a section number in the draft, compared word for word with the law held here and with wording the magistrate supplied */
function lawQuoteCheck(f,draft){
  const out=[]; if(!lawLoaded) return out;
  if(!lawCorpus) lawCorpus=LAW.map(l=>l.sections.map(s=>lawNorm(s.h)+"\u0001"+lawNorm(s.p.map(p=>p[3]).join(""))).join("\u0001")).join("\u0001");
  const corpus=lawCorpus+"\u0001"+lawNorm([f.law,G.law].join(" "))+"\u0001"+clSelected().map(c=>lawNorm(c.p.text)).join("\u0001");
  const re=/"([^"]{1,1600})"|“([^”]{1,1600})”|«([^»]{1,1600})»/g; let m;
  while((m=re.exec(draft))){
    const q=m[1]||m[2]||m[3]||""; if(q.length<30) continue;
    const before=draft.slice(Math.max(0,m.index-200),m.index), iSec=before.lastIndexOf("ވަނަ މާއްދާ"); if(iSec<0) continue;
    if(Math.max(before.lastIndexOf("ޤަޟިއްޔާ"),before.lastIndexOf("ޕެރެގްރާފު"))>iSec) continue;
    const miss=q.split(/\.{3,}|…/).map(lawNorm).filter(x=>x.length>=18).some(x=>!corpus.includes(x));
    if(miss) out.push({sec:(before.slice(0,iSec).match(/(\d{1,4}(?:-\d)?)\s*$/)||[])[1]||"", text:q.slice(0,110)+(q.length>110?"…":"")});
  }
  return out;
}
function lawParse(q){
  const toks=String(q||"").split(/[\s,،]+/).filter(Boolean); if(!toks.length) return null;
  const nums=[]; for(const t of toks){ const m=/^(\d{1,3})(?:[-–](\d{1,3}))?$/.exec(t); if(!m) return null; const a=Number(m[1]), b=m[2]?Math.min(Number(m[2]),a+80):a; for(let i=a;i<=Math.max(a,b);i++) nums.push(i); }
  return nums;
}
function renderLaw(){
  const list=$("lwList"); if(!list) return; list.textContent="";
  if(!lawLoaded){ $("lwMeta").textContent=lawFailed?"The law file did not load. Reload the page to try again.":"Loading…"; $("lwCount").textContent=""; $("lwMore").hidden=true; return; }
  const selL=$("lwLaw"), selC=$("lwChap");
  if(!selL.options.length) LAW.forEach(l=>{ const o=el("option",null,l.en); o.value=l.key; selL.appendChild(o); });
  selL.value=lwLaw; const law=lawOf(lwLaw), chs=law.chapters||[];
  if(selC.dataset.law!==lwLaw){ selC.textContent=""; const o=el("option",null,"All chapters"); o.value=""; selC.appendChild(o); chs.forEach(c=>{ const p=el("option",null,c.n+". "+c.t); p.value=String(c.n); selC.appendChild(p); }); selC.dataset.law=lwLaw; }
  selC.value=lwChap; $("lwChapBox").hidden=!chs.length; $("lwMeta").textContent=law.state;
  const nums=lawParse(lwQ), words=nums?[]:lwQ.split(/\s+/).map(lawNorm).filter(Boolean);
  const res=law.sections.filter(s=>(!lwChap||String(s.c)===lwChap) && (nums?nums.includes(Number(s.n)):words.every(w=>lawHay(s).includes(w))));
  $("lwCount").textContent=res.length+(res.length===1?" provision":" provisions")+(res.length>lwShow?", the first "+lwShow+" shown":"");
  if(!res.length) list.appendChild(el("div","empty",nums?"No section with that number in this law"+(lwChap?" and chapter":"")+".":"Nothing matches. Search by section number, or by a Dhivehi word from the heading or text."));
  res.slice(0,lwShow).forEach(s=>{
    const card=el("div","lw-sec"), head=el("div","lw-h");
    head.appendChild(el("span","lw-n",s.en||("Section "+s.n)));
    if(s.h){ const h=el("span","lw-t",s.h); h.lang="dv"; h.dir="rtl"; head.appendChild(h); }
    card.appendChild(head);
    const ch=chs.find(c=>c.n===s.c); if(ch){ const c=el("div","lw-c","Chapter "+ch.n+" · "); const t=el("span","thaana",ch.t); t.lang="dv"; c.appendChild(t); card.appendChild(c); }
    const body=el("div","lw-body"); body.lang="dv"; body.dir="rtl";
    s.p.forEach(p=>body.appendChild(el("p","l"+(p[2]||0),lawMark(p)+p[3]))); card.appendChild(body);
    if(s.partial) card.appendChild(el("div","meta","Only the paragraphs shown were copied and checked. The rest of this provision is not held here."));
    if(s.note) card.appendChild(el("div","meta",s.note));
    const a=el("div","pc-act"); a.appendChild(btn("Copy","small",b=>copyText(lawSecText(law.key,s.n,true),b))); card.appendChild(a);
    list.appendChild(card);
  });
  $("lwMore").hidden=res.length<=lwShow;
}
fetch("civ/act.json").then(r=>r.ok?r.json():null).catch(()=>null).then(d=>{
  if(!d||!Array.isArray(d.laws)){ lawFailed=true; renderLaw(); return; }
  LAW=d.laws.map(l=>{ l.byN={}; l.sections.forEach(s=>{ l.byN[String(s.n)]=s; }); return l; }); lawLoaded=true; renderLaw(); renderNav();
});
$("lwLaw").addEventListener("change",e=>{ lwLaw=e.target.value; lwChap=""; lwShow=12; renderLaw(); });
$("lwChap").addEventListener("change",e=>{ lwChap=e.target.value; lwShow=12; renderLaw(); });
$("lwQ").addEventListener("input",e=>{ lwQ=e.target.value.trim(); lwShow=12; renderLaw(); });
$("lwMore").onclick=()=>{ lwShow+=12; renderLaw(); };
/* the section labels on the case-file boxes open those sections here */
document.querySelectorAll("#view-in span.act").forEach(p=>{
  p.setAttribute("role","button"); p.tabIndex=0; p.title="Read these sections of the Act";
  const go=()=>{ lwLaw="cpa"; lwChap=""; lwShow=12;
    lwQ=p.textContent.replace(/\([^)]*\)/g,"").replace(/[–—]/g,"-").replace(/[^\d,-]/g," ").split(/[\s,]+/).filter(x=>/^\d/.test(x)).join(", ");
    $("lwQ").value=lwQ; show("act"); };
  p.onclick=go; p.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } };
});

/* ---------- storage: cases and standing instructions in the magistrate's private space of this page's database ---------- */
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej({code:"timeout"}),ms))]);
const capP=name=>{ try{ return (window.__cdC&&window.__cdC.use) ? Promise.resolve(window.__cdC.use(name)).catch(()=>null) : Promise.resolve(null); }catch(e){ return Promise.resolve(null); } };
const dbP=capP("db"), userP=capP("user");
const LIB_KEY="jd2-cases", G_KEY="jd2-standing", OUT_KEY=id=>"jd2-out-"+id;
const ST={col:null,lib:{},ready:false,timer:null,dirty:false,last:0,q:Promise.resolve(),err:"",sig:{}};
const G={style:"",law:"",models:[]};
const newId=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const lsGet=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
function hasContent(){ const f=S.form; return !!(S.out || [f.caseNo,f.claimType,f.claimSummary,f.claimFacts,f.remedy,f.defAdmitted,f.defDenied].some(v=>String(v||"").trim())); }
const caseTitle=r=>String(r.caseNo||"").trim()||"Draft without a case number";
function stageOf(){
  if(S.unread&&ST.lib[S.id]&&ST.lib[S.id].stage) return ST.lib[S.id].stage;
  const o=S.out; if(o&&o.dv&&(o.dv.header||o.dv.sections.length)){
    const total=(o.plan||[]).length, done=o.next||0; if(total&&done<total) return "Writing stopped at part "+(done+1)+" of "+total;
    return "Judgement drafted";
  }
  if(S.form.outline&&S.form.outline.approved) return "Reasoning approved";
  if(precOf(S.form).some(inUse)) return "Precedents matched";
  return "Case file";
}
async function putDoc(key,obj){
  const s=JSON.stringify(obj); if(ST.sig[key]===s) return;
  if(new Blob([s]).size>250000) throw {code:"too_large"};
  await ST.col.doc(key).set(JSON.parse(s)); ST.sig[key]=s;
}
async function stWrite(rec,out){
  lsSet(LIB_KEY,ST.lib); lsSet(OUT_KEY(rec.id),out);
  if(ST.col){
    try{
      await putDoc("case_"+rec.id,rec);
      if(out){
        await putDoc("out_"+rec.id,{kind:"out",id:rec.id,out:Object.assign({},out,{en:null,enStale:[]})});
        await putDoc("en_"+rec.id,{kind:"en",id:rec.id,en:out.en||null,enStale:out.enStale||[]});
      }
      ST.err="";
    }catch(e){ ST.err = e&&e.code==="too_large" ? "This case is too long to save to your account. It is kept in this browser." : e&&e.code==="quota_exceeded" ? "Your account space for this desk is full. Delete old cases." : "Could not reach your account. The case is kept in this browser and will be saved again on the next change."; }
  }
  ST.last=Date.now(); paintSave();
}
function persistNow(){
  clearTimeout(ST.timer); ST.timer=null; ST.dirty=false;
  if(S.isExample || !hasContent()){ paintSave(); return ST.q; }
  if(!S.id){ S.id=newId(); saveLocal(); }
  const rec={kind:"case",id:S.id,caseNo:String(S.form.caseNo||"").trim(),claimType:String(S.form.claimType||"").trim(),summary:String(S.form.claimSummary||"").trim().slice(0,180),updated:Date.now(),stage:stageOf(),form:clone(S.form)};
  ST.lib[rec.id]=rec; const out=S.out?clone(S.out):null;
  ST.q=ST.q.then(()=>stWrite(rec,out)).catch(()=>{});
  return ST.q;
}
function pcTouch(){ if(S.isExample){ paintSave(); return; } ST.dirty=true; clearTimeout(ST.timer); ST.timer=setTimeout(persistNow,1500); paintSave(); }
const pcFlush=()=> ST.dirty ? persistNow() : ST.q;
window.addEventListener("pagehide",()=>{ if(ST.dirty) persistNow(); });
document.addEventListener("visibilitychange",()=>{ if(document.hidden && ST.dirty) persistNow(); });
function paintSave(){
  const el2=$("saveLine"); if(!el2) return; let t, bad=false;
  if(S.isExample) t="Fictional example: not saved";
  else if(ST.err){ t=ST.err; bad=true; }
  else if(ST.dirty) t="Saving…";
  else if(!ST.ready) t="Opening your cases…";
  else t=(ST.col?"Saved privately to your Claude account":"Saved in this browser only")+(ST.last?" at "+fmtWhen(ST.last).slice(11):"");
  el2.textContent=t; el2.classList.toggle("bad",bad);
}
function loadCase(form,out,id,isExample){
  if(S.id!==(id||null)) S.unread=false;
  S.id=id||null; S.form=Object.assign(clone(BLANK),clone(form)); S.out=out?clone(out):null; S.isExample=!!isExample;
  saveLocal(); loadForm(); renderOut(); renderOutline(); renderNav(); paintSave();
}
/* the account did not answer: the case may have a draft that is not shown, so nothing may be written over it */
const UNREAD="Your account did not answer, so it is not known whether this case has an earlier draft. Do not write it again yet. Check the connection and open the case again.";
async function openCase(id){
  if(working||matching||outlining){ status("Stop the current step first.", true); return; }
  await pcFlush(); const r=ST.lib[id]; if(!r) return;
  status("Opening "+caseTitle(r)+"…"); let out=null, unread=false;
  if(ST.col){ try{
    const a=await withTimeout(ST.col.doc("out_"+id).get(),10000);
    if(a.exists){ const o=clone(a.data().out), b=await withTimeout(ST.col.doc("en_"+id).get(),10000); if(b.exists){ const d=clone(b.data()); o.en=d.en||null; o.enStale=d.enStale||[]; } out=o; }
  }catch(e){ unread=true; } }
  else unread=!!ST.listUnread||!!(S.unread&&S.id===id);
  if(!out){ out=lsGet(OUT_KEY(id),null); if(out) unread=false; }
  loadCase(r.form,out,r.id,false); S.unread=unread; saveLocal(); show(out&&out.dv?"dv":"in"); if(unread) status(UNREAD,true); else status("Opened "+caseTitle(r)+".");
}
async function newCase(){ if(working||matching||outlining){ status("Stop the current step first.", true); return; } await pcFlush(); loadCase(BLANK,null,null,false); curSec="01"; applySecMode(); show("in"); status("New case. It saves by itself as you fill it in."); }
async function exampleCase(){ if(working||matching||outlining) return; await pcFlush(); loadCase(EXAMPLE,null,null,true); curSec="01"; applySecMode(); show("in"); status("Fictional test case loaded. It is not saved. Open Precedents and press Find precedents."); }
async function deleteCase(id){
  const r=ST.lib[id]; if(!r) return;
  if(S.id===id){ if(working||matching||outlining){ status("Stop the current step first.", true); return; } clearTimeout(ST.timer); ST.dirty=false; }
  await ST.q; delete ST.lib[id]; lsSet(LIB_KEY,ST.lib); lsSet(OUT_KEY(id),null);
  if(ST.col){ for(const k of ["case_","out_","en_"]){ try{ await ST.col.doc(k+id).delete(); delete ST.sig[k+id]; }catch(e){} } }
  if(S.id===id) loadCase(BLANK,null,null,false);
  renderHome(); renderNav(); status("Deleted "+caseTitle(r)+".");
}
async function stInit(){
  ST.lib=lsGet(LIB_KEY,{})||{}; Object.assign(G,lsGet(G_KEY,{})||{}); if(!Array.isArray(G.models)) G.models=[];
  renderHome(); renderSet(); let asked=false; ST.listUnread=false;
  try{
    const db=await dbP, user=await userP, uid=user ? await user.id() : null;
    if(db && uid){
      const col=db.collection("data/users/"+uid+"/bench/civ");
      asked=true; const snap=await withTimeout(col.where("kind","==","case").get(),10000); asked=false;
      ST.col=col; const remote={};
      snap.docs.forEach(d=>{ const r=d.data(); if(r&&r.id&&r.form){ remote[r.id]=clone(r); ST.sig["case_"+r.id]=JSON.stringify(remote[r.id]); } });
      for(const id in ST.lib){ const l=ST.lib[id]; if(!remote[id] || (l.updated||0)>(remote[id].updated||0)){ remote[id]=l; const out=lsGet(OUT_KEY(id),null); ST.q=ST.q.then(()=>stWrite(l,out)).catch(()=>{}); } }
      ST.lib=remote; lsSet(LIB_KEY,ST.lib);
      const s=await withTimeout(col.doc("settings").get(),10000);
      if(s.exists){ const d=clone(s.data()); G.style=d.style||""; G.law=d.law||""; G.models=Array.isArray(d.models)?d.models:[]; lsSet(G_KEY,G); }
    }
  }catch(e){ ST.err=""; ST.listUnread=asked; }
  ST.ready=true;
  if(!S.isExample && hasContent()){ const cur=S.id&&ST.lib[S.id]; if(!cur || JSON.stringify(cur.form)!==JSON.stringify(S.form)) persistNow(); }
  paintSave(); renderHome(); renderSet(); renderNav();
}

/* ---------- home: the list of cases ---------- */
let homeQ="";
function renderHome(){
  const box=$("homeList"); if(!box) return; box.textContent="";
  const all=Object.values(ST.lib).sort((a,b)=>(b.updated||0)-(a.updated||0));
  const recs=all.filter(r=>!homeQ||(caseTitle(r)+" "+(r.claimType||"")+" "+(r.summary||"")).toLowerCase().includes(homeQ));
  $("homeNote").textContent = !ST.ready ? "Opening your cases…" : ST.col ? "Your cases are stored privately in your Claude account. They open on any device where you are signed in, and nobody else can read them." : "Your account storage could not be reached in this view, so cases are kept in this browser only. Open the desk in the Claude app or on claude.ai to use account storage.";
  if(!recs.length){ box.appendChild(el("div","empty", !ST.ready ? "…" : all.length ? "No case matches that search." : "No cases yet. Start a new case, or load the fictional example to see how the desk works.")); return; }
  recs.forEach(r=>{
    const cur=r.id===S.id&&!S.isExample;
    const row=el("div","caserow"+(cur?" on":""));
    const info=el("div","ci"); const t=el("div","ct",caseTitle(r)); t.dir="auto"; info.appendChild(t);
    const m=el("div","meta",[r.claimType,"changed "+fmtWhen(r.updated||0)].filter(Boolean).join(" · ")); m.dir="auto"; info.appendChild(m);
    if(r.summary){ const s=el("div","cs",r.summary); s.dir="auto"; info.appendChild(s); }
    row.appendChild(info);
    const side=el("div","ca"); side.appendChild(el("span","pill "+(/rafted/.test(r.stage||"")?"good":"mid"),cur?"Open now":(r.stage||"Case file")));
    const acts=el("div","pc-act");
    acts.appendChild(btn(cur?"Continue":"Open","small primary",()=>cur?show(S.out&&S.out.dv?"dv":"in"):openCase(r.id)));
    acts.appendChild(btn("Delete","small ghost",b=>{ if(!b.classList.contains("armed")){ b.classList.add("armed"); b.textContent="Delete for good? Press again"; setTimeout(()=>{ b.classList.remove("armed"); b.textContent="Delete"; },5000); return; } deleteCase(r.id); }));
    side.appendChild(acts); row.appendChild(side); box.appendChild(row);
  });
}

/* ---------- standing instructions: apply to every judgement ---------- */
let gTimer=null;
function saveG(){
  lsSet(G_KEY,G); clearTimeout(gTimer);
  gTimer=setTimeout(async()=>{ if(!ST.col) return; try{ await putDoc("settings",{kind:"settings",style:G.style,law:G.law,models:G.models}); $("setNote").textContent="Saved."; }catch(e){ $("setNote").textContent="Could not save to your account; kept in this browser."; } },1200);
}
function renderSet(){
  if(!$("gStyle")) return;
  $("gStyle").value=G.style||""; $("gLaw").value=G.law||"";
  const box=$("gModels"); box.textContent="";
  if(!G.models.length) box.appendChild(el("div","none","No model passages yet. Add one below, or press “Keep as a model” on any part of a judgement after you have corrected it."));
  G.models.forEach((m,i)=>{
    const c=el("div","pcard"); const h=el("div","pc-head"); h.appendChild(el("span","cite",m.label||("Model "+(i+1)))); h.appendChild(el("span","meta",m.text.length+" characters")); c.appendChild(h);
    const p=el("div","modeltext thaana",m.text.slice(0,420)+(m.text.length>420?"…":"")); p.dir="auto"; c.appendChild(p);
    const a=el("div","pc-act"); a.appendChild(btn("Remove","small ghost",()=>{ G.models.splice(i,1); saveG(); renderSet(); })); c.appendChild(a); box.appendChild(c);
  });
}
function addModel(label,text){
  text=String(text||"").trim(); if(text.length<200){ status("A model passage should be at least a few paragraphs.", true); return false; }
  G.models.push({label:String(label||"").trim().slice(0,80),text:text.slice(0,6000)}); if(G.models.length>4) G.models.shift();
  saveG(); renderSet(); status("Kept as a model. Later judgements will follow its wording and register."); return true;
}
function standingText(){
  let t="";
  if(String(G.law||"").trim()) t+="\n\nLAW THE MAGISTRATE HAS CONFIRMED AGAINST THE ACTS (cite these freely; quote wording only where it is given here):\n"+G.law.trim();
  if(String(G.style||"").trim()) t+="\n\nTHE MAGISTRATE'S STANDING STYLE INSTRUCTIONS (they override the phrase lists above wherever they differ):\n"+G.style.trim();
  if(G.models.length) t+="\n\nMODEL PASSAGES APPROVED BY THE MAGISTRATE. Write in their register, sentence construction, connectives, vocabulary and spelling. Never copy their facts, names, findings or citations.\n"+G.models.map((m,i)=>"--- model "+(i+1)+(m.label?" ("+m.label+")":"")+" ---\n"+m.text).join("\n");
  return t;
}

/* ---------- reasoning outline: approved by the magistrate before any prose is written ---------- */
let outlining=false, olCtl=null;
function markOutlineStale(){ const o=S.form.outline; if(o && !o.stale){ o.stale=true; save(); } renderOutline(); }
async function makeOutline(){
  const m=missing(); if(m.length){ status("Still needed in the case file: "+m.join(", ")+".", true); return; }
  const sample=await samplePromise; if(!sample){ status("This step needs the page open in Claude.", true); return; }
  const f=S.form;
  if(!f.matchRun && clLoaded){ status("Finding the precedents for your questions first…"); await runMatch(); }
  const qs=qList(f);
  outlining=true; olCtl=new AbortController(); renderOutline(); status("Preparing the reasoning outline…");
  try{
    const r=await sample.json(
      "You prepare a reasoning outline for a magistrate of the B. Eydhafushi Magistrate Court (Maldives) to correct and approve BEFORE his civil judgement is written. You decide nothing: every finding is his. Work only from the case input; invent no fact, law or case.\n\n"+
      "For EACH question, in the order given, write in plain English:\n"+
      "- facts: the facts he found on this question, each tied to the specific evidence that supports it (name the evidence by its number in the EVIDENCE list), and the evidence he rejected and why.\n"+
      "- rule: the law that answers this question, set out fully. (a) The provisions in THE RULES that govern it: these are available to you, so name them wherever they apply (for example who carries the burden under Civil Procedure Act s.139, the civil standard and the rules on records and hearsay under the Evidence Act, s.39 on relief, s.262 on payment orders). (b) Law in LAW CONFIRMED BY THE MAGISTRATE and any statute he listed. (c) Every precedent listed under PRECEDENTS IN USE for this question, by court and case number, for what it HELD, and any statute its summary says the court applied. (d) If an Act plainly governs the subject but its section is not in any of these, name the Act and write [section to verify] instead of a number; never give a section number you were not given. Only if truly nothing applies write: No statute or precedent applies; reasoned on the evidence alone.\n"+
      "- application: how that rule applies to those facts, and the answer to each argument the losing party made on this point.\n"+
      "- answer: his finding, in one sentence.\n"+
      "- gaps: anything he should fix before writing: a finding or reason the listed evidence does not support, an argument raised and not answered, an amount that does not reconcile, a confirmed precedent that does not actually fit. Empty string if none.\n"+
      "Reply with only a JSON array, one item per question: [{\"q\":1,\"facts\":\"\",\"rule\":\"\",\"application\":\"\",\"answer\":\"\",\"gaps\":\"\"}]\n\n=== THE RULES ===\n"+RULES+standingText()+lawText(f,"all")+"\n\n=== CASE INPUT ===\n"+caseText(f),
      {modelTier:"complex",cache:false,signal:olCtl.signal});
    const items=qs.map((o,n)=>{ const x=(Array.isArray(r)?r:[]).find(y=>Number(y.q)===n+1)||{};
      return {qi:o.i,text:["Facts found: "+(x.facts||""),"Rule: "+(x.rule||""),"Application: "+(x.application||""),"Answer: "+(x.answer||o.x.finding)].join("\n\n"),gaps:String(x.gaps||"").trim()}; });
    f.outline={at:Date.now(),items,approved:false,stale:false}; save();
    status("Outline ready. Correct anything that is wrong, then approve it.");
  }catch(e){ status(e&&e.code==="cancelled"?"Stopped.":errText(e), !(e&&e.code==="cancelled")); }
  outlining=false; renderOutline(); renderNav();
}
function renderOutline(){
  const box=$("olBody"); if(!box) return; box.textContent="";
  const f=S.form, o=f.outline, qs=qList(f);
  $("olRun").disabled=outlining; $("olRun").textContent=outlining?"Preparing…":(o?"Prepare it again":"Prepare the outline"); $("olStop").hidden=!outlining;
  $("olApprove").hidden=!o||outlining; if(o) $("olApprove").textContent=o.approved?"Approved. Reopen for changes":"Approve the outline";
  $("olApprove").className="btn "+(o&&!o.approved?"primary":"");
  $("olNote").textContent = !o ? "" : (o.stale?"The precedents changed after this outline was prepared. Prepare it again or correct it by hand. ":"")+(o.approved?"Approved "+fmtWhen(o.approvedAt||o.at)+". The judgement will be written to this outline.":"Prepared "+fmtWhen(o.at)+". Not yet approved.");
  if(!o){ box.appendChild(el("div","empty","No outline yet.")); return; }
  o.items.forEach(it=>{
    const n=qs.findIndex(q=>q.i===it.qi); if(n<0) return;
    const sec=el("section","qblock"); const h=el("h3"); h.appendChild(el("span","qn","Question "+(n+1))); const qt=el("span","qt",qs[n].x.q); qt.dir="auto"; h.appendChild(qt); sec.appendChild(h);
    if(it.gaps) sec.appendChild(el("div","warnline","To fix before writing: "+it.gaps));
    const ta=el("textarea"); ta.id="ol_"+it.qi; ta.dir="auto"; ta.value=it.text; ta.setAttribute("aria-label","Outline for question "+(n+1)); ta.readOnly=!!o.approved;
    ta.addEventListener("input",()=>{ it.text=ta.value; grow(ta); save(); }); sec.appendChild(ta); requestAnimationFrame(()=>grow(ta));
    box.appendChild(sec);
  });
}
function outlineText(f,item){
  const o=f.outline; if(!o||!o.approved) return "";
  const qs=qList(f), one=/^q(\d+)$/.exec(item.k||"");
  const fmt=it=>{ const n=qs.findIndex(q=>q.i===it.qi); return n<0?"":"Q"+(n+1)+":\n"+it.text; };
  if(one){ const it=o.items.find(x=>x.qi===Number(one[1])); return it ? "\n\n=== REASONING OUTLINE APPROVED BY THE MAGISTRATE FOR THIS QUESTION (write this reasoning out in full; add no other ground, statute or precedent; leave nothing in it out) ===\n"+fmt(it) : ""; }
  if(["concl","args","costs","pts"].includes(item.k)) return "\n\n=== REASONING OUTLINE APPROVED BY THE MAGISTRATE (stay consistent with it) ===\n"+o.items.map(fmt).filter(Boolean).join("\n\n");
  return "";
}

/* ---------- review: every citation and finding checked after drafting ---------- */
function citeScan(text){
  const out=new Set(); text=String(text||"");
  (text.match(/\[\s*20\d\d\s*\]\s*SC\s*\d+/g)||[]).forEach(x=>out.add(x.replace(/\s+/g,"").replace("]SC","] SC ").trim()));
  (text.match(/20\d\d\s*\/\s*(?:SC|HC)\s*-\s*[A-Z0-9]+\s*\/\s*\d+/g)||[]).forEach(x=>out.add(x.replace(/\s+/g,"")));
  return [...out];
}
let auditing=false, auditNo=0;
async function runAudit(){
  if(!S.out||!S.out.dv) return;
  const f=S.form, draft=fullText(S.out.dv), items=[];
  const allowed=new Set(); clSelected().forEach(c=>citeScan(c.cite+" "+c.no).forEach(x=>allowed.add(x)));
  clSelected().filter(c=>!c.p.confirmed).forEach(c=>items.push({sev:"check",kind:"Precedent",text:clLabel(c)+" is cited from its Saeed Lex summary. Read paragraph "+(c.p.para||"(not given)")+" in the judgment and confirm it under Precedents before you issue the judgement."}));
  String(f.law||"").split("\n").concat(String(G.law||"").split("\n")).forEach(l=>citeScan(l).forEach(x=>allowed.add(x)));
  const cited=citeScan(draft);
  cited.filter(x=>!allowed.has(x)).forEach(x=>items.push({sev:"high",kind:"Precedent",text:x+" is cited in the draft, but it is not among the precedents in use. Remove the citation."}));
  clSelected().forEach(c=>{ if(!citeScan(c.cite+" "+c.no).some(x=>cited.includes(x))) items.push({sev:"check",kind:"Precedent",text:clLabel(c)+" was confirmed but is not cited in the draft."}); });
  const secs=new Set(); let m; const re=/(\d+)\s*ވަނަ މާއްދާ/g; while((m=re.exec(draft))) secs.add(m[1]);
  if(secs.size) items.push({sev:"check",kind:"Statute",text:"Sections cited in the draft: "+[...secs].sort((a,b)=>a-b).join(", ")+". Read each under Laws to see that it provides what the draft says. Sections of other laws that you have checked can be listed under Standing instructions."});
  lawQuoteCheck(f,draft).forEach(x=>items.push({sev:"check",kind:"Statute",text:"A quotation"+(x.sec?" after section "+x.sec:"")+" is not word for word in the law held under Laws, nor in wording you supplied: \""+x.text+"\". Compare it with the Act and correct it, or mark it as your own paraphrase."}));
  const flags=(draft.match(/\[ޔަގީންކުރައްވާ/g)||[]).length;
  if(flags) items.push({sev:"check",kind:"Marks",text:flags+" place"+(flags===1?" is":"s are")+" marked [ޔަގީންކުރައްވާ: …] in the text. Resolve and delete each mark."});
  const no=++auditNo, at=Date.now()+"-"+no, mine=()=>S.out&&S.out.audit&&S.out.audit.run===at?S.out.audit:null;   /* null once this draft is written again */
  S.out.audit={at:Date.now(),run:at,items,llm:"pending"}; save(); renderAudit();
  const sample=await samplePromise; if(!mine()) return; if(!sample){ mine().llm="off"; renderAudit(); return; }
  auditing=true; renderAudit(); status("Checking the draft against your findings, the outline and the confirmed precedents…");
  try{
    const r=await sample.json(
      "You are the reviewing judge's clerk. Check this draft Maldivian civil judgement (Dhivehi) against the magistrate's inputs. Report ONLY real defects; if there are none reply []. Be specific: name the part by its heading and quote the few words concerned.\n"+
      "Check, in this order:\n"+
      "1. precedent: each confirmed precedent is cited only in the part for its question, only for what it HELD, stated accurately (compare with HELD and with the court's own words if supplied), applied to the facts found, and quoted in quotation marks only where the court's own words were supplied. Any case cited that is not confirmed is a defect.\n"+
      "2. statute: each provision cited actually governs the point it is cited for; no provision is misdescribed against THE RULES or the confirmed law; no wording is put in quotation marks unless it is word for word in ACT TEXT or was supplied; a sub-section letter that differs from ACT TEXT is a defect.\n"+
      "3. finding: every finding, reason, fact, date, name and amount in the draft matches the inputs and the approved outline; nothing decided that the magistrate did not decide; no reasoning that contradicts his reasons.\n"+
      "4. amount: every sum reconciles and the orders match the payment order given.\n"+
      "5. unanswered: a question or party's point that the draft does not answer.\n"+
      "6. language: Dhivehi that is ungrammatical, misspelt, colloquial, or not in the formal register of Supreme Court judgments; repeated stock phrases; a sentence that is unclear.\n"+
      "Reply with only a JSON array: [{\"kind\":\"precedent|statute|finding|amount|unanswered|language\",\"part\":\"heading of the part\",\"problem\":\"what is wrong\",\"fix\":\"what to change\"}]\n\n"+
      "=== THE RULES THE DRAFT WAS WRITTEN UNDER ===\n"+RULES+standingText()+lawText(f,"all",draft)+"\n\n=== INPUTS ===\n"+caseText(f)+
      (f.outline&&f.outline.approved?"\n\n=== APPROVED OUTLINE ===\n"+f.outline.items.map(x=>x.text).join("\n\n"):"")+"\n\n=== DRAFT ===\n"+draft,
      {modelTier:"complex",cache:false});
    const names={precedent:"Precedent",statute:"Statute",finding:"Finding",amount:"Amount",unanswered:"Unanswered point",language:"Language"};
    const A=mine(); if(A) (Array.isArray(r)?r:[]).forEach(x=>{ const k=String(x.kind||"").toLowerCase(); if(!x.problem) return;
      A.items.push({sev:["precedent","statute","finding","amount","unanswered"].includes(k)?"high":"check",kind:names[k]||"Point",part:String(x.part||""),text:String(x.problem),fix:String(x.fix||"")}); });
    if(A) A.llm="done";
  }catch(e){ if(mine()) mine().llm="failed"; }
  if(no!==auditNo) return;   /* a later check is under way */
  auditing=false; save(); renderAudit(); renderNav();
  if(!mine()) return;
  const hi=S.out.audit.items.filter(x=>x.sev==="high").length;
  status(hi ? "Draft written. The review found "+hi+" point"+(hi===1?"":"s")+" to correct. Open Review." : "Draft written. The review found nothing serious. Read it through and resolve any marks.");
}
function renderAudit(){
  const box=$("auditBody"); if(!box) return; box.textContent="";
  const a=S.out&&S.out.audit; $("auditRun").hidden=!(S.out&&S.out.dv&&S.out.dv.sections.length); $("auditRun").disabled=auditing;
  if(!a){ box.appendChild(el("div","none","Nothing reviewed yet. The review runs by itself when the Dhivehi draft is finished.")); return; }
  const hi=a.items.filter(x=>x.sev==="high"), lo=a.items.filter(x=>x.sev!=="high");
  const sum=el("div","auditsum");
  sum.appendChild(el("span","pill "+(hi.length?"bad":"good"),hi.length?hi.length+" to correct":"Nothing serious found"));
  sum.appendChild(el("span","pill mid",lo.length+" to check"));
  sum.appendChild(el("span","meta",a.llm==="pending"||auditing?"Reading the draft…":a.llm==="failed"?"The reading check did not finish. Press Check the draft again.":a.llm==="off"?"Only the automatic citation check ran in this view.":"Checked "+fmtWhen(a.at)));
  box.appendChild(sum);
  [["To correct",hi],["To check",lo]].forEach(([title,list])=>{
    if(!list.length) return; box.appendChild(el("h3","audith",title));
    list.forEach(x=>{ const it=el("div","audit "+(x.sev==="high"?"hi":"lo")); const k=el("div","ak"); k.appendChild(el("span","pill "+(x.sev==="high"?"bad":"mid"),x.kind)); if(x.part){ const p=el("span","meta",x.part); p.dir="auto"; k.appendChild(p); } it.appendChild(k);
      const t=el("div","at",x.text); t.dir="auto"; it.appendChild(t); if(x.fix){ const fx=el("div","af","Change: "+x.fix); fx.dir="auto"; it.appendChild(fx); } box.appendChild(it); });
  });
}

/* ---------- navigation ---------- */
const TITLES={home:["Cases","Every case you have started. Open one to continue, or start a new one."],
  in:["Case file","The boxes follow the stages of the Civil Procedure Act (Law No. 32/2021). Your findings in box 07 are the judgement; the desk only writes them up."],
  cl:["Precedents","Matched to each question by the legal point decided and used automatically. Read and confirm each before you issue the judgement."],
  ol:["Reasoning","The reasoning for each question, for you to correct and approve before anything is written."],
  dv:["Judgement","Edit any part, ask for a change to one part, or read it through as a document."],
  pt:["Review","Every citation, section, finding and amount in the draft, checked against what you gave."],
  lib:["Case-law library","Supreme Court and High Court civil judgments within magistrate court jurisdiction."],
  act:["Laws","The Civil Procedure Act word for word, with checked sections of the Judicature Act and the Evidence Act."],
  set:["Standing instructions","Your own corrections, kept and applied to every judgement the desk writes."]};
let curView="home";
function afterShow(v){
  curView=v; const t=TITLES[v]||["",""]; $("hTitle").textContent=t[0]; $("hSub").textContent=t[1];
  const inCase=!["home","lib","act","set"].includes(v);
  $("hCase").textContent = S.isExample ? "Fictional example" : (hasContent() ? caseTitle({caseNo:S.form.caseNo})+(S.form.claimType?" · "+S.form.claimType:"") : "New case");
  $("hCase").hidden=!inCase;
  $("createBtn").hidden=!inCase; $("ready").hidden=!inCase||v!=="in";
  if(v==="home") renderHome(); if(v==="lib") renderLib(); if(v==="set") renderSet(); if(v==="act") renderLaw(); if(v==="cl") renderPrec(); if(v==="ol") renderOutline(); if(v==="pt") renderAudit();
  const cur=document.querySelector(".nv[aria-selected='true']"); if(cur&&cur.scrollIntoView) try{ cur.scrollIntoView({block:"nearest",inline:"center"}); }catch(e){}
  renderNav();
}
function renderNav(){
  const set=(id,text,cls)=>{ const b=$("nb-"+id); if(!b) return; b.textContent=text||""; b.className="nb"+(cls?" "+cls:""); b.hidden=!text; };
  const f=S.form, n=Object.keys(ST.lib).length; set("home",n?String(n):"");
  const m=missing().length; set("in",m?m+" needed":"Ready",m?"warn":"ok");
  const pr=precOf(f), use=pr.filter(inUse).length, unread=pr.filter(p=>p.auto&&!p.confirmed).length;
  set("cl",use?use+" in use":(f.matchRun?"None":""),use?(unread?"warn":"ok"):"");
  set("ol",f.outline?(f.outline.approved?"Approved":"To approve"):"",f.outline&&f.outline.approved?"ok":"warn");
  const o=S.out, has=o&&o.dv&&(o.dv.header||o.dv.sections.length), left=has&&o.plan?o.plan.length-(o.next||0):0;
  set("dv",has?(left>0?left+" left":"Written"):"",left>0?"warn":"ok");
  set("en",has&&o.en&&o.en.header?"Made":"","ok");
  const hi=o&&o.audit?o.audit.items.filter(x=>x.sev==="high").length:0;
  set("pt",o&&o.audit?(hi?hi+" to correct":"Clear"):"",hi?"bad":"ok");
  set("lib",clLoaded?String(CASELAW.length):"");
  set("act",lawLoaded?String(lawOf("cpa").sections.length):"");
  set("set",(G.models.length||String(G.style||"").trim()||String(G.law||"").trim())?"Set":"","ok");
  const cb=$("createBtn"); if(cb && !working) cb.textContent = has ? (left>0?"Continue writing":"Write it again") : "Write the judgement";
  paintSave();
}
const armedAt={};
function armed(key){ const now=Date.now(); if(armedAt[key] && now-armedAt[key]<10000){ armedAt[key]=0; return true; } armedAt[key]=now; return false; }
function preWrite(){
  const f=S.form;
  if(!(f.outline&&f.outline.approved) && !armed("ol")){ status("There is no approved reasoning outline. Open Reasoning to prepare one (recommended), or press Write again to write without it.", true); return false; }
  return true;
}
$("homeNew").onclick=newCase; $("homeEx").onclick=exampleCase;
$("olRun").onclick=makeOutline; $("olStop").onclick=()=>{ if(olCtl) olCtl.abort(); };
$("olApprove").onclick=()=>{ const o=S.form.outline; if(!o) return; o.approved=!o.approved; if(o.approved){ o.approvedAt=Date.now(); o.stale=false; } save(); renderOutline(); renderNav(); status(o.approved?"Outline approved. Press Write the judgement.":"Outline reopened."); };
$("auditRun").onclick=()=>{ if(!auditing&&!working) runAudit(); };
$("gStyle").addEventListener("input",e=>{ G.style=e.target.value; $("setNote").textContent="Saving…"; saveG(); renderNav(); });
$("gLaw").addEventListener("input",e=>{ G.law=e.target.value; $("setNote").textContent="Saving…"; saveG(); renderNav(); });
$("gAdd").onclick=()=>{ if(addModel($("gModelLabel").value,$("gModelText").value)){ $("gModelLabel").value=""; $("gModelText").value=""; } };


/* ---------- tabs ---------- */
const VIEWS=["home","in","cl","ol","dv","pt","lib","act","set"];
function show(v){ VIEWS.forEach(x=>{ $("view-"+x).hidden = x!==v; $("tab-"+x).setAttribute("aria-selected", x===v?"true":"false"); }); window.scrollTo({top:0}); afterShow(v); }
VIEWS.forEach(x=> $("tab-"+x).onclick=()=>show(x));

/* ---------- drafting rules ---------- */
const RULES = [
"You draft CIVIL judgements for a magistrate of the "+COURT_DV+" (B. Eydhafushi Magistrate Court), Maldives, in the style of current (2025-2026) Maldives Supreme Court judgements, adapted for a first-instance court deciding facts, and in compliance with the Civil Procedure Act, Law No. 32/2021 (މަދަނީ އިޖުރާއަތުގެ ޤާނޫނު, ޤާނޫނު ނަންބަރު 32/2021; short name after first mention: މަދަނީ އިޖުރާއަތުގެ ޤާނޫނު).",
"",
"NON-NEGOTIABLE",
"1. The magistrate decides; you only write up. Never add a finding, order or amount the magistrate did not give. If a finding seems unsupported by the evidence given, still write it as given, and list the concern in points_to_check.",
"2. Nothing invented. Facts, dates, amounts, witnesses and documents come only from the input. Cite only laws/precedents the magistrate gave, the Civil Procedure Act provisions listed below, or the CONFIRMED list. Anything else: leave it out, or cite it with a flag [ޔަގީންކުރައްވާ: what to check].",
"3. Relief only as claimed (Civil Procedure Act s.39; Constitution art. 42): no relief different from or beyond what was sought; never less than what the Respondent admitted. If the orders conflict with this, write them as given but flag it in points_to_check.",
"4. Every amount must reconcile; show the arithmetic in the reasoning. Never invent a calculation.",
"5. Use the placeholders given for party names; never invent names. Witnesses by role (ދަޢުވާކުރާ ފަރާތުން ހާޒިރުކުރި ފުރަތަމަ ހެކިވެރިޔާ etc.).",
"6. Full-length reasoned judgement in formal written Dhivehi (endings -އެވެ, -ކަމަށެވެ, -ފައިވެއެވެ, -ކުރެވެއެވެ). Correct Thaana spelling and fili.",
"",
"CIVIL PROCEDURE ACT 32/2021 — WHAT THE JUDGEMENT MUST SHOW",
"- s.260(a): judgement after a full hearing, having regard to the claim, the defence and the evidence. Record all three.",
"- s.261(a): judge's name, signature and position; date of judgement; court seal; the date of enforcement if it is not the judgement date; the reasons the judge relied on. s.261(b) and s.265: where questions of fact and separate questions of law were raised, decide EACH one with reasons; never decide a multi-point claim on a single point.",
"- s.262: a payment order states (1) the total sum, (2) who pays, (3) who receives, (4) the date payment starts, (5) the date it must be completed; with instalments also each instalment's amount and due date; with a counterclaim, what each side owes and the net balance after set-off.",
"- s.263(a): enforceable from the judgement date unless stated otherwise. s.264(a): a money judgement must be satisfied within 14 days unless the judgement sets a date (instalments included).",
"- s.270-272: costs are in the court's discretion (whether, how much, by when), generally to the successful party; s.272(a) factors include conduct, partial success, settlement offers, complexity, time taken, delay caused.",
"- s.283(a): appeal to the High Court within 30 (ތިރީސް) days of the decision; s.283(b) if the ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު is not delivered within that time, time runs from its delivery. s.268: if a party had no lawyer, the court must explain the right of appeal, the court and the time.",
"- Pleadings: s.91-92 claim form (nature and summary, facts relied on, relief, amount and interest). s.139 defence: facts admitted, facts denied with reasons and the Respondent's own version, facts put to proof; s.139(ބ) facts not denied are taken as admitted; s.139(ނ) a party asserting a positive version must prove it; s.139(ރ) unless the Respondent clearly admits the sum is owed, the Claimant must prove it. s.140 set-off. s.146-147 one reply only; no reply is not an admission (s.147(a)).",
"- Course of the case: s.185 preliminary hearing (settlement, track); s.194 settlement agreement; s.177-180 tracks (small claims under MVR 300,000; fast track 300,000-1,000,000; large); s.203 closing of hearings by the judge.",
"- Evidence: s.201(a) each side files its evidence with its claim/defence; s.201(n) the Evidence Act governs admissibility, weight and proof (cite as ޤާނޫނު ނަންބަރު 11/2022 (ހެއްކާބެހޭ ޤާނޫނު); civil standard s.137; burden s.145(ހ)-(ނ)); s.202 order of oral evidence: Claimant's witnesses in chief, cross-examination by the Respondent limited to matters raised in chief, re-examination; then the Respondent's witnesses the same way; witnesses give evidence on oath in open court. s.325 witness statements; s.335 affidavits; s.342 hearsay defined; s.346 weight of hearsay: whether the original maker could have been called, whether the statement was made at the time of the events, multiple hearsay, motive to conceal or misrepresent, whether edited or made for a purpose, any attempt to prevent proper weighing; s.347 business and government records signed and stamped by an officer are admissible without further proof; s.350-361 experts (written report s.352).",
"- If decided in the Respondent's absence (s.115-118), on admission (ch.11, s.125-137) or without trial (s.164: no real prospect of success/defence and no compelling reason for a trial), say so in the background and reason accordingly.",
"",
"HEADINGS (Supreme Court style, only a handful; NEVER template labels like ޤާނޫނީ ތަޙުލީލު, ޝަރުޢީ އުސޫލުތައް, ހެކިބަސް, ހެކި ވަޒަންކުރުން, ސާބިތުވާ ކަންކަން):",
"- ތަޢާރުފު: opening paragraph defining the parties ((މީގެ ފަހުން \"ދަޢުވާކުރާ ފަރާތް\" ކަމަށް ބުނެފައިވާ ފަރާތް)), the case number, the date filed.",
"- މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް: the claim (facts relied on, relief, amount and how made up); the defence split into what is admitted, denied (with the Respondent's version) and put to proof; set-off/counterclaim; the reply; the preliminary hearing and settlement attempt, track, interim orders, other procedure, closing of hearings; ENDS with the paragraph listing the questions to decide as (ހ) ...ތޯ؟ (ށ) ...ތޯ؟ (no separate heading).",
"- ދެފަރާތުން ހުށަހެޅި ހެކި (when there is evidence): burden and standard of proof (burden on the Claimant, and on the Respondent for a positive defence, s.139(ނ),(ރ); standard: މަދަނީ މައްސަލަތަކުގައި ޝަރީޢަތުން ހެކި ވަޒަންކުރާ މިންގަނޑަކީ ބޮޑަށް ބުރަވެވޭ ގޮތުގެ މިންގަނޑު); then the evidence listed by party in the order produced; each witness's testimony in chief, cross-examination and re-examination summarised in its own paragraph.",
"- One heading PER QUESTION, worded after the question. Under it: evaluation of the evidence (internal consistency, external consistency with documents and other witnesses, material vs minor inconsistencies, corroboration, hearsay weighed under s.346, business records under s.347, interest or relationship of a witness, opportunity to observe), the magistrate's finding and reasons, the law applied, any Shari'ah principle woven in where it bears on the point, ending with the conclusion on that question.",
"- ޚަރަދު only if costs were claimed or ordered.",
"- މައްސަލަ ނިންމަން ފެންނަ ގޮތް: one paragraph: އިސްވެ ބަޔާންވެދިޔަ ކަންކަން އެގޮތަށް ހުރުމުން، ...ކަނޑައަޅައި މި މައްސަލަ ނިންމަން ފެނެއެވެ.",
"- ޙުކުމް: \"ދެންފަހެ، އިސްވެ ބަޔާންކުރެވުނު ސަބަބުތައް އެހެން ހުރުމާއެކު،\" then numbered orders (1) ...، (2) ... meeting s.262 (sum in figures and words, payer, payee, start date, completion date, instalments), costs, effective date if different; then the CLOSING line; then: މި ޙުކުމާމެދު ހިތްހަމަނުޖެހޭ ފަރާތަކަށް، މަދަނީ އިޖުރާއަތުގެ ޤާނޫނުގެ 283 ވަނަ މާއްދާގެ (ހ) ގައިވާ ގޮތުގެމަތިން، މި ޙުކުމް ކުރި ތާރީޚުން ފެށިގެން 30 (ތިރީސް) ދުވަހުގެ ތެރޭގައި ދިވެހިރާއްޖޭގެ ހައިކޯޓަށް އިސްތިއުނާފުކުރުމުގެ ފުރުޞަތު ހުޅުވިފައިވެއެވެ. then: ޙުކުމް ކުރި ތާރީޚު: [date] / މި ޤަޟިއްޔާ ބަލައި ޙުކުމް ކުރީ: / [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް / ސޮއި: ______ / [ކޯޓުގެ ސިއްކަ].",
"",
"PHRASES (vary them): ދަޢުވާކުރާ ފަރާތުން ދަޢުވާގައި ބުނެފައިވަނީ، ...ކަމަށާއި، ...ކަމަށެވެ. / މި ދަޢުވާއަށް ދިފާޢުކުރަމުން ދަޢުވާ ލިބޭ ފަރާތުން ...އަށް އެއްބަސްވެފައިވާއިރު، ...އަށް އިންކާރުކޮށް ބުނެފައިވަނީ، ...ކަމަށެވެ. / ދެފަރާތުން ދެއްކި ވާހަކަތަކާއި ހުށަހެޅުނު ލިޔެކިޔުންތަކަށް ބަލާއިރު، މި މައްސަލައިގައި ގޮތެއް ކަނޑައަޅަންޖެހޭ ސުވާލުތަކަކީ އަންނަނިވި ސުވާލުތަކެވެ. / ...ކަން ފާހަގަކުރެވެއެވެ. / ...ކަމަށް ޤަބޫލުނުކުރެވެއެވެ. / ...ކަން ޝަރީޢަތަށް އެނގެން އޮވެއެވެ. / ...ހެކިބަހަށް ބަރޯސާވެވޭނެ ހަމައެއް ނެތެވެ. / ޖުމްލަކޮށް ބަލާއިރު، ... / ކަންމިހެން އޮތުމުން، ... / އެހެންކަމުން، ... / quoting a law: [ޤާނޫނު] ގެ X ވަނަ މާއްދާގެ (ހ) ގައިވަނީ؛ \"...\" މިފަދައިންނެވެ. — quote a section's wording ONLY word for word from ACT TEXT (supplied with the task) or from wording the magistrate supplied; otherwise paraphrase the rule (the rules above are paraphrases).",
"",
"CITATION AND NUMBERS: first mention with number (ޤާނޫނު ނަންބަރު 32/2021 (މަދަނީ އިޖުރާއަތުގެ ޤާނޫނު)), then the short name; sub-sections by their Thaana letters exactly as the Act letters them, in the order (ހ) (ށ) (ނ) (ރ) (ބ) (ޅ) (ކ) (އ) (ވ); where these rules write a Latin letter it stands for (a)=(ހ), (b)=(ށ), (n)=(ނ), (r)=(ރ), and where ACT TEXT is supplied take the letter from it; numbered items ( 1 ) as in the Act. Money: 35,000.00ރ. (ތިރީސް ފަސްހާސް ރުފިޔާ). Days: 30 (ތިރީސް) ދުވަސް. Dates Gregorian: 10 ފެބްރުއަރީ 2025. Punctuation ، ؛ ؟ . ; versus ވ. Paragraphs numbered 1. 2. 3. continuously through the whole judgement; sub-points 8.1; lists (ހ) (ށ). No footnotes, no markdown.",
"",
"PRECEDENT (Supreme Court and High Court of the Maldives). The judgments listed under PRECEDENTS IN USE were matched to each question by the legal point decided. Use every one of them in the part for its question. One marked READ AND CONFIRMED has been checked by the magistrate against the judgment; one marked NOT YET READ comes from a summary: paraphrase it closely, never quote it, and add the mark given for it after its first citation.",
"- Cite ONLY those judgments. Never cite, name or allude to any other case, and never write that the higher courts have held something without one of them. Where no precedent is confirmed for a question, decide it on the statute and the evidence and cite no case.",
"- Cite each judgment ONLY in the part that decides the question it is listed for, and ONLY for what it HELD. Never widen it, never use it for another point, never attribute to it anything not in HELD or in the court's own words supplied.",
"- Place it after the statutory rule. First citation: [parties exactly as given] ([neutral citation if any], [case number]) ޤަޟިއްޔާގެ [paragraph] ވަނަ ޕެރެގްރާފުގައި ... naming the court: ދިވެހިރާއްޖޭގެ ސުޕްރީމް ކޯޓުން / ދިވެހިރާއްޖޭގެ ހައިކޯޓުން. Judgments without a neutral citation are cited by case number. Later citations: the neutral citation or case number alone.",
"- Where the court's own words are supplied you may quote them exactly, in quotation marks, as the Supreme Court does: ...ބަޔާންކޮށްފައިވަނީ؛ \"...\" މިފަދައިންނެވެ. Where they are not supplied, state the holding in your own Dhivehi and use NO quotation marks.",
"- Then APPLY it: say in one or two sentences why the facts found here fall within that holding, and deal with any difference listed. A precedent that is merely recited and not applied is a defect. The magistrate court follows the higher courts (Constitution art. 143(d) [Thaana (ރ)]); where a Supreme Court and a High Court holding differ, follow the Supreme Court and say so.",
"",
"STATUTES. Cite a provision only where it actually governs the point being decided, never because it appears in these rules. The provisions summarised above are paraphrases prepared for this desk: describe what a section provides only as far as that paraphrase, ACT TEXT or the magistrate's confirmed law goes, and quote a section's wording only word for word from ACT TEXT or where the magistrate supplied it. If the point is not governed by any provision supplied, reason on the evidence and say nothing about statute. Never give a section number you were not given.",
"",
"OTHER STATUTES AVAILABLE (cite only where they govern the point): Constitution arts. 42, 142, 143(d) [Thaana (ރ)]; Judicature Act 22/2010 (cite in Dhivehi as ޤާނޫނު ނަންބަރު 22/2010 (ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ޤާނޫނު)); Contract Act 4/91 (ކޮންޓްރެކްޓާބެހޭ ޤާނޫނު: s.13 a contract not freely made is void; s.16 misrepresentation; s.20(a); s.22 frustration); Land Act 1/2002; Companies Act 10/96; Interpretation Act 4/2011.",
"",
"SHARI'AH: statutes first; add a verse or maxim only where it bears on a question and say why; cite as: ...ކަން، ކީރިތި ޤުރުއާނުގެ [Arabic with harakat] ﴿سورة: رقم﴾ މި ވަޙީ ބަސްފުޅުން އެނގެއެވެ. (މާނައަކީ: ...) [ޔަގީންކުރައްވާ: އާޔަތުގެ ނައްޞާއި މާނަ]. Allowed verses: 5:1 يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ ; 2:282 يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا تَدَايَنتُم بِدَيْنٍ إِلَىٰ أَجَلٍ مُّسَمًّى فَاكْتُبُوهُ ; 2:280 وَإِن كَانَ ذُو عُسْرَةٍ فَنَظِرَةٌ إِلَىٰ مَيْسَرَةٍ ; 4:29 لَا تَأْكُلُوا أَمْوَالَكُم بَيْنَكُم بِالْبَاطِلِ إِلَّا أَن تَكُونَ تِجَارَةً عَن تَرَاضٍ مِّنكُمْ ; 4:58 وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ ; 49:6 إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا ; 2:283 وَلَا تَكْتُمُوا الشَّهَادَةَ ; 65:2 وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِّنكُمْ ; 6:164 وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ. Maxims (call them ޝަރުޢީ ޤާޢިދާ, never hadith unless sure): البينة على المدعي واليمين على من أنكر ; الأصل براءة الذمة ; اليقين لا يزول بالشك ; الضرر يزال ; العادة محكمة.",
"",
"PARTIES: ދަޢުވާކުރާ ފަރާތް / ދަޢުވާ ލިބޭ ފަރާތް.",
"HEADER BLOCK (plain lines): court name; ޤަޟިއްޔާ ނަންބަރު: ...; ޝަރީޢަތް ނިމުނުގޮތް; [party] ވ. [party]; ފަނޑިޔާރު: [ފަނޑިޔާރުގެ ނަން]; ނިމުނު ތާރީޚު: ...; each party with ޤާނޫނީ ވަކީލު: ...; then a catchwords line: މަދަނީ – key subjects separated by \" – \". Use [ ] placeholders for anything not given."
].join("\n");


const RULES_CC = [
"",
"FORMAT: FIRST-INSTANCE (CIVIL COURT) FORMAT. This takes precedence over HEADINGS, HEADER BLOCK, the ޙުކުމް wording and the money format above wherever they differ. It follows how the Civil Court of the Maldives (a trial court at the same level as the magistrate court) writes its judgements (e.g. 1574-CVC-2026, 4851-CVC-2025, 196-CVCHD-2026, 4014-CVC-2021).",
"- Write ދަޢުވާލިބޭ ފަރާތް (joined) and ދަޢުވާކުރާ ފަރާތް.",
"- HEADER (cover and parties, plain lines, in this order): بسم الله الرحمن الرحيم / the court name / ޝަރީޢަތް ނިމުނުގޮތް / the case number / [ދަޢުވާކުރާ ފަރާތް] ވ. [ދަޢުވާލިބޭ ފަރާތް] / a one-line subject in Dhivehi naming the kind of claim (e.g. ދަރަނި ހޯދައިދިނުމަށް އެދި ހުށަހަޅާފައިވާ މައްސަލަ) / ޝަރީޢަތް ބެލި ފަނޑިޔާރު / މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / ނިމުނު ތާރީޚު / [Hijri date, e.g. 29 ޖުމާދަލްއޫލާ 1448] / [Gregorian date, e.g. 09 ނޮވެމްބަރު 2026] / a blank line / ދަޢުވާކުރާ ފަރާތް / [name] / [address] / (އައިޑީ ކާޑު ނަންބަރު: [ ]) (for a company: ރަޖިސްޓްރީ ނަންބަރު) / ދަޢުވާލިބޭ ފަރާތް / the same / ދަޢުވާ ރަޖިސްޓްރީކުރެވުނު ތާރީޚު / [Hijri] / [Gregorian]. Several parties on one side: number them 1- 2- 3-. Use [ ] placeholders for anything not given; never compute a Hijri date yourself, leave [ހިޖުރީ ތާރީޚު] if not given.",
"- BODY HEADINGS, only these, each on its own line: ދަޢުވާގެ ޚުލާޞާ; ފާހަގަކުރެވުނު ނުކުތާތައް; ޝަރީޢަތުގެ ޚަރަދު (only if costs were claimed or ordered); އިސްތިއުނާފުކުރުން; ޙުކުމް. Inside ފާހަގަކުރެވުނު ނުކުތާތައް use short descriptive subheadings (each on its own line, worded after the point, e.g. ދަޢުވާލިބޭ ފަރާތުގެ ދިފާޢު / ހުށަހެޅުނު ހެކި / [the question as a phrase]). No ތަޢާރުފު, no މައްސަލަ ނިންމަން ފެންނަ ގޮތް.",
"- ދަޢުވާގެ ޚުލާޞާ: ONE paragraph, numbered 1.: މިއީ، [ދަޢުވާކުރާ ފަރާތް] ([ID]) (\"ދަޢުވާކުރާ ފަރާތް\") އިން، [ދަޢުވާލިބޭ ފަރާތް] ([ID]) (\"ދަޢުވާލިބޭ ފަރާތް\") ގެ މައްޗަށް، [the facts in one or two sentences] ...ހޯދައިދިނުމަށް އެދި ހުށަހަޅާފައިވާ ދަޢުވާއެކެވެ.",
"- ފާހަގަކުރެވުނު ނުކުތާތައް: numbered paragraphs continuing from 2.; sub-points 2.1, 2.2 (each ending ،  and the last ending މިއެވެ. when it is a list); lettered points written as (ހ) ފުރަތަމަ ކަމަކީ، ... (ށ) ދެވަނަ ކަމަކީ، ... (ނ) ތިންވަނަ ކަމަކީ، ... when the court sets out several reasons. Order: what the Claimant relies on; the defence (what is admitted, what is denied and why); the course of the case where it matters (preliminary hearing, settlement attempt, interim orders, closing of hearings, decided without closing statements if so); the burden and standard of proof once; the evidence as it bears on each point; then each question under its own subheading with the evaluation, the law, the precedent if selected, and the finding, ending with a clear sentence such as ...ކަމަށް ޝަރީޢަތަށް ސާބިތުވެއެވެ. / ...ކަމަށް ޝަރީޢަތަށް ނުފެނެއެވެ. Refer to the court as ޝަރީޢަތް (ޝަރީޢަތަށް ފާހަގަކުރެވެއެވެ).",
"- Citing: laws as ޤާނޫނު ނަންބަރު 32/2021 (މަދަނީ އިޖުރާއަތުގެ ޤާނޫނު) ގެ 252 ވަނަ މާއްދާގެ (ނ); precedents as ދިވެހިރާއްޖޭގެ ސުޕްރީމް ކޯޓުގެ ނަންބަރު 2022/SC-A/81 ޤަޟިއްޔާއިން ... / ދިވެހިރާއްޖޭގެ ހައިކޯޓުގެ ނަންބަރު 2023/HC-A/273 ([parties]) ޤަޟިއްޔާގައި ...; the court's own earlier cases by number (e.g. ... ނަންބަރު 96-CVC-2026 ޤަޟިއްޔާއިން). Keep the CASE LAW and flag rules above.",
"- Money: 740,000/-ރ (ހަތްލައްކަ ސާޅީސްހާސް ރުފިޔާ); with laari 2,116,473/92ރ (words for both parts). Days: 14 (ސާދަ) ދުވަސް.",
"- ޝަރީޢަތުގެ ޚަރަދު (if any): who pays, how much, why (s.270-272), numbered paragraphs.",
"- އިސްތިއުނާފުކުރުން: ONE numbered paragraph (continue the numbering): މި ޝަރީޢަތް އިސްތިއުނާފުކުރެވޭނީ ދިވެހިރާއްޖޭގެ ހައިކޯޓަށެވެ. އިސްތިއުނާފުކުރަން އެދި ހުށަހަޅަންޖެހޭނީ ޙުކުމްކުރާ ތާރީޚުން ފެށިގެން 30 (ތިރީސް) ދުވަސް ތެރޭގައެވެ. ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު ޙުކުމްކުރާ ދުވަހު ނުލިބިއްޖެނަމަ، ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު ލިބޭ ތާރީޚުން ފެށިގެން 30 (ތިރީސް) ދުވަސް ތެރޭގައި އިސްތިއުނާފުކުރަންވާނެއެވެ. (Civil Procedure Act s.283(a),(b); where a party had no lawyer this paragraph is the explanation s.268 requires.)",
"- ޙުކުމް: NO paragraph numbers and NO (1) (2) list. One paragraph, or one paragraph per order: ދެންފަހެ، ބަޔާންވެދިޔަ ސަބަބުތަކަށްޓަކައި، [the finding in one sentence]، ... For a payment order write the s.262 elements as prose: [amount in figures and words] ([date]) ން ފެށިގެން [N] ([N in words]) ދުވަހުގެ ތެރޭގައި / ބައިބައިކޮށް (each instalment, its due date, the last date)، [payer] ([ID]) އިން [payee] ([ID]) އަށް ދައްކައިދިނުމަށް ... A dismissed part: ...ގެ ދަޢުވާ ބާޠިލުކޮށް / ރައްދުކޮށް ... End the last paragraph with the closing line chosen (ޙުކުމްކޮށްފީމެވެ. joined to the sentence: ...ދައްކައިދިނުމަށް ޙުކުމްކޮށްފީމެވެ.). Then the signature lines: މި ޝަރީޢަތް ބެލި ފަނޑިޔާރު / ސޮއި: ______ / މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / [ކޯޓުގެ ސިއްކަ]. Do not repeat the appeal text here.",
"- Length and tone: plain and direct like the Civil Court; no rhetorical openings; every finding tied to a piece of evidence or a provision."
].join("\n");

const RULES_HS = [
"",
"FORMAT: THE MAGISTRATE'S FORMAT. Supreme Court standard of writing and the Supreme Court HEADINGS above, exactly (ތަޢާރުފު; މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް; ދެފަރާތުން ހުށަހެޅި ހެކި; one heading per question; ޚަރަދު if any; މައްސަލަ ނިންމަން ފެންނަ ގޮތް; ޙުކުމް), combined with the Civil Court's practice on the points below. Where this block differs from the rules above, this block wins.",
"- HEADER (replaces HEADER BLOCK): the cover and parties page as the Eydhafushi Magistrate Court issues them (e.g. 2025-F10C-CIV-56). Plain lines, in this order: [ރަސްމީ ނިޝާން] / މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު / the case number / the court register number in square brackets with spaces, e.g. [ 55-2025 ] / ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު / [ދަޢުވާކުރާ ފަރާތް] ވ. [ދަޢުވާ ލިބޭ ފަރާތް] / މައްސަލައިގެ ބާވަތް / [the kind of claim in a word or two, e.g. ދަރަނި] / މައްސަލަ ބެލި ފަނޑިޔާރު / ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓުގެ މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / blank line / the three dates, each as three lines (label, Hijri, Gregorian): ހުށަހެޅުނު ތާރީޚު; ބަލައިގަތް ތާރީޚު; ނިމުނު ތާރީޚު / [ކޯޓުގެ ސިއްކަ] / a line ===== (new page) / the parties page: މައްސަލަ ހުށަހެޅި ފަރާތް / one line per party: [name] / [island] / then މައްސަލަ ރައްދުވާ ފަރާތް / the same / blank line / the catchwords line (e.g. މަދަނީ - ދަރަނި - ފައިސާ އަނބުރާ ދެއްކުން.) / a line ===== (new page) / بسم الله الرحمن الرحيم / [ދަޢުވާކުރާ ފަރާތް] ވ. [ދަޢުވާ ލިބޭ ފަރާތް] (the title line that opens the body) / blank line / the page frame, in square brackets on two lines: [ކޮންމެ ޞަފްޙާއެއްގެ މަތީގައި: ވާތްފަރާތުގައި [case number]، ކަނާތްފަރާތުގައި ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު] and [ކޮންމެ ޞަފްޙާއެއްގެ ތިރީގައި: [the page footer from the input] / ޞަފްޙާ: [Y] ގެ [X]]. ID card numbers and counsel are NOT on the cover or parties page: they go in footnotes at the first mention in ތަޢާރުފު. Never compute a Hijri date; leave [ހިޖުރީ ތާރީޚު] unless given.",
"- The court refers to itself as ޝަރީޢަތް (ޝަރީޢަތަށް ފާހަގަކުރެވެއެވެ / ޝަރީޢަތަށް ފެނެއެވެ / ޝަރީޢަތަށް ސާބިތުވެއެވެ), never މި ކޯޓު, except in the jurisdiction sentence (މި ކޯޓަށް ބެލުމުގެ ބާރު). The judge is މެޖިސްޓްރޭޓް.",
"- WHAT MUST BE DECIDED EXPRESSLY (as the Civil Court does), each where it arises on the input, never invented: jurisdiction (Judicature Act 22/2010 Schedule 5) in ތަޢާރުފު; any objection that the claim has no cause of action against a respondent, that it was already decided (res judicata, earlier case by number), or that the claimant lacks standing, decided first, before the merits, under its own question heading; who carries the burden under Civil Procedure Act s.139 (facts not denied are taken as admitted, s.139(ބ); a positive version must be proved by the one asserting it, s.139(ނ); unless the sum is clearly admitted the Claimant must prove it, s.139(ރ)); and, for money claims, whether the documents produced prove the exact sum (Evidence Act 11/2022 s.137), showing the arithmetic.",
"- ޚަރަދު (only if costs were claimed or ordered): reason it under Civil Procedure Act s.270-272 and s.274: whether costs are awarded, who pays, how much, by when; whether each item was necessary, reasonable and proportionate; the s.272(a) factors (conduct, partial success, settlement offers, complexity, time, delay).",
"- APPEAL: the LAST numbered paragraph of the މައްސަލަ ނިންމަން ފެންނަ ގޮތް part (continue the paragraph numbering), worded: މި ޝަރީޢަތް އިސްތިއުނާފުކުރެވޭނީ ދިވެހިރާއްޖޭގެ ހައިކޯޓަށެވެ. އިސްތިއުނާފުކުރަން އެދި ހުށަހަޅަންޖެހޭނީ ޙުކުމްކުރާ ތާރީޚުން ފެށިގެން 30 (ތިރީސް) ދުވަސް ތެރޭގައެވެ. ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު ޙުކުމްކުރާ ދުވަހު ނުލިބިއްޖެނަމަ، ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު ލިބޭ ތާރީޚުން ފެށިގެން 30 (ތިރީސް) ދުވަސް ތެރޭގައި އިސްތިއުނާފުކުރަންވާނެއެވެ. (s.283(a),(b); for a party without a lawyer this is the explanation s.268 requires.) Do NOT repeat the appeal line in the ޙުކުމް.",
"- ޙުކުމް: \"ދެންފަހެ، އިސްވެ ބަޔާންކުރެވުނު ސަބަބުތައް އެހެން ހުރުމާއެކު،\" then numbered orders (1) (2) ... meeting s.262 (sum in figures and words, payer, payee, start date, completion date, each instalment and its due date), costs, effective date if different; then the closing line; then: ޙުކުމް ކުރި ތާރީޚު: [Hijri] / [Gregorian]; then the signature lines: މި ޝަރީޢަތް ބެލި ފަނޑިޔާރު / ސޮއި: ______ / މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / [ކޯޓުގެ ސިއްކަ]. No paragraph numbers in this part.",
"- WORDING: Supreme Court wording throughout (ދަޢުވާ ލިބޭ ފަރާތް as two words; money 35,000.00ރ. (ތިރީސް ފަސްހާސް ރުފިޔާ); Gregorian dates in the body), EXCEPT that the court refers to itself as ޝަރީޢަތް and the cover carries Hijri and Gregorian dates. Law 22/2010 is ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ޤާނޫނު.",
"- EVERY POINT ANSWERED: every disputed fact and every legal argument either party raised (the questions, and each line under OTHER POINTS) gets a reasoned answer, including those rejected: state the point, the evidence or law on it, and why it is accepted or rejected. Never leave a submission unanswered; never answer one that was not raised.",
"- EACH QUESTION IN SUPREME COURT ORDER: one heading per question, worded after it; questions on the evidence (admissibility, weight) first, then questions of fact, then questions of law, each building on the earlier answers. Under each heading, in this order: (1) the facts that bear on the question, with the evidence weighed (internal and external consistency, material or minor inconsistencies, corroboration, interest or relationship of a witness, opportunity to observe, hearsay under s.346, records under s.347) and the facts found on it, stated as such (...ކަން ޝަރީޢަތަށް ސާބިތުވެއެވެ.); (2) the rule: statute first (paraphrased unless the wording is in ACT TEXT or was supplied), then binding precedent, then any Qur'anic verse or ޝަރުޢީ ޤާޢިދާ that genuinely bears on it; (3) the application of the rule to those facts, answering each argument either party made on the point; (4) one closing sentence answering the question. Later questions refer back to findings already made rather than repeating them.",
"- PHRASES from the Supreme Court judgements (use and vary; replace މި ކޯޓު with ޝަރީޢަތް): ދަޢުވާކުރާ ފަރާތުން ދަޢުވާގައި ބުނެފައިވަނީ، ...ކަމަށާއި، ...ކަމަށެވެ. / މި ދަޢުވާއަށް ޖަވާބުދާރީވަމުން ދަޢުވާ ލިބޭ ފަރާތުން ބުނެފައިވަނީ، ...ކަމަށެވެ. / ...ކަމަށް [ފަރާތް] ގެ ފަރާތުން ފާހަގަކޮށްފައިވެއެވެ. / މި މައްސަލައިގެ ޝަރީޢަތުގެ މަރުޙަލާގައި، ... / ދެފަރާތުން ދެއްކި ވާހަކަތަކާއި ހުށަހެޅުނު ލިޔެކިޔުންތަކަށް ބަލާއިރު، މި މައްސަލައިގައި ގޮތެއް ކަނޑައަޅަންޖެހޭ ސުވާލުތަކަކީ އަންނަނިވި ސުވާލުތަކެވެ. / މި ހެކިބަސް ވަޒަންކުރުމުގައި، ހެކިބަސް އެތެރެފުށުން އެއްގޮތްތޯއާއި، މައްސަލައިގައިވާ އެހެން ހެކިތަކާ ބޭރުފުށުން އެއްގޮތްތޯ ބަލާފައިވެއެވެ. / ...ގެ ހެކިބަހާއި ...ގެ ހެކިބަހުގައި ޖައުހަރީ އެއްވެސް ތަފާތެއް ނެތްކަން ފާހަގަކުރެވެއެވެ. / ...ގެ ހެކިބަހަށް ބާރުލިބޭ ފަދަ އިތުރު ހެއްކެއް ނުވަތަ ޤަރީނާއެއް ހުށަހެޅިފައި ނުވާކަން ފާހަގަކުރެވެއެވެ. / ...ކަން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކުން ސާބިތުވެއެވެ. / ...ކަމަށް ޤަބޫލުކުރެވެއެވެ. / ...ކަމަށް ޤަބޫލުނުކުރެވެއެވެ. / ...ކަމަށް ބުނެވޭނެ ޖާގައެއް ނެތްކަން ފާހަގަކުރެވެއެވެ. / ...ހެކިބަހަށް ބަރޯސާވެވޭނެ ހަމައެއް ނެތެވެ. / [ޤާނޫނު] ގެ [X] ވަނަ މާއްދާގައި ބަޔާންކޮށްފައިވާ ގޮތުން، ... / މިކަމާ ގުޅޭގޮތުން، ... ދިވެހިރާއްޖޭގެ ސުޕްރީމް ކޯޓުން ނިންމަވާފައި އެބައޮތެވެ. / މިގޮތުން މި މައްސަލައަށް ބަލާއިރު، ... / މި އުޞޫލު މި މައްސަލައަށް ތަޠުބީޤުކުރާއިރު، ... / ކަންމިހެން އޮތުމުން، ... / އެހެންކަމުން، ... / މީގެ އިތުރުން، ... / ...ކަމުގައި ކަނޑައަޅަން ޖެހެއެވެ. / ...ކަމަށް ޝަރީޢަތަށް ފެނެއެވެ. / އިސްވެ ބަޔާންވެދިޔަ ކަންކަން އެގޮތަށް ހުރުމުން، ...ކަނޑައަޅައި މި މައްސަލަ ނިންމަން ފެނެއެވެ.",
"- FOOTNOTES (as the Eydhafushi court does), from ތަޢާރުފު to މައްސަލަ ނިންމަން ފެންނަ ގޮތް: references go in footnotes, not in the running text. Footnote: each party's and witness's ID card number at first mention (ދިވެހި ރައްޔިތެއްކަން އަންގައިދޭ ކާޑު ނަންބަރު: A000000; a company: ރަޖިސްޓްރީ ނަންބަރު: [ ]); counsel; the reference of each document relied on (number, date, issuing office); the record of each statement or testimony relied on ([name] [date] ގައި ދީފައިވާ ބަޔާން (ރަޖިސްޓަރު ނަންބަރު: [ ]، ސފ: [ ])); the provision of a law cited in passing; the full citation of each precedent. Put a superscript number (¹ ² ³ …) right after the word or sentence it supports. After the body of the part, write a line of underscores (__________) and then each footnote on its own line, beginning with its superscript number. Number footnotes continuously through the whole judgement; the task gives the next number. A reference not in the input is a [ ] placeholder, never invented. Footnotes carry references only, never reasoning or findings. The ޙުކުމް and the annex have no footnotes; in the ޙުކުމް write ID numbers in brackets after the names as the order must stand alone.",
"- ANNEX (the last part, after the signature): heading ޝަރީޢަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް, then these subheadings, each ending with a colon and followed by one line per item beginning with •: ޝަރީޢަތަށް ހުށަހެޅިފައިވާ ލިޔެކިޔުންތައް: / ދަޢުވާކުރާ ފަރާތުގެ ބަޔާން: / ދަޢުވާ ލިބޭ ފަރާތުގެ ބަޔާން: / ހެކިންގެ ބަޔާންތައް: (leave out a subheading with nothing under it). Each item names the document or statement, who made it, its date and its reference as given in the input. No paragraph numbers and no footnotes in the annex.",
"- Precedent citations as the Supreme Court writes them, naming the court: [parties] ([neutral citation], [case number]) ... ދިވެހިރާއްޖޭގެ ސުޕްރީމް ކޯޓުން / ދިވެހިރާއްޖޭގެ ހައިކޯޓުން ...; the court's own earlier cases by number."
].join("\n");
const rulesFor = f => RULES + (!f || f.format==="hs" || !f.format ? "\n"+RULES_HS : f.format==="cc" ? "\n"+RULES_CC : "") + standingText();
const TRACK = {small:"small claims track (s.178)",fast:"fast track (s.179)",large:"large claims track (s.180)"};
const HOW = {trial:"after a full trial (s.260)",default:"in the absence of the Respondent (s.115-118)",admission:"on the Respondent's admission (ch.11)",summary:"without a trial (s.164)"};
function caseText(f){
  const ev = f.evidence.filter(e=>e.title||e.summary).map((e,i)=>"  "+(i+1)+". ["+e.party+"; "+e.kind+"] "+e.title+(e.ref?" (reference: "+e.ref+")":" (reference: not given)")+": "+e.summary+(e.cross?"\n     Cross/re-examination: "+e.cross:"")).join("\n") || "  (none given)";
  const iss = f.issues.filter(x=>x.q.trim()).map((x,i)=>"  Q"+(i+1)+" ("+(x.kind==="law"?"question of law":x.kind==="evidence"?"question on the evidence: admissibility or weight":"question of fact")+"): "+x.q+"\n     FINDING: "+x.finding+"\n     REASONS: "+x.reasons).join("\n") || "  (none given)";
  const pay = num(f.payAmount) ? [
    "  Total: MVR "+f.payAmount, "  Payer: "+(f.payer||R), "  Payee: "+(f.payee||C),
    "  Starts: "+(f.payStart||"[not given - flag]"), "  Completed by: "+(f.payEnd||"[not given: s.264(a) default 14 days - flag]"),
    f.instalments ? "  Instalments: MVR "+(f.instAmount||"[?]")+" each; due: "+(f.instDates||"[?]") : "  Instalments: no",
    "  Interest: "+(f.interestOrder||"none") ].join("\n") : "  (no payment order)";
  return [
    "Case number: "+(f.caseNo||"[ޤަޟިއްޔާ ނަންބަރު]")+"; court register number: "+(f.regNo||"[ރަޖިސްޓަރީ ނަންބަރު]")+"; filed: "+(f.filedOn||"[ތާރީޚު]")+"; accepted: "+(f.acceptedOn||"[ތާރީޚު]")+"; judgement date: "+(f.judgedOn||"[ތާރީޚު]"),
    "Page footer: "+(f.courtFooter||"މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު، [މަގު]، ބ. އޭދަފުށި، ދިވެހިރާއްޖެ، ފޯން: 6608313، އީމެއިލް: info@b-eydhafushi.court.gov.mv"),
    "Kind of claim: "+f.claimType+"; track: "+(TRACK[f.track]||"not stated")+"; decided "+HOW[f.decidedBy],
    "Claimant: "+(f.claimant||C)+"; counsel: "+(f.claimantCounsel||"[ ]"),
    "Respondent: "+(f.respondent||R)+"; counsel: "+(f.respondentCounsel||"[ ]"),
    "Capacity / other parties: "+(f.capacity||"-"),
    "CLAIM (s.91-92): summary: "+f.claimSummary+"\n  Facts relied on: "+f.claimFacts+"\n  Relief sought: "+f.remedy+"\n  Amount claimed: "+(f.amountClaimed||"-")+" ("+(f.amountBasis||"-")+")\n  Interest claimed: "+(f.interestClaimed||"none")+"\n  Damages claimed: "+(f.damagesClaimed||"none")+"\n  Costs claimed: "+(f.costsClaimed?"yes":"no"),
    "DEFENCE (s.139-140): admitted: "+(f.defAdmitted||"-")+"\n  Denied, reasons and own version: "+(f.defDenied||"-")+"\n  Put to proof: "+(f.defProof||"-")+"\n  Amount admitted: "+(f.admittedAmount||"-")+"\n  Set-off: "+(f.setOff||"-")+"\n  Counterclaim: "+(f.counterclaim||"-"),
    "REPLY (s.146): "+(f.reply||"-"),
    "COURSE OF THE CASE: preliminary hearing/settlement: "+(f.prelim||"-")+"\n  Interim orders: "+(f.interim||"-")+"\n  Other procedure: "+(f.procedure||"-")+"\n  Hearings closed: "+(f.closedOn||"-"),
    "EVIDENCE (in order produced):\n"+ev,
    "QUESTIONS AND THE MAGISTRATE'S FINDINGS (decide each, s.265):\n"+iss,
    "OTHER POINTS RAISED BY THE PARTIES, WITH THE MAGISTRATE'S ANSWERS (every one must be answered with reasons):\n"+(f.args||"-"),
    "General view of witnesses: "+(f.credibility||"-"),
    "Laws to cite (given by the magistrate): "+(f.law||"-")+"\n"+caseLawText(f)+"\nShari'ah principles to include: "+(f.shariah||"-"),
    "OUTCOME: claim "+({full:"succeeds in full",part:"succeeds in part",dismissed:"is dismissed"})[f.outcome]+(f.counterOutcome?"; counterclaim: "+f.counterOutcome:""),
    "PAYMENT ORDER (s.262):\n"+pay,
    "OTHER ORDERS:\n"+(f.otherOrders||"-"),
    "Takes effect from: "+(f.enforceDate||"date of judgement")+"\nCosts: "+(f.costsOrder||"no order made"),
    "Closing line of the ḥukum: "+f.closing,
    "Voice: "+(f.voice==="first"?"mainly impersonal; first person (އަހުރެން ދެކެމެވެ) allowed for the magistrate's own considered view":"impersonal throughout; the court refers to itself as ޝަރީޢަތް (ޝަރީޢަތަށް ފެނެއެވެ, ޝަރީޢަތަށް ފާހަގަކުރެވެއެވެ)"),
    "Other notes: "+(f.notes||"-")
  ].join("\n");
}
function buildPlan(f){
  if(f.format==="cc"){
    const q=[{k:"header",h:"",d:"the HEADER (cover and parties lines) only, as set out under FORMAT"},
      {k:"sum",h:"ދަޢުވާގެ ޚުލާޞާ",d:"the ދަޢުވާގެ ޚުލާޞާ part only (one paragraph, numbered 1.)"},
      {k:"pts",h:"ފާހަގަކުރެވުނު ނުކުތާތައް",d:"the FIRST portion of ފާހަގަކުރެވުނު ނުކުތާތައް only: what the Claimant relies on, the defence, the course of the case, the burden and standard of proof and the evidence produced, using short subheadings. Do NOT decide any question yet"}];
    f.issues.filter(x=>x.q.trim()).forEach((x,i)=>q.push({k:"q"+i,h:null,d:"the next portion of ފާހަގަކުރެވުނު ނުކުތާތައް deciding question Q"+(i+1)+" only (\""+x.q+"\"). Its first line is a short Dhivehi subheading worded after that question (a subheading, not a main heading). Do not decide the other questions here"}));
    if(f.costsClaimed || (f.costsOrder.trim() && !/no order/i.test(f.costsOrder))) q.push({k:"costs",h:"ޝަރީޢަތުގެ ޚަރަދު",d:"the ޝަރީޢަތުގެ ޚަރަދު part only"});
    q.push({k:"appeal",h:"އިސްތިއުނާފުކުރުން",d:"the އިސްތިއުނާފުކުރުން part only (one numbered paragraph, as set out under FORMAT)"});
    q.push({k:"hukum",h:"ޙުކުމް",d:"the ޙުކުމް part only, as set out under FORMAT: unnumbered paragraph(s) beginning ދެންފަހެ، ބަޔާންވެދިޔަ ސަބަބުތަކަށްޓަކައި، meeting s.262 in prose, ending with the closing line, then the signature lines"});
    return q;
  }
  const p=[{k:"header",h:"",d: f.format!=="sc" ? "the HEADER only (cover and parties lines, as set out under FORMAT)" : "the HEADER BLOCK only (plain lines, as set out under HEADER BLOCK)"},
    {k:"intro",h:"ތަޢާރުފު",d:"the ތަޢާރުފު part only"},
    {k:"bg",h:"މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް",d:"the މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް part only, ending with the paragraph that lists every question (Q1, Q2, ...) in order as (ހ) ...ތޯ؟ (ށ) ...ތޯ؟"}];
  if(f.evidence.some(e=>e.title||e.summary)) p.push({k:"ev",h:"ދެފަރާތުން ހުށަހެޅި ހެކި",d:"the ދެފަރާތުން ހުށަހެޅި ހެކި part only (burden and standard of proof, then the evidence by party, each witness's testimony in chief, cross-examination and re-examination in its own paragraph, neutrally"+((f.format==="hs"||!f.format)?"; do NOT weigh the evidence or find facts here: that is done under each question":"")+")"});
  if(f.format==="hs" || !f.format){
    const rank={evidence:0,fact:1,law:2};
    const qs=f.issues.map((x,i)=>[x,i]).filter(([x])=>x.q.trim()).sort((a,b)=>(rank[a[0].kind]||0)-(rank[b[0].kind]||0)||a[1]-b[1]);
    qs.forEach(([x,i])=>p.push({k:"q"+i,h:null,d:"the part deciding Q"+(i+1)+" only (\""+x.q+"\"), under a descriptive Dhivehi heading worded after that question, laid out as set out under EACH QUESTION IN SUPREME COURT ORDER, and answering any OTHER POINT that belongs to it. Do not decide the other questions in this part"}));
    if((f.args||"").trim()) p.push({k:"args",h:null,d:"a part answering every OTHER POINT raised by the parties that has not already been answered in an earlier part (check the judgement so far), each with its reasons, under a descriptive Dhivehi heading. If every point has already been answered, write one short paragraph saying so"});
  } else
  f.issues.filter(x=>x.q.trim()).forEach((x,i)=>p.push({k:"q"+i,h:null,d:"the part deciding question Q"+(i+1)+" only (\""+x.q+"\"), under a descriptive Dhivehi heading worded after that question. Do not decide the other questions in this part"}));
  if(f.costsClaimed || (f.costsOrder.trim() && !/no order/i.test(f.costsOrder))) p.push({k:"costs",h:"ޚަރަދު",d:"the ޚަރަދު part only"});
  const hs = f.format!=="sc";
  p.push({k:"concl",h:"މައްސަލަ ނިންމަން ފެންނަ ގޮތް",d: hs ? "the މައްސަލަ ނިންމަން ފެންނަ ގޮތް part only: one paragraph of conclusion, then the APPEAL paragraph as set out under FORMAT, numbered" : "the މައްސަލަ ނިންމަން ފެންނަ ގޮތް part only (one paragraph)"});
  p.push({k:"hukum",h:"ޙުކުމް",d: hs ? "the ޙުކުމް part only, as set out under FORMAT: opening line, numbered orders (1) (2) ..., the closing line, the date and the signature lines. No appeal line and no paragraph numbers in this part" : "the ޙުކުމް part only: opening line, numbered orders (1) (2) ..., the closing line, the appeal line, the date and signature lines. No paragraph numbers in this part"});
  if(hs) p.push({k:"annex",h:"ޝަރީޢަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް",d:"the ANNEX only, as set out under FORMAT, listing every document and statement in the EVIDENCE input with its reference"});
  return p;
}
const SUPD="⁰¹²³⁴⁵⁶⁷⁸⁹";
function lastFootNo(doc){
  let max=0; (doc.sections||[]).forEach(s=>{ const re=/^\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/gm; let m; while((m=re.exec(s.body))){ const n=Number([...m[1]].map(c=>SUPD.indexOf(c)).join("")); if(n>max) max=n; } });
  return max;
}
function lastParaNo(doc){
  let max=0; (doc.sections||[]).forEach(s=>{ const re=/^\s*(\d+)\.(?!\d)/gm; let m; while((m=re.exec(s.body))) max=Math.max(max,Number(m[1])); });
  return max;
}
const PLAIN = " Reply in plain text only: no JSON, no markdown, no commentary before or after.";
function promptPart(f, doc, item, warn){
  const start = lastParaNo(doc)+1;
  const sofar = (doc.header||doc.sections.length) ? fullText(doc) : "(nothing written yet)";
  const hsF = !f.format || f.format==="hs";
  const numbering = (item.k==="header"||item.k==="hukum"||item.k==="annex") ? "" : " Number its paragraphs continuously, starting at "+start+"."+(hsF ? " Its first footnote is "+(lastFootNo(doc)+1)+"." : "");
  const form = item.k==="header" ? " The first line of your reply must be exactly: HEADER" : " The first line of your reply is the heading"+(item.h?", exactly: "+item.h:"")+"; then a blank line; then the body.";
  return rulesFor(f)+"\n\n=== CASE INPUT FROM THE MAGISTRATE (inputs may be in English or Dhivehi; write in Dhivehi) ===\n"+caseText(f)+
    (warn&&warn.length?"\n\nCHECKS THE FORM RAISED (do not change the orders because of these): "+warn.join(" | "):"")+lawText(f,item.k)+
    outlineText(f,item)+"\n\n=== THE JUDGEMENT WRITTEN SO FAR ===\n"+sofar+
    "\n\n=== TASK ===\nWrite "+item.d+". Do not repeat earlier parts and do not write later parts."+numbering+form+PLAIN;
}
function promptRewrite(f, dv, idx, instr){
  const sec = dv.sections[idx];
  return rulesFor(f)+"\n\n=== CASE INPUT ===\n"+caseText(f)+lawText(f,"rewrite",sec.body+" "+(instr||""))+"\n\n=== THE CURRENT FULL JUDGEMENT (for context) ===\n"+fullText(dv)+
  "\n\n=== TASK ===\nRewrite ONLY the part headed \""+sec.heading+"\". The magistrate's instruction: "+(instr||"Improve the drafting while keeping every finding and fact the same.")+
  "\nKeep its paragraph numbers as they are now. Keep the same heading unless the instruction asks to change it. Never add findings or orders the magistrate did not give."+
  " The first line of your reply is the heading; then a blank line; then the body."+PLAIN;
}
function promptEnOne(sec, isHeader){
  return "Translate this part of a Maldivian magistrate court civil judgement from Dhivehi into formal British judicial English. Faithful, paragraph for paragraph, keeping paragraph and order numbers; nothing added, dropped or softened. Use: the Claimant / the Respondent / the Court; 'It is noted that', 'The Court finds that', 'Having regard to the foregoing', 'Accordingly'. Statutes by English short title (Law No. 32/2021 (Civil Procedure Act); Law No. 4/91 (Contract Act)); Thaana sub-section letters become (a) (b) (c); keep Arabic verses in Arabic followed by the English meaning; every [ޔަގީންކުރައްވާ: ...] becomes [VERIFY: ...]; case citations keep the neutral citation (e.g. [2026] SC 13) and transliterate party names into English. Headings: ދަޢުވާގެ ޚުލާޞާ = Summary of the Claim; ފާހަގަކުރެވުނު ނުކުތާތައް = Points Noted; ޝަރީޢަތުގެ ޚަރަދު = Costs of the Proceedings; އިސްތިއުނާފުކުރުން = Appeal; ޝަރީޢަތް ބެލި ފަނޑިޔާރު = Judge who heard the case; ތަޢާރުފު = Introduction; މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް = Background of the Case; ދެފަރާތުން ހުށަހެޅި ހެކި = Evidence Produced by the Parties; question headings as plain English; ޚަރަދު = Costs; މައްސަލަ ނިންމަން ފެންނަ ގޮތް = Conclusion; ޝަރީޢަތް ނިމުނުގޮތުގެ ރިޕޯޓު = Report of the Judgment; މައްސަލައިގެ ބާވަތް = Nature of the case; މައްސަލަ ބެލި ފަނޑިޔާރު = Judge who heard the case; ހުށަހެޅުނު / ބަލައިގަތް / ނިމުނު ތާރީޚު = Date filed / accepted / decided; މައްސަލަ ހުށަހެޅި ފަރާތް = Party who filed the case; މައްސަލަ ރައްދުވާ ފަރާތް = Party against whom the case was filed; ޝަރީޢަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް = Documents and Statements Submitted in the Case; keep superscript footnote markers where they are and translate the footnotes under the line of underscores; keep ===== lines and the bracketed page-frame lines (translated); ޙުކުމް = Judgment (orders begin 'Having regard to the reasons set out above, it is hereby ordered that:' and close 'Judgment delivered accordingly.').\n"+
  (isHeader ? "This is the header block (MAGISTRATE COURT OF B. EYDHAFUSHI, Case No., ...). The first line of your reply must be exactly: HEADER" : "The first line of your reply is the English heading; then a blank line; then the body.")+PLAIN+
  "\n\n=== DHIVEHI ===\n"+(isHeader?sec.body:sec.heading+"\n\n"+sec.body);
}
function parseReply(text, fixedHeading, isHeader){
  let t=String(text||"").replace(/^\s*```[a-z]*\s*/i,"").replace(/\s*```\s*$/,"").trim();
  const nl=t.indexOf("\n"); let first = nl<0 ? t : t.slice(0,nl).trim(); let rest = nl<0 ? "" : t.slice(nl+1).trim();
  first = first.replace(/^#+\s*/,"").replace(/^\*\*(.*)\*\*$/,"$1").trim();
  if(isHeader){ if(/^HEADER\b/i.test(first)) return {heading:"",body:rest}; return {heading:"",body:t}; }
  if(!rest) return {heading:fixedHeading||"",body:first};
  return {heading:first||fixedHeading||"",body:rest};
}

/* ---------- output ---------- */
function fullText(doc){ return [doc.header].concat(doc.sections.map(s=>s.heading+"\n\n"+s.body)).join("\n\n\n"); }
function grow(t){ t.style.height="auto"; t.style.height=Math.max(140,t.scrollHeight+4)+"px"; }
function partCard(doc, idx, lang){
  const isHeader = idx===-1;
  const sec = isHeader ? {heading:"",body:doc.header} : doc.sections[idx];
  const card=document.createElement("div"); card.className="part";
  const ph=document.createElement("div"); ph.className="ph";
  const tag=document.createElement("span"); tag.className="tag"; tag.textContent = isHeader ? "Header block" : "Part "+(idx+1); ph.appendChild(tag);
  if(!isHeader){
    const head=document.createElement("input"); head.type="text"; head.value=sec.heading; head.setAttribute("aria-label","Heading of part "+(idx+1));
    if(lang==="dv"){ head.dir="rtl"; head.lang="dv"; }
    head.oninput=()=>{ sec.heading=head.value; markStale(lang,idx); save(); };
    ph.appendChild(head);
  }
  const copy=document.createElement("button"); copy.className="btn small"; copy.textContent="Copy";
  copy.onclick=()=>copyText(isHeader ? doc.header : sec.heading+"\n\n"+sec.body, copy);
  ph.appendChild(copy); card.appendChild(ph);
  if(lang==="en" && S.out.enStale && S.out.enStale.includes(idx)){
    const st=document.createElement("div"); st.className="stale";
    st.appendChild(document.createTextNode("The Dhivehi of this part has changed since it was translated."));
    const b=document.createElement("button"); b.className="btn small"; b.textContent="Translate this part again"; b.onclick=()=>translateOne(idx,b);
    st.appendChild(b); card.appendChild(st);
  }
  const ta=document.createElement("textarea"); ta.value=isHeader?doc.header:sec.body;
  ta.setAttribute("aria-label", isHeader ? "Header block" : "Text of part "+(idx+1));
  if(lang==="dv"){ ta.dir="rtl"; ta.lang="dv"; }
  ta.oninput=()=>{ if(isHeader) doc.header=ta.value; else sec.body=ta.value; markStale(lang,idx); grow(ta); save(); };
  card.appendChild(ta); requestAnimationFrame(()=>grow(ta));
  if(lang==="dv" && !isHeader){
    const rw=document.createElement("div"); rw.className="rewrite";
    const inp=document.createElement("input"); inp.type="text"; inp.dir="auto"; inp.placeholder="Ask for a change to this part only, e.g. 'shorten the evaluation of the second witness'";
    inp.setAttribute("aria-label","Instruction for rewriting part "+(idx+1));
    const go=document.createElement("button"); go.className="btn small"; go.textContent="Rewrite this part"; go.onclick=()=>rewrite(idx,inp.value,go);
    rw.appendChild(inp); rw.appendChild(go); const km=document.createElement("button"); km.type="button"; km.className="btn small ghost"; km.textContent="Keep as a model"; km.title="After you have corrected this part, keep it as a model of your style for later judgements"; km.onclick=()=>addModel(sec.heading,sec.body); rw.appendChild(km); card.appendChild(rw);
  }
  return card;
}
function markStale(lang, idx){
  if(lang!=="dv" || !S.out || !S.out.en) return;
  S.out.enStale = S.out.enStale || [];
  if(!S.out.enStale.includes(idx)) S.out.enStale.push(idx);
}
function renderOut(){
  renderAudit();
  const dvBox=$("dvParts"), enBox=$("enParts"), pl=$("pointsList");
  dvBox.textContent=""; enBox.textContent=""; pl.textContent="";
  const has=!!(S.out && S.out.dv && (S.out.dv.header || S.out.dv.sections.length));
  ["copyAll","saveTxt","saveDoc"].forEach(id=>{ const el=$(id); if(el) el.hidden=!has; }); renderPaper();
  if(!has){
    const e=document.createElement("div"); e.className="empty"; e.textContent="No judgement yet. Complete the case file, confirm the precedents and approve the reasoning, then press Write the judgement.";
    dvBox.appendChild(e); enBox.appendChild(e.cloneNode(true));
    const li=document.createElement("li"); li.textContent="Nothing to check yet."; pl.appendChild(li); return;
  }
  if(S.out.dv.header) dvBox.appendChild(partCard(S.out.dv,-1,"dv"));
  S.out.dv.sections.forEach((_,i)=>dvBox.appendChild(partCard(S.out.dv,i,"dv")));
  const dvLeft = S.out.plan ? S.out.plan.length - S.out.next : 0;
  if(dvLeft>0 && !working){
    const e=document.createElement("div"); e.className="empty"; e.textContent=dvLeft+" part"+(dvLeft>1?"s":"")+" still to write. ";
    const b=document.createElement("button"); b.className="btn small primary"; b.textContent="Continue writing"; b.onclick=()=>writeParts();
    e.appendChild(b); dvBox.appendChild(e);
  }
  const en=S.out.en;
  if(en && (en.header || en.sections.some(Boolean))){
    if(en.header) enBox.appendChild(partCard(en,-1,"en"));
    en.sections.forEach((s,i)=>{ if(s) enBox.appendChild(partCard(en,i,"en")); });
  }
  const enDone = en && en.header && S.out.dv.sections.every((_,i)=>en.sections[i]);
  if(!enDone && !working){
    const e=document.createElement("div"); e.className="empty";
    e.textContent = dvLeft>0 ? "The English version is made once the Dhivehi is complete." : (en ? "Some parts are not translated yet. " : "The English version hasn't been made yet. ");
    if(dvLeft===0){ const b=document.createElement("button"); b.className="btn small"; b.textContent=en?"Continue translating":"Make the English version"; b.className="btn small primary"; b.onclick=()=>makeEnglish(); e.appendChild(b); }
    enBox.appendChild(e);
  }
  (S.out.points||[]).forEach(p=>{ const li=document.createElement("li"); li.textContent=p; pl.appendChild(li); });
  if(!(S.out.points||[]).length){ const li=document.createElement("li"); li.textContent="No points raised. Still check every [ޔަގީންކުރައްވާ] / [VERIFY] mark in the text."; pl.appendChild(li); }
}
/* ---------- Claude ---------- */
const samplePromise = (window.__cdC && window.__cdC.use) ? window.__cdC.use("sample") : Promise.resolve(null);
let ctl=null, working=false;
function busy(on,msg){
  working=on; $("createBtn").disabled=on; $("stopBtn").hidden=!on;
  if(on) status(msg);
}
function errText(e){
  const c=(e&&e.code)||"unknown";
  const t=({not_granted:"Claude isn't allowed to write for this page. Open the page's permissions, allow Claude, then try again.",
    sampling_disabled:"Claude isn't available for this account here.", capability_disabled:"Claude can't be used in this view of the page. Open it in the Claude app or claude.ai.",
    capability_removed:"This Claude app is too old for the page. Update the app or open it on claude.ai.", not_declared:"The page isn't set up to use Claude.",
    rate_limited:"Too many requests just now, or your usage limit was reached. Wait a little and try again.",
    session_expired:"Your sign-in has expired. Sign in again, then retry.", refused:"Claude declined this part. Rephrase the inputs and try again.",
    prompt_too_large:"The inputs are too long. Shorten the evidence summaries and try again.",
    empty_completion:"Nothing came back for this part. Try again.", upstream_error:"The connection to Claude dropped. Try again.",
    invalid_request:"The page sent a request Claude couldn't read.", cancelled:"Stopped."})[c] || "Something went wrong reaching Claude.";
  return t+(c!=="cancelled" ? " [error: "+c+(e&&e.message?" – "+String(e.message).slice(0,160):"")+"]" : "");
}
function liveCard(box, label){
  const card=document.createElement("div"); card.className="part";
  const tag=document.createElement("span"); tag.className="tag"; tag.textContent=label; card.appendChild(tag);
  const pre=document.createElement("div"); pre.style.whiteSpace="pre-wrap"; pre.style.minHeight="60px"; pre.className="thaana"; pre.dir="auto";
  pre.textContent="…"; card.appendChild(pre); box.appendChild(card); card.scrollIntoView({block:"nearest"});
  return pre;
}
async function create(){
  if(S.unread){ await openCase(S.id); if(S.unread||S.out) return; }
  if(S.out && S.out.plan && S.out.next<S.out.plan.length && S.out.dv && S.out.dv.sections.length){ show("dv"); return writeParts(); }
  const m=missing();
  if(m.length){ status("Still needed: "+m.join(", ")+".", true); show("in"); return; }
  if(!preWrite()) return;
  const sample=await samplePromise;
  if(!sample){ status("Writing needs this page open in Claude (the Claude app or claude.ai).", true); return; }
  const warn=warnings();
  S.out={dv:{header:"",sections:[]}, en:null, enStale:[], plan:buildPlan(S.form), next:0, warn, points:warn.map(w=>"Form check: "+w)};
  save(); show("dv"); await writeParts();
}
async function writeParts(){
  const sample=await samplePromise; if(!sample||!S.out||!S.out.plan) return;
  ctl=new AbortController(); busy(true,"Starting…"); renderOut();
  const plan=S.out.plan, total=plan.length;
  try{
    while(S.out.next<total){
      const i=S.out.next, item=plan[i];
      const label = item.k==="header" ? "Header block" : (item.h || "Question "+(Number(item.k.slice(1))+1));
      status("Writing part "+(i+1)+" of "+total+": "+label+" …");
      const live=liveCard($("dvParts"), "Writing "+(i+1)+" of "+total);
      const r=await sample(promptPart(S.form,S.out.dv,item,S.out.warn),{modelTier:"complex",cache:false,signal:ctl.signal,onText:({text})=>{ live.textContent=text; }});
      const p=parseReply(r.text,item.h,item.k==="header");
      if(item.k==="header") S.out.dv.header=p.body; else S.out.dv.sections.push(p);
      if(r.truncated) S.out.points.push("Part "+(i+1)+" ("+label+") was cut short. Use 'Rewrite this part' on it.");
      S.out.next++; save(); renderOut();
    }
    busy(false); renderOut();
    await runAudit();

  }catch(e){
    busy(false); renderOut();
    status((e&&e.code==="cancelled")?"Stopped. Press Continue writing to carry on.":errText(e)+" Press Continue writing to retry from this part.", !(e&&e.code==="cancelled"));
  }
}
async function makeEnglish(chained){
  if(!S.out||!S.out.dv) return;
  const sample=await samplePromise; if(!sample) return;
  if(!S.out.en) S.out.en={header:"",sections:[]};
  const en=S.out.en, dv=S.out.dv, total=dv.sections.length+1;
  ctl=new AbortController(); busy(true,"Writing the English version…"); renderOut(); show("en");
  try{
    if(!en.header){
      status("Translating 1 of "+total+": header…");
      const live=liveCard($("enParts"),"Translating 1 of "+total);
      const r=await sample(promptEnOne({body:dv.header},true),{modelTier:"default",cache:false,signal:ctl.signal,onText:({text})=>{ live.textContent=text; }});
      en.header=parseReply(r.text,"",true).body; save(); renderOut();
    }
    for(let i=0;i<dv.sections.length;i++){
      if(en.sections[i]) continue;
      status("Translating "+(i+2)+" of "+total+"…");
      const live=liveCard($("enParts"),"Translating "+(i+2)+" of "+total);
      const r=await sample(promptEnOne(dv.sections[i],false),{modelTier:"default",cache:false,signal:ctl.signal,onText:({text})=>{ live.textContent=text; }});
      en.sections[i]=parseReply(r.text,"",false); save(); renderOut();
    }
    S.out.enStale=[]; busy(false); renderOut(); show("dv");
    status("English version ready.");
  }catch(e){
    busy(false); renderOut();
    status((e&&e.code==="cancelled")?"Stopped. Press Continue translating to carry on.":"English: "+errText(e), !(e&&e.code==="cancelled"));
  }
}
async function rewrite(idx, instr, btn){
  const sample=await samplePromise; if(!sample){ status("Rewriting needs this page open in Claude.", true); return; }
  ctl=new AbortController(); btn.disabled=true; busy(true,"Rewriting part "+(idx+1)+"…");
  try{
    const r=await sample(promptRewrite(S.form,S.out.dv,idx,instr),{modelTier:"complex",cache:false,signal:ctl.signal});
    const p=parseReply(r.text,S.out.dv.sections[idx].heading,false);
    if(!p.body.trim()) throw {code:"empty_completion"};
    S.out.dv.sections[idx]=p;
    markStale("dv",idx); save(); busy(false); renderOut();
    status("Part "+(idx+1)+" rewritten."+(S.out.en?" Its English is marked for re-translation.":""));
  }catch(e){ busy(false); status(errText(e), !(e&&e.code==="cancelled")); btn.disabled=false; }
}
async function translateOne(idx, btn){
  const sample=await samplePromise; if(!sample) return;
  ctl=new AbortController(); btn.disabled=true; busy(true,"Translating part "+(idx+1)+"…");
  try{
    const isH=idx===-1;
    const r=await sample(promptEnOne(isH?{body:S.out.dv.header}:S.out.dv.sections[idx],isH),{modelTier:"default",cache:false,signal:ctl.signal});
    const p=parseReply(r.text,"",isH);
    if(isH) S.out.en.header=p.body; else S.out.en.sections[idx]=p;
    S.out.enStale=(S.out.enStale||[]).filter(x=>x!==idx); save(); busy(false); renderOut(); status(isH?"Header translated again.":"Part "+(idx+1)+" translated again.");
  }catch(e){ busy(false); status(errText(e), !(e&&e.code==="cancelled")); btn.disabled=false; }
}

/* ---------- copy / save ---------- */
function exportText(){
  let t=fullText(S.out.dv);
  if(false) t+="\n\n\n────────────────────\n\n\n"+fullText({header:S.out.en.header,sections:S.out.en.sections.filter(Boolean)});
  return t;
}
async function copyText(text, btn){
  const done=()=>{ const o=btn.textContent; btn.textContent="Copied"; setTimeout(()=>btn.textContent=o,1500); };
  try{ await navigator.clipboard.writeText(text); done(); }
  catch(e){
    const ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); done(); }catch(_){ status("Copy was blocked. Select the text in a part and copy it by hand.", true); }
    ta.remove();
  }
}
$("copyAll").onclick=()=>copyText(exportText(),$("copyAll"));
const downloadsP=(window.__cdC && window.__cdC.use) ? window.__cdC.use("downloads") : Promise.resolve(null);
downloadsP.then(d=>{ if(!d){ const b=$("saveTxt"); if(b) b.remove(); } });
$("saveTxt").onclick=async()=>{
  const d=await downloadsP; if(!d) return;
  try{ await d.save({filename:"judgement-"+((S.form.caseNo||"draft").replace(/[^\w.-]+/g,"-"))+".txt",data:exportText()}); status("Saved."); }
  catch(e){ status("The file wasn't saved."); }
};
/* ---------- reading view, Word file, backup, case search ---------- */
let dvRead=false;
function renderPaper(){
  const p=$("paper"), has=!!(S.out&&S.out.dv&&(S.out.dv.header||S.out.dv.sections.length));
  $("dvMode").hidden=!has; if(!has) dvRead=false;
  $("dvEdit").setAttribute("aria-pressed",dvRead?"false":"true"); $("dvRead").setAttribute("aria-pressed",dvRead?"true":"false");
  p.hidden=!dvRead; $("dvParts").hidden=dvRead; if(!dvRead) return;
  p.textContent=""; const d=S.out.dv;
  if(d.header) p.appendChild(el("div","hd",d.header));
  d.sections.forEach(s=>{ if(s.heading) p.appendChild(el("h3",null,s.heading)); String(s.body||"").split(/\n{2,}/).forEach(t=>{ if(t.trim()) p.appendChild(el("p",null,t.trim())); }); });
}
$("dvEdit").onclick=()=>{ dvRead=false; renderPaper(); };
$("dvRead").onclick=()=>{ dvRead=true; renderPaper(); window.scrollTo({top:0}); };
const escH=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function wordHtml(){
  const d=S.out.dv, para=t=>String(t||"").split(/\n{2,}/).filter(x=>x.trim()).map(x=>"<p>"+escH(x.trim()).replace(/\n/g,"<br>")+"</p>").join("\n");
  return "﻿<html xmlns:o=\"urn:schemas-microsoft-com:office:office\" xmlns:w=\"urn:schemas-microsoft-com:office:word\" xmlns=\"http://www.w3.org/TR/REC-html40\"><head><meta charset=\"utf-8\"><title>"+escH(S.form.caseNo||"Judgement")+"</title>"+
    "<style>@page{size:21cm 29.7cm;margin:2.5cm 2.5cm 2.5cm 2.5cm}body{font-family:Faruma,'MV Faseyha','MV Boli';font-size:14pt;line-height:200%;direction:rtl;unicode-bidi:embed}p{margin:0 0 10pt 0;text-align:justify;direction:rtl}h2{font-family:Faruma;font-size:15pt;font-weight:normal;text-align:center;text-decoration:underline;margin:22pt 0 10pt 0}.hd p{text-align:center}</style></head>"+
    "<body dir=\"rtl\" lang=\"dv\"><div class=\"hd\">"+String(d.header||"").split("\n").map(l=>"<p>"+(escH(l)||"&nbsp;")+"</p>").join("")+"</div><br clear=\"all\" style=\"page-break-before:always\">"+
    d.sections.map(s=>(s.heading?"<h2>"+escH(s.heading)+"</h2>":"")+para(s.body)).join("\n")+"</body></html>";
}
$("saveDoc").onclick=async()=>{
  const d=await downloadsP; if(!d||!S.out||!S.out.dv) return;
  try{ await d.save({filename:"judgement-"+((S.form.caseNo||"draft").replace(/[^\w.-]+/g,"-"))+".doc",data:wordHtml()}); status("Word file saved. It is set in Faruma, right to left, on A4."); }
  catch(e){ status("The file wasn't saved."); }
};
async function caseOut(id){
  let out=null;
  if(ST.col){ try{ const a=await withTimeout(ST.col.doc("out_"+id).get(),10000); if(a.exists) out=clone(a.data().out); }catch(e){} }
  return out||lsGet(OUT_KEY(id),null);
}
$("homeBackup").onclick=async()=>{
  await pcFlush(); const recs=Object.values(ST.lib);
  if(!recs.length){ status("There is nothing to back up yet.", true); return; }
  const d=await downloadsP; if(!d){ status("Downloads are not available in this view.", true); return; }
  status("Preparing the backup…"); const cases=[];
  for(const r of recs) cases.push({rec:r,out:await caseOut(r.id)});
  const t=new Date(), p=n=>String(n).padStart(2,"0");
  try{ await d.save({filename:"judgement-desk-backup-"+t.getFullYear()+"-"+p(t.getMonth()+1)+"-"+p(t.getDate())+".json",data:JSON.stringify({app:"civil-judgement-desk",exported:Date.now(),standing:G,cases})}); status("Backup of "+cases.length+" case"+(cases.length===1?"":"s")+" saved."); }
  catch(e){ status("The backup wasn't saved."); }
};
$("homeRestore").onclick=()=>$("homeFile").click();
$("homeFile").onchange=async e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f) return;
  try{
    const o=JSON.parse(await f.text()); if(!o||o.app!=="civil-judgement-desk"||!Array.isArray(o.cases)) throw 0;
    let n=0;
    for(const c of o.cases){ const r=c&&c.rec; if(!r||!r.id||!r.form) continue; const cur=ST.lib[r.id]; if(cur&&(cur.updated||0)>=(r.updated||0)) continue;
      r.kind="case"; ST.lib[r.id]=r; const out=c.out||null; if(out){ out.en=null; out.enStale=[]; } ST.q=ST.q.then(()=>stWrite(r,out)).catch(()=>{}); n++; }
    await ST.q; renderHome(); renderNav(); status("Restored "+n+" case"+(n===1?"":"s")+". Cases already here in the same or a newer version were left alone.");
  }catch(err){ status("That file is not a backup from this desk.", true); }
};
$("homeQ").addEventListener("input",e=>{ homeQ=e.target.value.trim().toLowerCase(); renderHome(); });

/* ---------- Thaana phonetic keyboard (standard Dhivehi phonetic layout) ---------- */
const TH={q:"ް",w:"އ",e:"ެ",r:"ރ",t:"ތ",y:"ޔ",u:"ު",i:"ި",o:"ޮ",p:"ޕ",a:"ަ",s:"ސ",d:"ދ",f:"ފ",g:"ގ",h:"ހ",j:"ޖ",k:"ކ",l:"ލ",z:"ޒ",x:"×",c:"ޗ",v:"ވ",b:"ބ",n:"ނ",m:"މ",
  Q:"ޤ",W:"ޢ",E:"ޭ",R:"ޜ",T:"ޓ",Y:"ޠ",U:"ޫ",I:"ީ",O:"ޯ",P:"÷",A:"ާ",S:"ށ",D:"ޑ",F:"ﷲ",G:"ޣ",H:"ޙ",J:"ޛ",K:"ޚ",L:"ޅ",Z:"ޡ",X:"ޘ",C:"ޝ",V:"ޥ",B:"ޞ",N:"ޏ",M:"ޟ",
  ",":"،",";":"؛","?":"؟"};
let kbdOn=false; try{ kbdOn = localStorage.getItem("judgement-desk-kbd")==="1"; }catch(e){}
function paintKbd(){ const b=$("kbdBtn"); b.setAttribute("aria-pressed", kbdOn?"true":"false"); }
$("kbdBtn").onclick=()=>{ kbdOn=!kbdOn; paintKbd(); try{ localStorage.setItem("judgement-desk-kbd", kbdOn?"1":"0"); }catch(e){} status(kbdOn?"Thaana keyboard on: Latin keys type Thaana (phonetic layout). Turn it off for English boxes.":"Thaana keyboard off."); };
paintKbd();
document.addEventListener("keydown",e=>{
  if(!kbdOn || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
  const t=e.target; if(!t || !(t.tagName==="TEXTAREA" || (t.tagName==="INPUT" && t.type==="text"))) return;
  const ch=TH[e.key]; if(!ch) return;
  e.preventDefault();
  const a=t.selectionStart, b=t.selectionEnd;
  t.setRangeText(ch, a, b, "end");
  t.dispatchEvent(new Event("input",{bubbles:true}));
});

$("createBtn").onclick=create;
$("stopBtn").onclick=()=>{ if(ctl) ctl.abort(); };

addSecNav(); applySecMode();
loadForm(); renderOut(); renderOutline(); show((!S.isExample && hasContent()) ? "in" : "home"); stInit();
status("");
samplePromise.then(s=>{ if(!s){ status("Open this page in the Claude app or on claude.ai to match precedents and write judgements. The case file still works here."); } });

/* ---------- Court Desk link: open the bench case that belongs to a Court Desk case ---------- */

(function(){
  const KIND="civ";
  const waitReady=()=>new Promise(res=>{ let n=0; const t=setInterval(()=>{ if(ST.ready||++n>60){ clearInterval(t); res(); } },250); });
  async function openFor(c){
    await waitReady();
    if(working||matching||outlining) return;
    if(ST.listUnread){ await pcFlush(); await stInit(); }   /* the list of drafts did not arrive: ask again */
    const hit=Object.values(ST.lib).find(r=>r.form&&r.form.courtId===c.id);
    if(hit){ if(S.id!==hit.id||S.unread) await openCase(hit.id); return; }
if(!ST.ready||ST.listUnread) return;   /* never a second file for a case that may already have one */
    await pcFlush();
    const b=clone(BLANK);
    
    b.caseNo=c.no||""; b.regNo=c.regNo||""; b.filedOn=c.filedOn||"";
    if(c.partyA){ b.claimant=c.partyA; b.payee=c.partyA; } if(c.partyB){ b.respondent=c.partyB; b.payer=c.partyB; }
    b.claimType=c.offence||c.title||""; b.claimSummary=c.summary||"";

    b.courtId=c.id;
    loadCase(b,null,null,false); curSec=SECS[0][0]; applySecMode(); show("in"); save();
    status("ގަޒިއްޔާގެ "+(c.no||"")+" ގެ މަޢުލޫމާތު ފުރިއްޖެ. ބާކީ ބައިތައް ފުރުއްވާ.");
  }
  HOST.register({
    open:openFor, show:v=>show(v), stage:()=>stageOf(), id:()=>S.id, form:()=>S.form,
    fill:async o=>{ await waitReady(); if(working||matching||outlining) return -1; await pcFlush();
      const F=S.form, has=v=>v!=null&&String(v).trim()!=="", W=["title","summary","cross","ref","art","particulars","q","finding","verdict"], n0=[];
      const blankArr=(k,a)=>!Array.isArray(a)||!a.length||a.every(x=>!x||!W.some(f=>has(x[f])));
      Object.keys(o||{}).forEach(k=>{ const v=o[k];
        if(Array.isArray(v)){ if(v.length&&blankArr(k,F[k])){ F[k]=clone(v); n0.push(k); } }
        else if(v&&typeof v==="object"){ F[k]=F[k]&&typeof F[k]==="object"?F[k]:{};
          const P0=k==="p"&&typeof PROC!=="undefined"&&PROC[F.type]? new Set((PROC[F.type].boxes||[]).flatMap(b=>(b.fields||[]).map(f=>f.k))):null;
          Object.keys(v).forEach(s0=>{ if((!P0||P0.has(s0))&&has(v[s0])&&!has(F[k][s0])){ F[k][s0]=v[s0]; n0.push(k+"."+s0); } }); }
        else if(has(v)&&!has(F[k])){ F[k]=v; n0.push(k); } });
      if(n0.length){ loadCase(F,S.out,S.id,false); applySecMode(); save(); }
      return n0.length; },
    hasDraft:()=>!!(S.out&&S.out.dv&&S.out.dv.sections&&S.out.dv.sections.length),
    isProc:()=>typeof isProc==="function"&&isProc(S.form),
    title:()=>((typeof isProc==="function"&&isProc(S.form)&&typeof procDocTitle==="function")?procDocTitle(S.form):"ހުކުމް")+(S.form.caseNo?" · "+S.form.caseNo:""),
    text:()=>exportText(),
    review:()=>{ try{ return Array.from(document.querySelectorAll("#pointsList li")).map(li=>li.textContent.trim()).filter(Boolean); }catch(e){ return []; } },
    busy:()=>!!(working||matching||outlining),
    ready:waitReady, flush:()=>pcFlush(), status:(m,b)=>status(m,b)
  });
})();

})();


}};
