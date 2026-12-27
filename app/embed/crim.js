/* built by tools/build_embed.py from src-pages: do not edit here */
window.EMBED=window.EMBED||{};
EMBED["crim"]={css:":host{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}:host{scroll-padding-top:env(safe-area-inset-top,0px)}.page{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}.typebar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:13.5px;color:var(--muted)}\n.typebar select{max-width:320px}\n.typegrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin:10px 0 12px}\n.typebtn{display:flex;flex-direction:column;gap:4px;text-align:start;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--glass-in,var(--surface));color:var(--ink);cursor:pointer;font:inherit}\n.typebtn b{font-size:14.5px}.typebtn span{font-size:12.5px;color:var(--muted)}\n.typebtn:hover,.typebtn:focus-visible{border-color:var(--accent);outline:none}\n.checklist{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}\n.checklist li{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:10px;border:1px solid var(--line)}\n.checklist li.ok{border-color:var(--good);background:var(--good-soft)}\n.checklist li.bad{border-color:var(--warn);background:var(--warn-soft)}\n.calc{padding:8px 10px;border-radius:8px;background:var(--soft,#f3f1ec);font-size:13.5px;min-height:20px}\n.checklist label,.chk{display:flex;gap:8px;align-items:flex-start;font-size:13.5px;cursor:pointer}\n.checklist .cite{font-size:12px;color:var(--muted);padding-inline-start:24px}\n\n\n\n:host{--f-display:Faruma,\"MV Boli\",sans-serif;--f-body:Faruma,\"MV Boli\",sans-serif;--f-thaana:Faruma,\"MV Boli\",sans-serif}\n:host{font-family:Faruma,\"MV Boli\",sans-serif}\n.page{font-size:16px;line-height:1.8}\nh1,h2,h3,.card h2{font-family:Faruma,sans-serif;font-weight:700}\ninput,select,textarea,button{font-family:Faruma,\"MV Boli\",sans-serif}\n.court{text-align:right}\nheader.top{padding-block:14px 6px}\n\n\n/* One working column: numbered input boxes that follow the stages of the Criminal Procedure Act, then the judgement as editable parts. Sticky action bar. */\n:host{\n  --bg:#f3f5f8; --surface:#ffffff; --ink:#152033; --muted:#5a6678; --line:#d8dee8;\n  --accent:#1d4e89; --accent-ink:#ffffff; --accent-soft:#e6eef8; --warn:#a8322a; --warn-soft:#fbeae8; --flag:#8a5a00; --flag-soft:#fbf1dc;\n  --f-display:\"Source Serif 4\", Georgia, \"Times New Roman\", serif;\n  --f-body:\"IBM Plex Sans\", system-ui, -apple-system, \"Segoe UI\", sans-serif;\n  --f-thaana:\"Noto Sans Thaana\", Faruma, \"MV Boli\", \"IBM Plex Sans\", sans-serif;\n}\n\n\n*{box-sizing:border-box}\n.page{background:var(--bg);color:var(--ink);font-family:var(--f-body);font-size:15px;line-height:1.5;\n  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:0 130px}\n.wrap{max-width:920px;margin:0 auto}\nheader.top{padding-block:28px 12px}\nh1{font-family:var(--f-display);font-weight:600;font-size:28px;line-height:1.15;margin:0;text-wrap:balance}\n.sub{color:var(--muted);margin:4px 0 0;max-width:66ch}\n.court{font-family:var(--f-thaana);direction:rtl;text-align:left;font-size:17px;color:var(--accent)}\n.tabs{display:flex;gap:4px;border-bottom:1px solid var(--line);margin-block:16px 20px;overflow-x:auto}\n.tab{appearance:none;border:0;background:none;color:var(--muted);font:inherit;font-weight:500;padding:10px 14px;border-bottom:2px solid transparent;cursor:pointer;white-space:nowrap}\n.tab[aria-selected=\"true\"]{color:var(--ink);border-bottom-color:var(--accent)}\n.tab:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.banner{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:var(--flag-soft);border:1px solid var(--line);border-radius:8px;padding:10px 14px;margin-bottom:18px;font-size:14px}\n.stack{display:flex;flex-direction:column;gap:18px}\n.card{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:18px 18px 20px}\n.card h2{font-family:var(--f-display);font-weight:600;font-size:19px;margin:0;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}\n.card h2 .n{font-family:var(--f-body);font-size:13px;font-weight:600;color:var(--accent);letter-spacing:.04em}\n.card h2 .dv{font-family:var(--f-thaana);font-weight:400;font-size:15px;color:var(--muted);margin-inline-start:auto}\n.act{display:inline-block;font-size:12px;font-weight:500;color:var(--accent);background:var(--accent-soft);border-radius:999px;padding:2px 9px;margin-top:8px}\n.card .why{color:var(--muted);font-size:13.5px;margin:6px 0 14px;max-width:72ch}\n.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}\n.field{display:flex;flex-direction:column;gap:5px;min-width:0}\n.field.full{grid-column:1/-1}\nlabel{font-weight:500;font-size:14px}\nlabel .req{color:var(--warn);margin-inline-start:3px}\n.hint{color:var(--muted);font-size:12.5px}\ninput[type=text],select,textarea{width:100%;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:7px;padding:9px 11px}\ntextarea{min-height:80px;resize:vertical;line-height:1.55}\n.check{display:flex;gap:8px;align-items:center;font-size:14px;font-weight:400}\n.row{padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);display:grid;gap:10px}\n.row .top{display:flex;justify-content:space-between;align-items:center;gap:8px}\n.row .lbl{font-size:13px;font-weight:600;color:var(--accent)}\n.row input[type=text],.row select,.row textarea{background:var(--surface)}\n.ev{grid-template-columns:150px 1fr 1fr}\n.ev .full{grid-column:1/-1}\n.iss{grid-template-columns:1fr 160px}\n.iss .full{grid-column:1/-1}\n@media (max-width:640px){.ev,.iss{grid-template-columns:1fr}}\n.sub2{font-size:13.5px;font-weight:600;margin:16px 0 8px;color:var(--ink)}\n.btn{appearance:none;font:inherit;font-weight:500;border-radius:7px;padding:9px 14px;cursor:pointer;border:1px solid var(--line);background:var(--surface);color:var(--ink)}\n.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.btn.ghost{background:none;border-color:transparent;color:var(--muted)}\n.btn.small{padding:5px 10px;font-size:13px}\n.btn:disabled{opacity:.55;cursor:not-allowed}\n.checks{background:var(--warn-soft);border:1px solid var(--line);border-radius:10px;padding:14px 16px}\n.checks h3{margin:0 0 6px;font-size:15px}\n.checks ul{margin:0;padding-inline-start:20px}\n.checks li{margin-bottom:4px;font-size:14px}\n.bar{position:fixed;left:0;right:0;bottom:0;background:var(--surface);border-top:1px solid var(--line);\n  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:12px calc(12px + env(safe-area-inset-bottom,0px));z-index:5}\n.bar .in{max-width:920px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}\n.status{font-size:13.5px;color:var(--muted);min-width:0;flex:1 1 260px}\n.status.bad{color:var(--warn)}\n.actions{display:flex;gap:8px;flex-wrap:wrap}\n.part{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:14px 16px 16px;display:flex;flex-direction:column;gap:10px}\n.part .ph{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.part .ph input{flex:1 1 220px;font-weight:600;font-size:16px}\n.part .tag{font-size:12px;font-weight:600;color:var(--accent);letter-spacing:.04em;text-transform:uppercase}\n.part textarea{min-height:140px}\n.stale{font-size:12.5px;color:var(--flag);background:var(--flag-soft);border-radius:6px;padding:6px 8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.rewrite{display:flex;gap:8px;flex-wrap:wrap}\n.rewrite input{flex:1 1 240px}\n.empty{color:var(--muted);text-align:center;padding:40px 16px;border:1px dashed var(--line);border-radius:10px}\n.points li{margin-bottom:8px}\n.flagnote{font-size:13px;color:var(--muted)}\n.flagnote b{color:var(--flag)}\n.cl-tools{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px}\n.cl-tools input{flex:1 1 240px}\n.cl-count{font-size:13px;color:var(--muted)}\n.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}\n.chip{appearance:none;font:inherit;font-size:12.5px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:4px 11px;cursor:pointer}\n.chip[aria-pressed=\"true\"]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}\n.cl-list{display:flex;flex-direction:column;gap:8px;max-height:620px;overflow:auto;overscroll-behavior:contain}\n.cl-item{border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:10px 12px}\n.cl-item.on{border-color:var(--accent);background:var(--accent-soft)}\n.cl-head{display:flex;gap:10px;align-items:flex-start;cursor:pointer;font-weight:400}\n.cl-head input{margin-top:3px;width:18px;height:18px;flex:none;accent-color:var(--accent)}\n.cl-body{min-width:0;flex:1}\n.cl-cite{font-weight:600;font-size:14px}\n.cl-parties{font-family:var(--f-thaana);font-size:14.5px;line-height:1.7;margin-top:2px}\n.cl-meta{font-size:12px;color:var(--muted);margin-top:2px}\n.cl-use{margin-top:8px}\n.cl-use input{background:var(--surface)}\n.cl-item details{margin-top:6px}\n.cl-item summary{cursor:pointer;font-size:13px;color:var(--accent)}\n.cl-item ol{margin:6px 0 0;padding-inline-start:20px;font-size:13.5px}\n.cl-item li{margin-bottom:5px}\n.cl-links{display:flex;gap:14px;flex-wrap:wrap;margin-top:6px}\n.cl-links a{font-size:12.5px;color:var(--accent)}\n.cl-court{display:inline-block;font-size:11.5px;font-weight:600;letter-spacing:.04em;border-radius:4px;padding:1px 6px;margin-right:6px;vertical-align:1px}\n.cl-court.sc{background:var(--accent);color:var(--accent-ink)}\n.cl-court.hc{background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent)}\n.cl-flag{font-size:12px;color:var(--warn);background:var(--warn-soft);border-radius:6px;padding:4px 8px;margin-top:6px}\n.cl-later{font-size:12px;color:var(--muted);margin-top:2px}\n.cl-sugg{border:1px solid var(--line);border-radius:10px;background:var(--surface);padding:12px 14px;margin-bottom:14px}\n.cl-sugg h3{margin:0 0 4px;font-size:15px}\n.cl-sugg .why2{font-size:13px;color:var(--muted);margin:0 0 10px}\n.cl-why{font-size:12px;color:var(--accent);margin-top:2px}\n.cl-more{margin-top:10px}\n.cl-row2{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px}\n.cl-empty{color:var(--muted);font-size:13.5px;padding:14px;text-align:center;border:1px dashed var(--line);border-radius:8px}\n[lang=dv],.thaana{font-family:var(--f-thaana)}\n.startbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin-bottom:14px}\n.startbar .sb-l{font-size:13px;font-weight:600;color:var(--muted);margin-inline-end:2px}\n.startbar .sb-note{flex:1 1 220px;font-size:13px;color:var(--flag);min-width:0}\n.startbar .btn.armed{border-color:var(--warn);color:var(--warn)}\n.steps{position:sticky;top:env(safe-area-inset-top,0px);z-index:4;background:var(--bg);margin:0 0 14px;padding-block:6px;border-bottom:1px solid var(--line)}\n.steps .in{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px}\n.step{appearance:none;flex:none;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:12.5px;font-weight:500;color:var(--muted);background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:5px 11px;cursor:pointer;white-space:nowrap}\n.step b{font-weight:600;color:var(--accent);font-size:11.5px}\n.step .dot{width:8px;height:8px;border-radius:50%;background:var(--line);flex:none}\n.step.done .dot{background:var(--accent)}\n.step.miss .dot{background:var(--warn)}\n.step.cur{color:var(--ink);border-color:var(--accent);background:var(--accent-soft)}\n.secnav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:4px}\n.secnav .btn{min-width:120px}\n#view-in .card{scroll-margin-top:calc(env(safe-area-inset-top,0px) + 96px)}\n@media (min-width:760px){.steps .in{flex-wrap:wrap;overflow:visible}}\n.ready{appearance:none;font:inherit;font-size:12.5px;font-weight:600;border-radius:999px;padding:4px 11px;border:1px solid var(--line);background:var(--bg);color:var(--muted);cursor:pointer;margin-inline-end:8px}\n.ready.ok{color:var(--accent);border-color:var(--accent);background:var(--accent-soft);cursor:default}\n.ready.no{color:var(--warn);border-color:var(--warn);background:var(--warn-soft)}\n.row .top .mv{display:flex;gap:2px;margin-inline-start:auto}\n.row .top .mv .btn{padding:3px 8px}\n.kbd{appearance:none;font:inherit;font-size:13px;border-radius:7px;padding:8px 11px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}\n.kbd[aria-pressed=\"true\"]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.kbd .t{font-family:var(--f-thaana)}\n.cl-picked{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:13px;margin:0 0 12px}\n.cl-picked .pk{display:inline-flex;gap:6px;align-items:center;background:var(--accent-soft);border:1px solid var(--accent);color:var(--accent);border-radius:999px;padding:3px 4px 3px 10px;font-weight:500}\n.cl-picked .pk button{appearance:none;border:0;background:none;color:inherit;font:inherit;cursor:pointer;padding:0 6px;font-size:15px;line-height:1}\n.cl-lib>summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:10px 0;color:var(--accent)}\n.cl-lib[open]>summary{margin-bottom:8px}\n.cl-showsugg{margin-top:8px}\n@media (max-width:640px){.bar .actions .btn{padding:8px 11px}.status{flex-basis:100%}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n\n/* Shell: a fixed side menu (cases, the six stages of a judgement, reference) beside one working column. On a phone the menu becomes a strip across the top. */\n:host{--side-w:252px;--good:#1f6b45;--good-soft:#e4f2ea}\n\n\n[hidden]:not([hidden=until-found i]){display:none!important}\n:host{height:auto;margin:0}\nimg{max-width:100%}\n.page{padding:0 0 110px;font-size:15px}\n.app{display:grid;grid-template-columns:var(--side-w) minmax(0,1fr);min-height:100vh}\n.side{background:var(--surface);border-right:1px solid var(--line);position:sticky;top:0;align-self:start;height:100vh;display:flex;flex-direction:column;gap:6px;padding:18px 12px 96px;overflow-y:auto}\n.brand{padding:2px 8px 12px;border-bottom:1px solid var(--line);margin-bottom:6px}\n.brand .court{font-family:var(--f-thaana);font-size:15px;color:var(--muted);text-align:left;direction:rtl}\n.brand .prod{font-weight:600;font-size:16.5px;letter-spacing:-.01em;margin-top:2px}\n.nav{display:flex;flex-direction:column;gap:2px}\n.nav-h{font-size:11.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);padding:14px 10px 4px}\n.nv{appearance:none;border:0;background:none;font:inherit;color:var(--ink);display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;cursor:pointer;text-align:left;width:100%}\n.nv:hover{background:var(--bg)}\n.nv[aria-selected=\"true\"]{background:var(--accent-soft);color:var(--accent);font-weight:600}\n.nv .nn{flex:none;width:22px;height:22px;border-radius:6px;background:var(--bg);border:1px solid var(--line);font-size:12px;font-weight:600;display:grid;place-items:center;color:var(--muted)}\n.nv[aria-selected=\"true\"] .nn{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}\n.nv .ni{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.nb{flex:none;font-size:11.5px;font-weight:600;border-radius:999px;padding:1px 8px;background:var(--bg);color:var(--muted);border:1px solid var(--line)}\n.nb.ok{background:var(--good-soft);color:var(--good);border-color:transparent}\n.nb.warn{background:var(--flag-soft);color:var(--flag);border-color:transparent}\n.nb.bad{background:var(--warn-soft);color:var(--warn);border-color:transparent}\n.saveline{margin-top:auto;font-size:12.5px;color:var(--muted);padding:10px;border-top:1px solid var(--line)}\n.saveline.bad{color:var(--warn)}\n.main{min-width:0;padding-left:max(20px,env(safe-area-inset-left,0px));padding-right:max(20px,env(safe-area-inset-right,0px))}\n.wrap{max-width:900px;margin:0 auto}\nheader.top{padding-block:26px 18px}\nh1{font-family:var(--f-body);font-weight:600;font-size:25px;letter-spacing:-.015em}\n.eyebrow{font-size:12.5px;font-weight:600;color:var(--accent);margin-bottom:4px}\n.sub{font-size:14.5px}\n.card h2{font-family:var(--f-body);font-size:16.5px;letter-spacing:-.005em}\n.card{border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.04)}\n.bar{left:var(--side-w)}\n.bar .in{max-width:900px}\n.btn{border-radius:8px}\n.btn.primary:hover{filter:brightness(1.08)}\n.pc-act{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.pill{display:inline-block;font-size:11.5px;font-weight:600;border-radius:999px;padding:2px 9px;white-space:nowrap}\n.pill.good{background:var(--good-soft);color:var(--good)}\n.pill.mid{background:var(--flag-soft);color:var(--flag)}\n.pill.bad{background:var(--warn-soft);color:var(--warn)}\n.meta{font-size:12.5px;color:var(--muted)}\n.none{font-size:13.5px;color:var(--muted);border:1px dashed var(--line);border-radius:8px;padding:12px 14px}\n.warnline{font-size:13px;color:var(--warn);background:var(--warn-soft);border-radius:8px;padding:8px 10px}\n.qblock{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 16px 18px;display:flex;flex-direction:column;gap:12px}\n.qblock h3{margin:0;font-size:15.5px;font-weight:600;display:flex;flex-direction:column;gap:3px}\n.qblock .qn{font-size:11.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--accent)}\n.qblock .issue{margin:0;font-size:13.5px;color:var(--muted)}\n.qblock textarea{min-height:160px}\n.pcard{border:1px solid var(--line);border-radius:10px;background:var(--bg);padding:12px 14px;display:flex;flex-direction:column;gap:9px}\n.pcard.ok{border-color:var(--good);background:var(--good-soft)}\n.pcard input[type=text],.pcard textarea,.pcard select{background:var(--surface)}\n.pcard textarea{min-height:64px}\n.pc-head{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center}\n.court{font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;border-radius:4px;padding:2px 7px}\n.court.sc{background:var(--accent);color:var(--accent-ink)}\n.court.hc{background:var(--surface);color:var(--accent);border:1px solid var(--accent)}\n.brand .court{background:none;border:0;padding:0;text-transform:none;letter-spacing:0;font-weight:400}\n.cite{font-weight:600;font-size:14px}\n.parties{font-family:var(--f-thaana);font-size:14.5px;line-height:1.8;text-align:right}\n.kv{display:grid;grid-template-columns:minmax(120px,170px) 1fr;gap:6px 14px;margin:0;font-size:13.5px}\n.kv dt{color:var(--muted)} .kv dd{margin:0}\n.links{display:flex;gap:16px;flex-wrap:wrap}\n.links a{font-size:13px;font-weight:500;color:var(--accent)}\n.ownbox{padding:12px;border:1px dashed var(--line);border-radius:10px}\n.outcome{margin:0;font-size:13.5px}\n.pcard details summary{cursor:pointer;font-size:13px;color:var(--accent)}\n.pcard ol{margin:8px 0 0;padding-inline-start:20px;font-size:13.5px}\n.pcard li{margin-bottom:8px}\n.modeltext{font-size:14px;line-height:1.8;white-space:pre-wrap}\n.caserow{display:flex;gap:12px;justify-content:space-between;flex-wrap:wrap;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px}\n.caserow.on{border-color:var(--accent)}\n.caserow .ci{flex:1 1 280px;min-width:0}\n.caserow .ct{font-family:var(--f-display);font-weight:600;font-size:17px}\n.caserow .cs{font-size:13.5px;margin-top:4px;overflow-wrap:anywhere}\n.caserow .ca{display:flex;flex-direction:column;gap:8px;align-items:flex-end}\n.flow ol{margin:10px 0 0;padding-inline-start:20px;font-size:14px;max-width:70ch}\n.flow li{margin-bottom:6px}\n.auditsum{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}\n.audith{font-size:12px;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:16px 0 8px}\n.audit{border:1px solid var(--line);border-inline-start:4px solid var(--flag);border-radius:8px;padding:10px 12px;margin-bottom:8px;background:var(--bg);display:flex;flex-direction:column;gap:5px}\n.audit.hi{border-inline-start-color:var(--warn)}\n.audit .ak{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.audit .at{font-size:14px} .audit .af{font-size:13.5px;color:var(--muted)}\n.part textarea,.thaana{line-height:1.9}\n.banner{margin-bottom:14px}\n.steps{top:0}\n@media (max-width:900px){\n  .app{display:block}\n  .side{position:sticky;top:0;z-index:6;height:auto;border-right:0;border-bottom:1px solid var(--line);padding:calc(8px + env(safe-area-inset-top,0px)) 0 0;gap:0;overflow:visible}\n  .brand{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border:0;margin:0;padding:0 16px 6px}\n  .brand .prod{font-size:15px;margin:0} .brand .court{font-size:13px}\n  .nav{flex-direction:row;overflow-x:auto;gap:4px;padding:0 12px 8px;scrollbar-width:none}\n  .nav::-webkit-scrollbar{display:none}\n  .nav-h{display:none}\n  .nv{width:auto;flex:none;padding:6px 10px;border:1px solid var(--line);border-radius:999px;gap:6px;font-size:13.5px}\n  .nv[aria-selected=\"true\"]{border-color:var(--accent)}\n  .nv .nn{width:18px;height:18px;font-size:11px;border-radius:50%}\n  .nb{font-size:11px;padding:0 6px}\n  .saveline{margin:0;border-top:1px solid var(--line);padding:5px 16px;font-size:12px}\n  .main{padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n  header.top{padding-block:16px 12px} h1{font-size:21px}\n  .bar{left:0}\n  .steps{position:static}\n  .kv{grid-template-columns:1fr;gap:2px 0} .kv dd{margin-bottom:6px}\n  .caserow .ca{align-items:flex-start}\n}\n\n/* Laws view: each provision as its own sheet, Dhivehi text right to left, sub-paragraphs stepped in by level. */\n.lw-sec{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:6px;min-width:0}\n.lw-h{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;justify-content:space-between}\n.lw-n{font-size:12.5px;font-weight:600;color:var(--accent);letter-spacing:.03em;font-variant-numeric:tabular-nums}\n.lw-t{font-family:var(--f-thaana);font-weight:600;font-size:16px;line-height:1.8;text-align:right}\n.lw-c{font-size:12px;color:var(--muted)}\n.lw-body{font-family:var(--f-thaana);font-size:15.5px;line-height:2;text-align:right;overflow-wrap:anywhere;border-top:1px solid var(--line);padding-top:8px}\n.lw-body p{margin:0 0 6px}\n.lw-body p.l1{padding-inline-start:26px}\n.lw-body p.l2{padding-inline-start:52px}\n#view-in span.act{cursor:pointer}\n#view-in span.act::after{content:\" \\203A\"}\n#view-in span.act:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\n\n/* Glass: translucent panels floating over a soft colour field; system type for English, Faruma for Dhivehi; capsule controls. */\n:host{\n  --bg:#eef1f7; --surface:rgba(255,255,255,.72); --ink:#1d1d1f; --muted:#62646b; --line:rgba(60,60,67,.16);\n  --accent:#0068d6; --accent-ink:#ffffff; --accent-soft:rgba(0,113,227,.12); --warn:#c4001a; --warn-soft:rgba(215,0,21,.09); --flag:#a04a00; --flag-soft:rgba(255,149,0,.17);\n  --good:#147a35; --good-soft:rgba(52,199,89,.17);\n  --glass:rgba(255,255,255,.58); --glass-brd:rgba(255,255,255,.8); --glass-in:rgba(255,255,255,.62); --glass-shadow:0 10px 36px rgba(28,39,70,.10), 0 1px 0 rgba(255,255,255,.7) inset;\n  --blob1:rgba(110,165,255,.50); --blob2:rgba(120,220,205,.42); --blob3:rgba(255,186,150,.34);\n  --f-display:-apple-system,BlinkMacSystemFont,\"SF Pro Display\",\"Segoe UI Variable Display\",\"Segoe UI\",system-ui,Roboto,sans-serif;\n  --f-body:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Segoe UI Variable Text\",\"Segoe UI\",system-ui,Roboto,sans-serif;\n  --f-thaana:\"Faruma\",\"MV Faseyha\",\"MV Boli\",-apple-system,sans-serif;\n  --side-w:276px; color-scheme:light}\n\n\n.page{background:var(--bg);font-family:var(--f-body);font-size:15px;letter-spacing:-.003em;-webkit-font-smoothing:antialiased}\n.page::before{content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;background:\n  radial-gradient(62vw 52vh at 8% -4%,var(--blob1),transparent 62%),\n  radial-gradient(52vw 46vh at 98% 8%,var(--blob2),transparent 62%),\n  radial-gradient(64vw 60vh at 72% 104%,var(--blob3),transparent 62%)}\n.side,.card,.qblock,.caserow,.part,.bar .in,.steps,.paper,.empty{background:var(--glass);-webkit-backdrop-filter:blur(26px) saturate(180%);backdrop-filter:blur(26px) saturate(180%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n.app{grid-template-columns:calc(var(--side-w) + 28px) minmax(0,1fr)}\n.side{margin:14px;top:14px;height:calc(100vh - 28px);border-radius:28px;padding:20px 12px 16px;gap:4px}\n.brand{border-bottom:0;padding:2px 10px 10px}\n.brand .prod{font-family:var(--f-display);font-size:18px;font-weight:700;letter-spacing:-.02em}\n.brand .court{font-size:15.5px;color:var(--muted);line-height:1.9}\n.nav{gap:3px}\n.nav-h{font-size:11.5px;letter-spacing:.04em;padding:16px 12px 5px}\n.nv{border-radius:14px;padding:9px 12px;font-size:14.5px;transition:background .15s}\n.nv:hover{background:var(--accent-soft)}\n.nv[aria-selected=\"true\"]{background:var(--accent);color:var(--accent-ink);box-shadow:0 4px 14px rgba(0,113,227,.28)}\n.nv .nn{width:22px;height:22px;background:none;border:0;color:var(--accent);display:grid;place-items:center}\n.nv .nn svg{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.nv[aria-selected=\"true\"] .nn{background:none;color:var(--accent-ink)}\n.nv[aria-selected=\"true\"] .nb{background:rgba(255,255,255,.24);color:var(--accent-ink)}\n.nb{border:0;font-size:11.5px;padding:2px 8px}\n.saveline{border-top:1px solid var(--line);padding:12px 12px 2px}\n.main{padding-left:8px;padding-right:22px}\nheader.top{padding-block:30px 20px}\nh1{font-family:var(--f-display);font-size:32px;font-weight:700;letter-spacing:-.028em}\n.eyebrow{font-size:13px;font-weight:600}\n.sub{font-size:15px;color:var(--muted);margin-top:6px}\n.card,.qblock{border-radius:24px;padding:22px}\n.caserow{border-radius:22px;padding:18px 20px}\n.part{border-radius:22px;padding:18px}\n.card h2{font-family:var(--f-display);font-size:19px;font-weight:700;letter-spacing:-.018em}\n.card h2 .n{font-size:12px;font-weight:700;background:var(--accent-soft);color:var(--accent);border-radius:8px;padding:3px 8px;letter-spacing:0}\n.card h2 .dv{font-size:17px}\n.act{background:var(--accent-soft);font-size:11.5px;padding:3px 10px}\n.card .why{font-size:13.5px;line-height:1.5}\nlabel{font-size:13.5px;font-weight:600}\ninput[type=text],select,textarea,.pcard input[type=text],.pcard textarea,.pcard select,.row input[type=text],.row select,.row textarea{background:var(--glass-in);border:1px solid var(--line);border-radius:13px;padding:11px 13px;transition:border-color .15s,box-shadow .15s}\ninput[type=text]:focus,select:focus,textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}\n.row,.pcard{background:var(--glass-in);border:1px solid var(--line);border-radius:18px;padding:16px}\n.pcard.ok{background:var(--good-soft);border-color:var(--good)}\n.btn{border-radius:999px;padding:9px 18px;font-weight:600;font-size:14.5px;background:var(--glass-in);border:1px solid var(--line);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:transform .12s,filter .15s,background .15s}\n.btn:hover{background:var(--surface)}\n.btn:active{transform:scale(.97)}\n.btn.small{padding:6px 14px;font-size:13px}\n.btn.primary{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 86%,#fff),var(--accent));border-color:transparent;color:var(--accent-ink);box-shadow:0 4px 14px rgba(0,113,227,.28)}\n.btn.primary:hover{background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 86%,#fff),var(--accent));filter:brightness(1.07)}\n.btn.ghost{background:none;border-color:transparent;color:var(--accent);backdrop-filter:none;-webkit-backdrop-filter:none}\n.btn.armed,.startbar .btn.armed{color:var(--warn);border-color:var(--warn)}\n.kbd{border-radius:999px;background:var(--glass-in);border:1px solid var(--line);padding:9px 14px;font-weight:600}\n.kbd .t{font-size:15px}\n.bar{background:none;border:0;pointer-events:none;left:calc(var(--side-w) + 28px);padding-right:22px;padding-left:8px;padding-block:0 calc(14px + env(safe-area-inset-bottom,0px))}\n.bar .in{pointer-events:auto;border-radius:26px;padding:10px 12px 10px 18px}\n.status{font-size:13.5px}\n.steps{border-radius:20px;padding:8px;margin-bottom:16px;border-bottom:1px solid var(--glass-brd);top:10px}\n.step{border:0;background:none;padding:6px 12px;font-size:13px}\n.step.cur{background:var(--accent);color:var(--accent-ink)}\n.step.cur b{color:var(--accent-ink)}\n.step.done .dot{background:var(--good)}\n.ready{border:0;font-size:12.5px;padding:6px 12px}\n.ready.ok{background:var(--good-soft);color:var(--good)}\n.pill{font-size:11.5px;padding:3px 10px}\n.court{border-radius:999px;font-size:10.5px;padding:3px 9px}\n.court.hc{background:none}\n.brand .court{padding:0}\n.none,.empty{border-radius:18px;border-style:solid;border-color:var(--line);background:none;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}\n.warnline{border-radius:12px}\n.banner{background:var(--flag-soft);border:0;border-radius:16px;color:var(--flag);font-weight:600}\n.checks{border-radius:20px;border:0}\n.audit{border-radius:14px;background:var(--glass-in)}\n.qblock .qn{letter-spacing:.04em}\n.caserow .ct{font-family:var(--f-display);font-weight:700;font-size:18px;letter-spacing:-.015em}\n[lang=dv],.thaana,.parties,.part textarea[lang=dv],.part input[lang=dv]{font-family:var(--f-thaana)}\n.part textarea,.thaana,textarea[lang=dv]{font-size:17px;line-height:2.1}\n.part .ph input{font-size:18px;font-weight:400}\n.parties{font-size:16px;line-height:2}\n.seg{display:inline-flex;background:var(--glass-in);border:1px solid var(--line);border-radius:999px;padding:3px;gap:2px;align-self:flex-start}\n.seg button{appearance:none;border:0;background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--muted);padding:6px 16px;border-radius:999px;cursor:pointer}\n.seg button[aria-pressed=\"true\"]{background:var(--surface);color:var(--ink);box-shadow:0 1px 4px rgba(0,0,0,.12)}\n.paper{border-radius:22px;padding:clamp(22px,6vw,64px);font-family:var(--f-thaana);font-size:18px;line-height:2.3;direction:rtl;text-align:justify;background:var(--surface)}\n.paper .hd{text-align:center;white-space:pre-wrap;margin-bottom:28px}\n.paper h3{font-family:var(--f-thaana);font-weight:400;font-size:20px;text-align:center;margin:30px 0 12px;text-decoration:underline;text-underline-offset:8px}\n.paper p{margin:0 0 14px;white-space:pre-wrap}\n.hometools{display:flex;gap:10px;flex-wrap:wrap;align-items:center}\n.hometools input{flex:1 1 220px}\n.flow ol{font-size:14.5px}\n@media (max-width:900px){\n  .app{display:block}\n  .side{margin:0;top:0;height:auto;border-radius:0 0 22px 22px;border-top:0;border-inline:0;padding:calc(10px + env(safe-area-inset-top,0px)) 0 0}\n  .brand{padding:0 18px 8px}\n  .brand .prod{font-size:16px}\n  .nav{padding:0 12px 10px;gap:6px}\n  .nv{border:0;background:var(--glass-in);padding:7px 12px;font-size:13.5px;border-radius:999px}\n  .nv .nn,.nv .nn svg{width:17px;height:17px}\n  .saveline{padding:6px 18px 8px;font-size:12px}\n  .main{padding-left:14px;padding-right:14px}\n  header.top{padding-block:18px 14px} h1{font-size:26px}\n  .card,.qblock{border-radius:22px;padding:18px}\n  .bar{left:0;padding-inline:10px;padding-block:0 calc(10px + env(safe-area-inset-bottom,0px))}\n  .bar .in{border-radius:24px;padding:10px 12px}\n  .bar .actions{width:100%;justify-content:flex-end}\n  .steps{position:static}\n  .page{padding-bottom:170px}\n}\n\n/* Liquid glass, Apple Modern palette: #F5F5F7 ground, #1D1D1F ink, #AAAAAA quiet grey, #007AFF accent. Panels are translucent layers with blur and a lit top edge; the active tab is a soft blue pill. */\n:host{\n  --bg:#F5F5F7; --ink:#1D1D1F; --muted:#6E6E73; --quiet:#AAAAAA; --line:rgba(29,29,31,.11); --surface:rgba(255,255,255,.8);\n  --accent:#007AFF; --accent-ink:#FFFFFF; --accent-soft:rgba(0,122,255,.13);\n  --glass-bg:linear-gradient(140deg,rgba(255,255,255,.80),rgba(255,255,255,.50)); --glass-brd:rgba(255,255,255,.9); --glass-in:rgba(255,255,255,.66);\n  --glass-shadow:0 14px 40px rgba(29,29,31,.09),0 1px 0 rgba(255,255,255,.95) inset,0 -1px 0 rgba(29,29,31,.04) inset;\n  --blob1:rgba(0,122,255,.17); --blob2:rgba(170,170,170,.30); --blob3:rgba(0,122,255,.09)}\n\n\n.side,.card,.qblock,.caserow,.part,.bar .in,.steps,.paper,.lw-sec{background:var(--glass-bg);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n.lw-sec{border-radius:22px;padding:18px}\n.nv{color:var(--ink);font-weight:500}\n.nv .nn{color:var(--muted)}\n.nv:hover{background:rgba(127,127,127,.10)}\n.nv[aria-selected=\"true\"]{background:var(--accent-soft);color:var(--accent);font-weight:600;box-shadow:none}\n.nv[aria-selected=\"true\"] .nn{color:var(--accent)}\n.nv[aria-selected=\"true\"] .nb{background:var(--accent-soft);color:var(--accent)}\n.step.cur{background:var(--accent-soft);color:var(--accent)}\n.step.cur b{color:var(--accent)}\n.btn.primary,.btn.primary:hover{background:var(--accent);box-shadow:0 6px 18px rgba(0,122,255,.30),0 1px 0 rgba(255,255,255,.35) inset}\n.btn{box-shadow:0 1px 0 rgba(255,255,255,.6) inset}\n.card h2 .n{background:var(--accent-soft);color:var(--accent)}\n::placeholder{color:var(--quiet)}\n@media (max-width:900px){\n  .side{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;position:static;border-radius:0;padding:calc(12px + env(safe-area-inset-top,0px)) 0 0}\n  .brand{padding:0 18px 2px}\n  .saveline{border:0;padding:0 18px;font-size:12px}\n  .nav{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9;flex-direction:row;align-items:center;justify-content:space-between;gap:2px;padding:6px;border-radius:999px;overflow-x:auto;scrollbar-width:none;\n    background:var(--glass-bg);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);border:1px solid var(--glass-brd);box-shadow:var(--glass-shadow)}\n  .nv{flex:0 0 auto;width:auto;background:none;border:0;border-radius:999px;padding:10px 10px;gap:7px;font-size:14px;min-height:44px}\n  .nv .nn,.nv .nn svg{width:22px;height:22px}\n  .nv .ni{display:none}\n  .nv[aria-selected=\"true\"]{padding:10px 14px}\n  .nv[aria-selected=\"true\"] .ni{display:inline}\n  .nv .nb{display:none}\n  .bar{bottom:calc(68px + env(safe-area-inset-bottom,0px));padding-block:0 8px;z-index:8}\n  .bar .in{padding:8px 10px;gap:8px}\n  .bar .btn,.bar .kbd{padding:7px 13px;font-size:13.5px}\n  .page{padding-bottom:250px}\n}\n\n\n\n:host{--f-display:Faruma,\"MV Boli\",sans-serif;--f-body:Faruma,\"MV Boli\",sans-serif;--f-thaana:Faruma,\"MV Boli\",sans-serif}\n:host{font-family:Faruma,\"MV Boli\",sans-serif}\n.page{font-size:16px;line-height:1.8}\nh1,h2,h3,.card h2{font-family:Faruma,sans-serif;font-weight:700}\ninput,select,textarea,button{font-family:Faruma,\"MV Boli\",sans-serif}\n.court{text-align:right}\nheader.top{padding-block:14px 6px}\n",html:"<div class=\"app\">\n<aside class=\"side\" id=\"side\">\n  <div class=\"brand\">\n    <div class=\"court\" lang=\"dv\" dir=\"rtl\">ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު</div>\n    <div class=\"prod\">Criminal Judgement Desk</div>\n  </div>\n  <nav class=\"nav\" role=\"tablist\" aria-label=\"Desk sections\">\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-home\" aria-selected=\"true\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7.5A2.5 2.5 0 0 1 6.5 5H10l2 2.5h5.5A2.5 2.5 0 0 1 20 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z\"/></svg></span><span class=\"ni\">Cases</span><span class=\"nb\" id=\"nb-home\" hidden></span></button>\n    <div class=\"nav-h\">This case</div>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-in\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z\"/><path d=\"M14 3.5V8h4M9 12h6M9 15.5h6\"/></svg></span><span class=\"ni\">Case file</span><span class=\"nb\" id=\"nb-in\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-cl\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 4v16M6 20h12M5 8h14M5 8l-2.5 6a3 3 0 0 0 5 0zM19 8l-2.5 6a3 3 0 0 0 5 0z\"/></svg></span><span class=\"ni\">Precedents</span><span class=\"nb\" id=\"nb-cl\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-ol\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"12\" r=\"1.2\"/><circle cx=\"4.5\" cy=\"18\" r=\"1.2\"/></svg></span><span class=\"ni\">Reasoning</span><span class=\"nb\" id=\"nb-ol\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-dv\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z\"/><path d=\"M14.5 6.5l3 3\"/></svg></span><span class=\"ni\">Judgement</span><span class=\"nb\" id=\"nb-dv\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-pt\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M8.2 12.3l2.6 2.6 5-5.4\"/></svg></span><span class=\"ni\">Review</span><span class=\"nb\" id=\"nb-pt\" hidden></span></button>\n    <div class=\"nav-h\">Reference</div>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-lib\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4.5v15M9.5 4.5v15M14 5l4.5 14M3.5 19.5h17\"/></svg></span><span class=\"ni\">Case-law library</span><span class=\"nb\" id=\"nb-lib\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-act\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5.5 5A1.5 1.5 0 0 1 7 3.5h11.5v14H7A1.5 1.5 0 0 0 5.5 19z\"/><path d=\"M5.5 19A1.5 1.5 0 0 0 7 20.5h11.5v-3M9.5 8h5.5M9.5 11.5h5.5\"/></svg></span><span class=\"ni\">Laws</span><span class=\"nb\" id=\"nb-act\" hidden></span></button>\n    <button type=\"button\" class=\"nv\" role=\"tab\" id=\"tab-set\" aria-selected=\"false\"><span class=\"nn\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1\"/><circle cx=\"15\" cy=\"7\" r=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/></svg></span><span class=\"ni\">Standing instructions</span><span class=\"nb\" id=\"nb-set\" hidden></span></button>\n  </nav>\n  <div class=\"saveline\" id=\"saveLine\" aria-live=\"polite\"></div>\n</aside>\n<main class=\"main\"><div class=\"wrap\">\n  <header class=\"top\">\n    <div class=\"eyebrow\" id=\"hCase\" dir=\"auto\" hidden></div>\n    <h1 id=\"hTitle\">Cases</h1>\n    <p class=\"sub\" id=\"hSub\"></p>\n  </header>\n\n  <section id=\"view-home\">\n    <div class=\"stack\">\n      <div class=\"card\">\n        <div class=\"hometools\">\n          <button type=\"button\" class=\"btn primary\" id=\"homeNew\">New case</button>\n          <input type=\"text\" id=\"homeQ\" dir=\"auto\" placeholder=\"Search your cases\" aria-label=\"Search your cases\">\n          <button type=\"button\" class=\"btn\" id=\"homeEx\">Test case</button>\n          <button type=\"button\" class=\"btn\" id=\"homeBackup\">Back up</button>\n          <button type=\"button\" class=\"btn\" id=\"homeRestore\">Restore</button>\n          <input type=\"file\" id=\"homeFile\" accept=\".json,application/json\" hidden>\n        </div>\n        <p class=\"hint\" id=\"homeNote\" style=\"margin-top:10px\"></p>\n        <div id=\"typePicker\" hidden></div>\n      </div>\n      <div class=\"stack\" id=\"homeList\" style=\"gap:10px\"></div>\n      <div class=\"card flow\">\n        <h2>How a judgement is made here</h2>\n        <ol>\n          <li><b>Case file.</b> The charges, the plea, the defence, the evidence, your questions and findings, and your verdict and sentence. The desk works out the Penal Code guideline sentence from the factors you tick.</li>\n          <li><b>Precedents.</b> The desk looks for judgments that decided the same legal question. You read the paragraph and confirm it, or remove it.</li>\n          <li><b>Reasoning.</b> For each question: facts found, rule, application, answer. You correct and approve it.</li>\n          <li><b>Judgement.</b> Written in Dhivehi to the approved reasoning, citing only what you confirmed.</li>\n          <li><b>Review.</b> Every citation, section, finding and sentence is checked against what you gave.</li>\n          <li><b>Issue.</b> Read it through as a document, copy it into the court system, or download it as a Word file set in Faruma.</li>\n        </ol>\n      </div>\n    </div>\n  </section>\n\n  <section id=\"view-in\" hidden>\n    <div class=\"banner\" id=\"exBanner\" hidden><span id=\"startNote\" aria-live=\"polite\"></span></div>\n    <nav class=\"steps\" id=\"steps\" aria-label=\"Jump to a section\"><div class=\"in\" id=\"stepsIn\"></div></nav>\n\n    <div class=\"stack\">\n      <div class=\"typebar\"><label for=\"typeSel\">Kind of matter</label><select id=\"typeSel\"></select></div>\n      <div id=\"procBoxes\" class=\"stack\" hidden></div>\n      <!-- 01 -->\n      <div class=\"card\" id=\"sec-01\">\n        <h2><span class=\"n\">01</span>Case and parties <span class=\"dv\" lang=\"dv\">މައްސަލައާއި ފަރާތްތައް</span></h2>\n        <span class=\"act\" data-law=\"ja\" data-q=\"66, sch5\">Judicature Act s.66, Schedule 5</span> <span class=\"act\" data-law=\"crpc\" data-q=\"180-181, 205\">Criminal Procedure Act s.180–181, s.205</span> <span class=\"act\" data-law=\"reg\" data-q=\"105, 153-154\">Regulation art. 105, 153–154</span>\n        <p class=\"why\">Use placeholders for names and fill them in after copying. The case completion report must show the accused's identity, age or date of birth, the dates filed and concluded, and the charge (Criminal Procedure Act s.181).</p>\n        <div class=\"grid\">\n          <div class=\"field\"><label for=\"caseNo\">Case number</label><input type=\"text\" id=\"caseNo\" data-k=\"caseNo\" dir=\"auto\"><span class=\"hint\">Leave blank for a placeholder</span></div>\n          <div class=\"field\"><label for=\"regNo\">Court register number</label><input type=\"text\" id=\"regNo\" data-k=\"regNo\" dir=\"auto\"><span class=\"hint\">Shown in brackets under the case number on the cover</span></div>\n          <div class=\"field\"><label for=\"reportNo\">Report number</label><input type=\"text\" id=\"reportNo\" data-k=\"reportNo\" dir=\"auto\"><span class=\"hint\">Regulation art. 154(ހ)(1)</span></div>\n          <div class=\"field\"><label for=\"fileNo\">File number</label><input type=\"text\" id=\"fileNo\" data-k=\"fileNo\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"chargeFormNo\">Charge form number</label><input type=\"text\" id=\"chargeFormNo\" data-k=\"chargeFormNo\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"pgRef\">Prosecutor General's reference</label><input type=\"text\" id=\"pgRef\" data-k=\"pgRef\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"policeRef\">Police / investigating agency reference</label><input type=\"text\" id=\"policeRef\" data-k=\"policeRef\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"filedOn\">Date the charge was filed (s.81)</label><input type=\"text\" id=\"filedOn\" data-k=\"filedOn\" dir=\"auto\"><span class=\"hint\">Give Hijri and Gregorian if you have them</span></div>\n          <div class=\"field\"><label for=\"acceptedOn\">Date the charge was accepted</label><input type=\"text\" id=\"acceptedOn\" data-k=\"acceptedOn\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"judgedOn\">Date of judgement</label><input type=\"text\" id=\"judgedOn\" data-k=\"judgedOn\" dir=\"auto\"><span class=\"hint\">e.g. 12 ނޮވެމްބަރު 2026</span></div>\n          <div class=\"field\"><label for=\"offenceKind\">Kind of case<span class=\"req\">*</span></label><input type=\"text\" id=\"offenceKind\" data-k=\"offenceKind\" dir=\"auto\"><span class=\"hint\">e.g. assault and theft (ޖެހުމާއި ވައްކަން)</span></div>\n          <div class=\"field full\"><label for=\"courtFooter\">Page footer (court address and contacts)</label><input type=\"text\" id=\"courtFooter\" data-k=\"courtFooter\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"prosecutor\">Prosecution</label><input type=\"text\" id=\"prosecutor\" data-k=\"prosecutor\" dir=\"auto\" lang=\"dv\"><span class=\"hint\">The State, represented by the Prosecutor General's Office</span></div>\n          <div class=\"field\"><label for=\"prosecutorName\">Prosecutor who appeared</label><input type=\"text\" id=\"prosecutorName\" data-k=\"prosecutorName\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"accused\">Accused</label><input type=\"text\" id=\"accused\" data-k=\"accused\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"accusedCounsel\">Accused's counsel (s.51, s.114)</label><input type=\"text\" id=\"accusedCounsel\" data-k=\"accusedCounsel\" dir=\"auto\"><span class=\"hint\">Name, or \"none: appeared in person\"</span></div>\n          <div class=\"field\"><label for=\"accusedAge\">Age or date of birth at the offence</label><input type=\"text\" id=\"accusedAge\" data-k=\"accusedAge\" dir=\"auto\"><span class=\"hint\">Under 18: the juvenile rules apply (s.205; Penal Code s.1104(ބ))</span></div>\n          <div class=\"field\"><label for=\"accusedAddress\">Accused's address</label><input type=\"text\" id=\"accusedAddress\" data-k=\"accusedAddress\" dir=\"auto\" lang=\"dv\"></div>\n          <div class=\"field\"><label for=\"victim\">Victim (or \"none\")</label><input type=\"text\" id=\"victim\" data-k=\"victim\" dir=\"auto\" lang=\"dv\"><span class=\"hint\">Use a placeholder; in sexual offence cases the victim's identity is withheld (Sexual Offences Act s.59)</span></div>\n          <div class=\"field\"><label for=\"custody\">Custody before judgement (s.186)</label><input type=\"text\" id=\"custody\" data-k=\"custody\" dir=\"auto\"><span class=\"hint\">Dates held, or \"on bail / released on conditions\", and total days</span></div>\n          <div class=\"field\"><label for=\"interpreter\">Language or interpreter (s.166–167)</label><input type=\"text\" id=\"interpreter\" data-k=\"interpreter\" dir=\"auto\"><span class=\"hint\">Only if the accused needed one</span></div>\n        </div>\n      </div>\n\n      <!-- 02 -->\n      <div class=\"card\" id=\"sec-02\">\n        <h2><span class=\"n\">02</span>The charges <span class=\"dv\" lang=\"dv\">ދައުވާ</span></h2>\n        <span class=\"act\" data-law=\"crpc\" data-q=\"81-93\">Criminal Procedure Act s.81–93</span> <span class=\"act\" data-law=\"pc\" data-q=\"90-94\">Penal Code s.90–94</span>\n        <p class=\"why\">One row per charge, as the charge sheet sets it out: the law and the article, the grade, and the particulars (when, where, what the accused is said to have done, and to whom). Each charge gets its own verdict and sentence in box 08.</p>\n        <div class=\"stack\" id=\"chList\" style=\"gap:10px\"></div>\n        <div style=\"margin-top:12px\"><button class=\"btn small\" id=\"addCh\">Add a charge</button></div>\n        <div class=\"field\" style=\"margin-top:16px\"><label for=\"chargeFacts\">The State's case in brief<span class=\"req\">*</span></label><textarea id=\"chargeFacts\" data-k=\"chargeFacts\" dir=\"auto\"></textarea><span class=\"hint\">What the State says happened, in order, as put in the charge and the opening</span></div>\n      </div>\n\n      <!-- 03 -->\n      <div class=\"card\" id=\"sec-03\">\n        <h2><span class=\"n\">03</span>Preliminary hearing and plea <span class=\"dv\" lang=\"dv\">އިބްތިދާއީ އަޑުއެހުން</span></h2>\n        <span class=\"act\" data-law=\"crpc\" data-q=\"104-122, 129-137, 162\">Criminal Procedure Act s.104–122, s.129–137, s.162</span> <span class=\"act\" data-law=\"reg\" data-q=\"109-123\">Regulation art. 109–123</span>\n        <p class=\"why\">How the accused answered each charge, whether a confession was checked and accepted (s.108), any plea agreement (s.104), any bar to prosecution (s.110, s.120; Penal Code chapter 60) and pre-trial motions or disclosure rulings.</p>\n        <div class=\"grid\">\n          <div class=\"field\"><label for=\"prelimOn\">Date of the preliminary hearing</label><input type=\"text\" id=\"prelimOn\" data-k=\"prelimOn\" dir=\"auto\"></div>\n          <div class=\"field\"><label for=\"route\">How the case was decided</label><select id=\"route\" data-k=\"route\">\n            <option value=\"trial\">After a full trial (s.138–140)</option><option value=\"expedited\">Expedited trial after a confession at the preliminary hearing (s.108, s.162)</option><option value=\"mixed\">Some charges admitted, others tried</option></select></div>\n          <div class=\"field full\"><label for=\"plea\">The accused's answer to each charge (s.107)<span class=\"req\">*</span></label><textarea id=\"plea\" data-k=\"plea\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">e.g. Charge 1: denied. Charge 2: admitted at the preliminary hearing on 2 July 2026</span></div>\n          <div class=\"field full\"><label for=\"confession\">Confession: how it was made and checked (s.108; Evidence Act s.73–76, s.85)</label><textarea id=\"confession\" data-k=\"confession\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Leave blank if none. Note whether it covered every element and whether it was later withdrawn</span></div>\n          <div class=\"field\"><label for=\"pleaDeal\">Plea agreement (s.104)</label><input type=\"text\" id=\"pleaDeal\" data-k=\"pleaDeal\" dir=\"auto\"><span class=\"hint\">Terms and whether the court accepted it; or blank</span></div>\n          <div class=\"field\"><label for=\"bars\">Bar to prosecution raised (s.110, s.120)</label><input type=\"text\" id=\"bars\" data-k=\"bars\" dir=\"auto\"><span class=\"hint\">e.g. time limit (Penal Code s.61), double jeopardy (s.64); and your ruling</span></div>\n          <div class=\"field full\"><label for=\"pretrial\">Pre-trial motions, disclosure and depositions (s.117–137)</label><textarea id=\"pretrial\" data-k=\"pretrial\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n        </div>\n      </div>\n\n      <!-- 04 -->\n      <div class=\"card\" id=\"sec-04\">\n        <h2><span class=\"n\">04</span>The defence <span class=\"dv\" lang=\"dv\">ދިފާއު</span></h2>\n        <span class=\"act\" data-law=\"pc\" data-q=\"15, 40-58\">Penal Code s.15, chapters 40–50</span> <span class=\"act\" data-law=\"ea\" data-q=\"138, 145\">Evidence Act s.138, s.145</span>\n        <p class=\"why\">What the accused says. A general defence (justification, excuse, bar to prosecution) must be proved by the accused on the balance of probabilities; the State must still prove every element beyond reasonable doubt (Penal Code s.15; Evidence Act s.138(ނ), s.145(ބ)).</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"defence\">The accused's account and the defence put forward<span class=\"req\">*</span></label><textarea id=\"defence\" data-k=\"defence\" dir=\"auto\"></textarea><span class=\"hint\">Denial, alibi (s.122), self-defence (Penal Code s.45), mistake, duress, and so on, with the facts relied on. Leave blank only if every charge was admitted.</span></div>\n          <div class=\"field\"><label for=\"defenceKind\">General defence relied on</label><select id=\"defenceKind\" data-k=\"defenceKind\">\n            <option value=\"\">None: denial only</option><option value=\"justification\">Justification (Penal Code ch. 40)</option><option value=\"excuse\">Excuse (Penal Code ch. 50)</option><option value=\"bar\">Bar to prosecution (Penal Code ch. 60)</option><option value=\"alibi\">Alibi (CrPC s.122)</option><option value=\"other\">Other</option></select></div>\n          <div class=\"field\"><label for=\"defenceArt\">Article of the defence relied on</label><input type=\"text\" id=\"defenceArt\" data-k=\"defenceArt\" dir=\"auto\"><span class=\"hint\">e.g. Penal Code s.45</span></div>\n        </div>\n      </div>\n\n      <!-- 05 -->\n      <div class=\"card\" id=\"sec-05\">\n        <h2><span class=\"n\">05</span>Course of the trial <span class=\"dv\" lang=\"dv\">ޝަރީއަތް ކުރިއަށް ދިޔަ ގޮތް</span></h2>\n        <span class=\"act\" data-law=\"crpc\" data-q=\"138-152, 163-170\">Criminal Procedure Act s.138–152, s.163–170</span> <span class=\"act\" data-law=\"reg\" data-q=\"124-135\">Regulation art. 124–135</span>\n        <p class=\"why\">The stages the judgement should record. Leave blank anything that did not happen.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"hearings\">Trial hearings, adjournments and objections (s.163–165)</label><textarea id=\"hearings\" data-k=\"hearings\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n          <div class=\"field full\"><label for=\"rulings\">Rulings on admissibility of evidence (Evidence Act s.41, s.114–116)</label><textarea id=\"rulings\" data-k=\"rulings\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">What was objected to, your ruling and the reason</span></div>\n          <div class=\"field full\"><label for=\"closing\">Closing statements (s.150)</label><textarea id=\"closing\" data-k=\"closing\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">The main points of each side's closing statement</span></div>\n          <div class=\"field\"><label for=\"closedOn\">Date the hearings were closed (s.151)</label><input type=\"text\" id=\"closedOn\" data-k=\"closedOn\" dir=\"auto\"></div>\n        </div>\n      </div>\n\n      <!-- 06 -->\n      <div class=\"card\" id=\"sec-06\">\n        <h2><span class=\"n\">06</span>Evidence <span class=\"dv\" lang=\"dv\">ހުށަހެޅުނު ހެކި</span></h2>\n        <span class=\"act\" data-law=\"ea\" data-q=\"37-41, 45-56, 64-67, 73-92\">Evidence Act s.37–41, s.45–56, s.64–67, s.73–92</span> <span class=\"act\" data-law=\"reg\" data-q=\"126-127\">Regulation art. 126–127</span>\n        <p class=\"why\">One row per witness or exhibit, in the order produced: the State's evidence first, then the defence's. Say what kind it is and whether it is first-degree (it proves the fact directly: an eyewitness, a confession in court, a first-degree document) or second-degree (it only supports it) (Evidence Act s.38–40). Your view of the evidence goes in box 07.</p>\n        <div class=\"stack\" id=\"evList\" style=\"gap:10px\"></div>\n        <div style=\"margin-top:12px\"><button class=\"btn small\" id=\"addEv\">Add evidence</button></div>\n      </div>\n\n      <!-- 07 -->\n      <div class=\"card\" id=\"sec-07\">\n        <h2><span class=\"n\">07</span>Questions and your findings <span class=\"dv\" lang=\"dv\">ސުވާލުތަކާއި ނިންމުންތައް</span></h2>\n        <span class=\"act\" data-law=\"pc\" data-q=\"15, 20-24, 30\">Penal Code s.15, s.20–24, s.30</span> <span class=\"act\" data-law=\"crpc\" data-q=\"155-156\">Criminal Procedure Act s.155–156</span>\n        <p class=\"why\">Each element of each charge (the act, the circumstances, the result and the required state of mind under Penal Code s.24), each question on the evidence and each defence is a question. One row per question, with your finding and your reasons: which evidence you accept or reject and why. The draft writes up your findings; it never decides anything for you.</p>\n        <div class=\"stack\" id=\"issList\" style=\"gap:10px\"></div>\n        <div style=\"margin-top:12px\"><button class=\"btn small\" id=\"addIss\">Add a question</button></div>\n        <div class=\"field\" style=\"margin-top:16px\"><label for=\"args\">Every other point the parties raised, and your answer to each</label><textarea id=\"args\" data-k=\"args\" dir=\"auto\" style=\"min-height:80px\"></textarea><span class=\"hint\">One per line: who raised it, the point, your answer and why.</span></div>\n        <div class=\"field\" style=\"margin-top:16px\"><label for=\"credibility\">General view of the witnesses (optional)</label><textarea id=\"credibility\" data-k=\"credibility\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n      </div>\n\n      <!-- 08 -->\n      <div class=\"card\" id=\"sec-08\">\n        <h2><span class=\"n\">08</span>Verdict and sentence <span class=\"dv\" lang=\"dv\">ހުކުމާއި އަދަބު</span></h2>\n        <span class=\"act\" data-law=\"pc\" data-q=\"92-93, 1000-1008, 1100-1110, 1200-1205\">Penal Code s.92–93, s.1000–1110, s.1200–1205</span> <span class=\"act\" data-law=\"crpc\" data-q=\"159-161, 186\">Criminal Procedure Act s.159–161, s.186</span> <span class=\"act\" data-law=\"reg\" data-q=\"136-142\">Regulation art. 136–142</span>\n        <p class=\"why\">For each charge: proved or not proved. For a Penal Code charge the desk works out the guideline sentence from the table in s.1002 and the factors you tick (s.1100–1110), and for several charges the total under s.1006. The judgement must say how the guideline was reached (s.1000(ހ); CrPC s.156(ށ)(6)), and give reasons if you depart from it by two steps or more (s.1003(ށ)). Charges under other Acts take the penalty that Act sets.</p>\n        <div class=\"stack\" id=\"vdList\" style=\"gap:10px\"></div>\n        <div class=\"sub2\">All charges together (s.1006)</div>\n        <div id=\"aggBox\" class=\"none\"></div>\n        <div class=\"grid\" style=\"margin-top:12px\">\n          <div class=\"field full\"><label for=\"finalSentence\">Sentence you impose, in words<span class=\"req\">*</span></label><textarea id=\"finalSentence\" data-k=\"finalSentence\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">e.g. 4 months 24 days in prison in total; or \"acquitted and released\". The draft writes your sentence, not the desk's calculation, where they differ.</span></div>\n          <div class=\"field full\"><label for=\"custodyCredit\">Time already in custody to be deducted (s.186)</label><input type=\"text\" id=\"custodyCredit\" data-k=\"custodyCredit\" dir=\"auto\"></div>\n        </div>\n      </div>\n\n      <!-- 09 -->\n      <div class=\"card\" id=\"sec-09\">\n        <h2><span class=\"n\">09</span>Orders and measures <span class=\"dv\" lang=\"dv\">ފިޔަވަޅުތައް</span></h2>\n        <span class=\"act\" data-law=\"crpc\" data-q=\"156, 183-197\">Criminal Procedure Act s.156, s.183–197</span> <span class=\"act\" data-law=\"pc\" data-q=\"1005, 1007, 1105, 1202\">Penal Code s.1005, s.1007, s.1105, s.1202</span> <span class=\"act\" data-law=\"reg\" data-q=\"141-142, 168-169\">Regulation art. 141–142, 168–169</span>\n        <p class=\"why\">Orders besides the sentence. Compensation to the victim must state how it is paid and the amount (CrPC s.156(ށ)(9)); confiscation of proceeds of crime is not part of the punishment (s.193). The measures, programmes and their review appear only if you give them.</p>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"compensation\">Compensation to the victim (Penal Code s.1105)</label><input type=\"text\" id=\"compensation\" data-k=\"compensation\" dir=\"auto\"><span class=\"hint\">Amount, who pays whom, by when; or blank</span></div>\n          <div class=\"field full\"><label for=\"confiscation\">Confiscation or return of items (CrPC s.192–197)</label><input type=\"text\" id=\"confiscation\" data-k=\"confiscation\" dir=\"auto\"><span class=\"hint\">e.g. the recovered phone returned to the victim; the knife forfeited</span></div>\n          <div class=\"field full\"><label for=\"measures\">Measures ordered (Penal Code s.1007, s.1202)</label><textarea id=\"measures\" data-k=\"measures\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">Conditions, supervision, probation, orders to do or not do something</span></div>\n          <div class=\"field full\"><label for=\"programmes\">Programmes the accused must attend</label><input type=\"text\" id=\"programmes\" data-k=\"programmes\" dir=\"auto\"><span class=\"hint\">e.g. anger management, a rehabilitation or treatment programme</span></div>\n          <div class=\"field full\"><label for=\"review\">Review of the measures</label><input type=\"text\" id=\"review\" data-k=\"review\" dir=\"auto\"><span class=\"hint\">When and how the measures will be reviewed</span></div>\n          <div class=\"field full\"><label for=\"otherOrders\">Other orders, one per line</label><textarea id=\"otherOrders\" data-k=\"otherOrders\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">e.g. release from custody on acquittal (s.191)</span></div>\n        </div>\n      </div>\n\n      <!-- 10 -->\n      <div class=\"card\" id=\"sec-10\">\n        <h2><span class=\"n\">10</span>Style <span class=\"dv\" lang=\"dv\">ލިޔުމުގެ ގޮތް</span></h2>\n        <div class=\"grid\">\n          <div class=\"field full\"><label for=\"format\">Judgement format</label>\n            <select id=\"format\" data-k=\"format\"><option value=\"t12\">Your 12-part format: this court's cover, page frame, footnotes and annex, with Supreme Court writing</option><option value=\"sc\">Supreme Court format: a heading for each question</option><option value=\"crc\">Criminal Court format: ޝަރީއަތް ނިމުނު ގޮތް, elements under Penal Code s.24</option></select>\n            <span class=\"hint\">The first is your own structure (summary of the charge → answer → evidence → defence → weighing → reasons → verdict → sentence → measures → final ruling).</span></div>\n          <div class=\"field\"><label for=\"closingLine\">Closing line of the ḥukum</label>\n            <select id=\"closingLine\" data-k=\"closingLine\" class=\"thaana\"><option value=\"ހުކުމް ކުރަމެވެ.\">ހުކުމް ކުރަމެވެ. (single judge)</option><option value=\"ހުކުމް ކޮށްފީމެވެ.\">ހުކުމް ކޮށްފީމެވެ.</option></select></div>\n          <div class=\"field\"><label for=\"voice\">Voice of the reasoning</label>\n            <select id=\"voice\" data-k=\"voice\"><option value=\"impersonal\">Impersonal (ޝަރީއަތަށް ފެނެއެވެ)</option><option value=\"first\">First person where apt (އަހުރެން ދެކެމެވެ)</option></select></div>\n          <div class=\"field full\"><label for=\"law\">Other law or precedent to cite (optional)</label><textarea id=\"law\" data-k=\"law\" dir=\"auto\" style=\"min-height:60px\"></textarea><span class=\"hint\">The eleven laws you uploaded are held word for word under Laws. List anything else here.</span></div>\n          <div class=\"field full\"><label for=\"shariah\">Shari'ah principles (optional)</label><textarea id=\"shariah\" data-k=\"shariah\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n          <div class=\"field full\"><label for=\"notes\">Anything else for the draft (optional)</label><textarea id=\"notes\" data-k=\"notes\" dir=\"auto\" style=\"min-height:60px\"></textarea></div>\n        </div>\n      </div>\n      <div class=\"checks\" id=\"checksBox\" hidden><h3>Checks against the Acts</h3><ul id=\"checksList\"></ul></div>\n    </div>\n  </section>\n\n  <section id=\"view-dv\" hidden><div class=\"stack\"><div class=\"seg\" id=\"dvMode\" hidden><button type=\"button\" id=\"dvEdit\" aria-pressed=\"true\">Edit parts</button><button type=\"button\" id=\"dvRead\" aria-pressed=\"false\">Read as document</button></div><div class=\"paper\" id=\"paper\" dir=\"rtl\" lang=\"dv\" hidden></div><div class=\"stack\" id=\"dvParts\"></div></div></section>\n  <section id=\"view-en\" hidden><div class=\"stack\" id=\"enParts\"></div></section>\n  <section id=\"view-pt\" hidden><div class=\"stack\"><div class=\"card\"><h2>Review of the draft</h2><p class=\"why\">When the Dhivehi draft is finished the desk checks it: every case cited against the precedents you confirmed, every section, finding and amount against what you gave, and the language. Correct the draft, then check again.</p><div class=\"pc-act\"><button type=\"button\" class=\"btn\" id=\"auditRun\" hidden>Check the draft again</button></div><div id=\"auditBody\"></div></div><div class=\"card\"><h2>Checks on the case file</h2><p class=\"why\">Raised from the form before writing. Not part of the judgement.</p><ul class=\"points\" id=\"pointsList\"></ul>\n    <p class=\"flagnote\">Inside the text, anything marked <b>[ޔަގީންކުރައްވާ: …]</b> or <b>[VERIFY: …]</b> needs your check. Delete each mark once you've confirmed it.</p></div></div></section>\n\n  <section id=\"view-cl\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Precedents, question by question</h2>\n      <p class=\"why\">The desk finds, for each question, the judgments that decided the same legal point and uses them automatically in the reasoning and the judgement. They come from Saeed Lex summaries, so each is marked in the draft until you have read the paragraph and confirmed it. Similar but not identical judgments are shown and left out unless you choose to use them.</p>\n      <div class=\"pc-act\"><button type=\"button\" class=\"btn primary\" id=\"precRun\">Find precedents for my questions</button><button type=\"button\" class=\"btn\" id=\"precStop\" hidden>Stop</button></div>\n      <p class=\"hint\" id=\"precProg\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n      <p class=\"hint\" id=\"precLib\"></p>\n    </div>\n    <div class=\"stack\" id=\"precBody\"></div>\n  </div></section>\n\n  <section id=\"view-ol\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Reasoning outline</h2>\n      <p class=\"why\">Before any Dhivehi is written, the desk sets out for each question the facts you found, the rule that answers it, how the rule applies and your answer. Correct it here in plain words. The judgement is then written to this outline and may not add any other ground, section or case.</p>\n      <div class=\"pc-act\"><button type=\"button\" class=\"btn primary\" id=\"olRun\">Prepare the outline</button><button type=\"button\" class=\"btn\" id=\"olStop\" hidden>Stop</button><button type=\"button\" class=\"btn\" id=\"olApprove\" hidden>Approve the outline</button></div>\n      <p class=\"hint\" id=\"olNote\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"olBody\"></div>\n  </div></section>\n\n  <section id=\"view-lib\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Search the library</h2>\n      <p class=\"why\" id=\"libMeta\"></p>\n      <div class=\"grid\">\n        <div class=\"field full\"><label for=\"libQ\">Search</label><input type=\"text\" id=\"libQ\" dir=\"auto\" placeholder=\"A legal term in English, a case number, or a party's name\"><span class=\"hint\">The notes are in English; party names are in Dhivehi. Several words narrow the search.</span></div>\n        <div class=\"field\"><label for=\"libCourt\">Court</label><select id=\"libCourt\"><option value=\"\">Both courts</option><option value=\"SC\">Supreme Court</option><option value=\"HC\">High Court</option></select></div>\n        <div class=\"field\" id=\"libForBox\"><label for=\"libForSel\">Add to which question</label><select id=\"libForSel\"></select></div>\n      </div>\n      <p class=\"hint\" id=\"libCount\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"libList\" style=\"gap:10px\"></div>\n    <div><button type=\"button\" class=\"btn\" id=\"libMore\" hidden>Show more</button></div>\n  </div></section>\n\n  <section id=\"view-act\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Read the law</h2>\n      <p class=\"why\" id=\"lwMeta\"></p>\n      <div class=\"grid\">\n        <div class=\"field\"><label for=\"lwLaw\">Law</label><select id=\"lwLaw\"></select></div>\n        <div class=\"field\" id=\"lwChapBox\"><label for=\"lwChap\">Chapter</label><select id=\"lwChap\"></select></div>\n        <div class=\"field full\"><label for=\"lwQ\">Section number, or words</label><input type=\"text\" id=\"lwQ\" dir=\"auto\" placeholder=\"139   or   262-264   or   ފައިސާ ދެއްކުމަށް\"><span class=\"hint\">Several numbers or a range work: 39, 262-264. Words are searched in the Dhivehi headings and text.</span></div>\n      </div>\n      <p class=\"hint\" id=\"lwCount\" aria-live=\"polite\" style=\"margin-top:10px\"></p>\n    </div>\n    <div class=\"stack\" id=\"lwList\" style=\"gap:10px\"></div>\n    <div><button type=\"button\" class=\"btn\" id=\"lwMore\" hidden>Show more</button></div>\n  </div></section>\n\n  <section id=\"view-set\" hidden><div class=\"stack\">\n    <div class=\"card\">\n      <h2>Your style instructions</h2>\n      <p class=\"why\">Write here whatever the desk keeps getting wrong in its Dhivehi: words to use or avoid, how you open a part, how you refer to the parties, spellings. They are applied to every judgement and override the desk's own phrase lists.</p>\n      <div class=\"field\"><label for=\"gStyle\">Standing style instructions</label><textarea id=\"gStyle\" dir=\"auto\" style=\"min-height:120px\"></textarea></div>\n    </div>\n    <div class=\"card\">\n      <h2>Law you have confirmed</h2>\n      <p class=\"why\">The Civil Procedure Act is held word for word under Laws, with checked sections of the Judicature Act and the Evidence Act, so none of that needs listing here. List sections of any other law you have checked against the Act itself, one per line, with what each provides, and the exact wording if you want it quoted. The desk quotes a section only from Laws, from here, or from box 08 of a case.</p>\n      <div class=\"field\"><label for=\"gLaw\">Confirmed law</label><textarea id=\"gLaw\" dir=\"auto\" style=\"min-height:120px\" placeholder=\"e.g. Law No. …, section …: what it provides. Exact wording: …\"></textarea></div>\n    </div>\n    <div class=\"card\">\n      <h2>Model passages</h2>\n      <p class=\"why\">The surest way to get your standard of Dhivehi is to show it. Paste a passage you consider well written, from one of your own judgements or a Supreme Court judgment, and the desk follows its register and sentence construction, never its facts. Up to four are kept.</p>\n      <div class=\"stack\" id=\"gModels\" style=\"gap:10px\"></div>\n      <div class=\"grid\" style=\"margin-top:14px\">\n        <div class=\"field\"><label for=\"gModelLabel\">What it is</label><input type=\"text\" id=\"gModelLabel\" dir=\"auto\" placeholder=\"e.g. weighing two witnesses\"></div>\n        <div class=\"field full\"><label for=\"gModelText\">Passage</label><textarea id=\"gModelText\" class=\"thaana\" dir=\"auto\" style=\"min-height:120px\"></textarea></div>\n      </div>\n      <div class=\"pc-act\" style=\"margin-top:10px\"><button type=\"button\" class=\"btn\" id=\"gAdd\">Add this passage</button><span class=\"hint\" id=\"setNote\" aria-live=\"polite\"></span></div>\n    </div>\n  </div></section>\n\n</div></main></div>\n\n<div class=\"bar\"><div class=\"in\">\n  <div class=\"status\"><button type=\"button\" class=\"ready\" id=\"ready\"></button><span id=\"status\" aria-live=\"polite\"></span></div>\n  <div class=\"actions\">\n    <button type=\"button\" class=\"kbd\" id=\"kbdBtn\" aria-pressed=\"false\" title=\"Type Thaana with a Latin keyboard (Dhivehi phonetic layout)\"><span class=\"t\" lang=\"dv\">ތާނަ</span> keyboard</button>\n    <button class=\"btn\" id=\"stopBtn\" hidden>Stop</button>\n    <button class=\"btn\" id=\"copyAll\" hidden>Copy all</button>\n    <button class=\"btn\" id=\"saveTxt\" hidden>Text file</button>\n    <button class=\"btn\" id=\"saveDoc\" hidden>Word file</button>\n    <button class=\"btn primary\" id=\"createBtn\">Write the judgement</button>\n  </div>\n</div></div>",run:function(document,window,HOST){


(function(){
"use strict";
const COURT_DV = "ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު";
const STORE = "cjd-current";
const P = "ދައުލަތް (ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް)", A = "[ދައުވާ ލިބޭ ފަރާތް]", V = "[އަނިޔާ ލިބުނު ފަރާތް]";
const C = "[ދައުވާކުރާ ފަރާތް]", R = "[ދައުވާ ލިބޭ ފަރާތް]";
const FOOTER = "މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު، [މަގު]، ބ. އޭދަފުށި، ދިވެހިރާއްޖެ، ފޯން: 6608313، އީމެއިލް: info@b-eydhafushi.court.gov.mv";

const EXAMPLE = {type:"trial",p:{},pchk:{},
  caseNo:"", regNo:"", reportNo:"", fileNo:"", chargeFormNo:"", pgRef:"", policeRef:"", filedOn:"21 July 2026", acceptedOn:"23 July 2026", judgedOn:"", offenceKind:"Assault and theft (ޖެހުމާއި ވައްކަން)", courtFooter:FOOTER,
  prosecutor:P, prosecutorName:"[ޕްރޮސިކިއުޓަރުގެ ނަން]", accused:A, accusedCounsel:"none: appeared in person", accusedAge:"24 at the date of the offence", accusedAddress:"[އެޑްރެސް]، ބ. އޭދަފުށި", victim:V,
  custody:"Arrested 14 June 2026, released on conditions on 16 June 2026 (2 days in custody)", interpreter:"",
  charges:[
    {law:"pc",art:"120(ށ)(2)",offence:"Assault causing bodily injury (ޖެހުމުގެ ކުށް)",grade:"M2",particulars:"TEST CASE (fictional). On the night of 14 June 2026, near the B. Eydhafushi harbour, the accused punched the victim in the face, splitting his lower lip.",verdict:"proved",agg:{},mit:{},adj:0,adjWhy:"",depart:"",departWhy:"",sentence:"2 months 12 days in prison",alt:""},
    {law:"pc",art:"211",offence:"Theft of a mobile phone worth MVR 3,000 (ވައްކަމުގެ ކުށް)",grade:"M1",particulars:"At the same time and place the accused took the victim's mobile phone, worth MVR 3,000, and kept it.",verdict:"proved",agg:{},mit:{m1106b:1},adj:0,adjWhy:"",depart:"",departWhy:"",sentence:"3 months 18 days in prison",alt:""}
  ],
  chargeFacts:"The State says the accused and the victim argued outside a café near the harbour at about 11.30 pm on 14 June 2026. The accused walked up to the victim and punched him once in the face, then took the victim's phone from the bench and left. Police recovered the phone from the accused's room on 15 June 2026.",
  prelimOn:"2 August 2026", route:"mixed",
  plea:"Charge 1 (assault): denied; the accused says he acted in self-defence. Charge 2 (theft): admitted at the preliminary hearing on 2 August 2026.",
  confession:"At the preliminary hearing the accused admitted taking and keeping the phone. The court explained the charge and the consequences, checked that the admission covered every element of the offence and was made freely (s.108(ހ)), and accepted it. It was not withdrawn.",
  pleaDeal:"", bars:"", pretrial:"The State disclosed its evidence on 9 August 2026 (s.129). No pre-trial motions were filed.",
  defence:"On charge 1 the accused says the victim pushed him first and raised his fist, and he punched once to protect himself.", defenceKind:"justification", defenceArt:"Penal Code s.45",
  hearings:"Trial hearings on 20 August, 3 September and 17 September 2026.", rulings:"The accused objected to the CCTV video as it had no certificate. Ruled admissible: the police officer who copied it gave evidence of how it was obtained and copied (Evidence Act s.66).", closing:"The State: the CCTV and two witnesses show the accused struck first. The accused: the victim provoked him.", closedOn:"17 September 2026",
  evidence:[
    {party:"State",kind:"Witness testimony in court (s.37(ހ))",degree:"first",title:"The victim",ref:"",summary:"Was sitting on the bench when the accused walked up and punched him once without warning. Did not push or threaten the accused. His phone was on the bench and was gone after the accused left.",cross:"Under cross-examination: admits he and the accused had argued earlier that evening; denies pushing him."},
    {party:"State",kind:"Witness testimony in court (s.37(ހ))",degree:"first",title:"An eyewitness at the café",ref:"",summary:"Saw the accused walk across to the victim and punch him. The victim was seated and did not move towards the accused before the blow.",cross:"Under cross-examination: was about 10 metres away; the area was lit."},
    {party:"State",kind:"Audio or video (s.88)",degree:"first",title:"CCTV video from the café, 14 June 2026, 23:28–23:31",ref:"State's exhibit 3",summary:"Shows the accused approaching the seated victim and striking him once, then picking up an object from the bench and leaving. The victim does not stand or move towards the accused before the blow.",cross:""},
    {party:"State",kind:"Official document (s.61)",degree:"first",title:"Medical report, Eydhafushi Regional Hospital",ref:"State's exhibit 1",summary:"Laceration of the lower lip, 1.5 cm, sutured. Injury consistent with a blow from a fist.",cross:""},
    {party:"State",kind:"Investigating officer's statement (s.109)",degree:"second",title:"Investigating police officer",ref:"",summary:"Copied the CCTV from the café's system on 15 June 2026 and recovered the phone from the accused's room the same day.",cross:""},
    {party:"Defence",kind:"Witness testimony in court (s.37(ހ))",degree:"first",title:"The accused's friend",ref:"",summary:"Says the victim stood up and pushed the accused before the accused punched him.",cross:"Under cross-examination: arrived after the argument began; accepts he was standing behind the accused and could not see the victim's hands."}
  ],
  issues:[
    {q:"Did the accused punch the victim and cause him bodily injury (the act and the result)?",kind:"element",ci:0,finding:"Yes.",reasons:"The victim and the café eyewitness say so, the CCTV shows it, and the medical report records a lip laceration consistent with a fist. The accused does not deny the blow."},
    {q:"Did he act with the required state of mind?",kind:"element",ci:0,finding:"Yes: he acted on purpose.",reasons:"He crossed to the seated victim and struck him. The act was deliberate (Penal Code s.24(ނ))."},
    {q:"Has the accused proved self-defence (Penal Code s.45)?",kind:"defence",ci:0,finding:"No.",reasons:"A general defence must be proved by the accused on the balance of probabilities. The CCTV shows the victim seated and not moving towards the accused before the blow, which agrees with the victim and the café eyewitness. The defence witness stood behind the accused and could not see the victim's hands; his evidence does not outweigh the video."},
    {q:"Is the theft proved?",kind:"element",ci:1,finding:"Yes.",reasons:"The accused admitted it at the preliminary hearing; the admission was checked and accepted, covers every element, and is supported by the CCTV and the recovery of the phone from his room."}
  ],
  args:"The accused said the CCTV was not admissible without a certificate. Answer: rejected; it was proved by the officer who copied it (Evidence Act s.66).", credibility:"",
  finalSentence:"Guilty on both charges. Total 4 months 24 days in prison under Penal Code s.1006, less the 2 days already spent in custody (CrPC s.186).", custodyCredit:"2 days (14 to 16 June 2026)",
  compensation:"", confiscation:"The recovered phone is returned to the victim.", measures:"", programmes:"", review:"", otherOrders:"",
  law:"", shariah:"", format:"t12", closingLine:"ހުކުމް ކުރަމެވެ.", voice:"impersonal", notes:"",
  prec:[], matchRun:null, outline:null
};
let CASELAW = [];
const CL_TOPICS = ["Proof and evidence","Confessions","Child witnesses and sexual offences","Charge and fair trial","Detention and pre-trial","Defences","Sentencing","Drugs","Juveniles","Qiṣāṣ and ḥadd","Violence","Theft and property","Terrorism","Interpretation","Precedent"];

const blankEv = () => ({party:"State",kind:"Witness testimony in court (s.37(ހ))",degree:"first",title:"",summary:"",cross:"",ref:""});
const blankIss = () => ({q:"",kind:"element",ci:0,finding:"",reasons:""});
const blankCh = () => ({law:"pc",art:"",offence:"",grade:"",particulars:"",verdict:"",agg:{},mit:{},adj:0,adjWhy:"",depart:"",departWhy:"",sentence:"",alt:""});
const BLANK = {type:"trial",p:{},pchk:{},caseNo:"",regNo:"",reportNo:"",fileNo:"",chargeFormNo:"",pgRef:"",policeRef:"",filedOn:"",acceptedOn:"",judgedOn:"",offenceKind:"",courtFooter:FOOTER,prosecutor:P,prosecutorName:"",accused:A,accusedCounsel:"",accusedAge:"",accusedAddress:"",victim:V,custody:"",interpreter:"",
  charges:[blankCh()],chargeFacts:"",prelimOn:"",route:"trial",plea:"",confession:"",pleaDeal:"",bars:"",pretrial:"",
  defence:"",defenceKind:"",defenceArt:"",hearings:"",rulings:"",closing:"",closedOn:"",
  evidence:[blankEv()],issues:[blankIss()],args:"",credibility:"",finalSentence:"",custodyCredit:"",
  compensation:"",confiscation:"",measures:"",programmes:"",review:"",otherOrders:"",
  law:"",shariah:"",format:"t12",closingLine:"ހުކުމް ކުރަމެވެ.",voice:"impersonal",notes:"",prec:[],matchRun:null,outline:null};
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
  if(!S.form.type) S.form.type="trial"; S.form.p=S.form.p||{};
  SECS = isProc(S.form) ? procSecs(S.form) : TRIAL_SECS;
  if(!SECS.some(s=>s[0]===curSec)) curSec=SECS[0][0];
  const ts=$("typeSel"); if(ts){ ts.textContent=""; PROC_ORDER.forEach(t=>{ const o=document.createElement("option"); o.value=t; o.textContent=TYPE_LABEL(t); ts.appendChild(o); }); ts.value=S.form.type; }
  renderProc(); applySecMode();
  document.querySelectorAll("[data-k]").forEach(el=>{
    const v = S.form[el.dataset.k];
    if(el.type==="checkbox") el.checked = !!v; else el.value = v==null ? "" : v;
  });
  renderCharges(); renderVerdicts(); renderEvidence(); renderIssues(); renderCaseLaw(); renderChecks();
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
const EVKINDS = ["Witness testimony in court (s.37(ހ))","Confession in court (s.39)","Statement or confession outside court (s.74)","Investigating officer's statement (s.109)","Document (ch. 6)","Official document (s.61)","Electronic evidence (s.64–67)","Material evidence (s.86)","Audio or video (s.88)","Forensic evidence (s.89–92)","Expert opinion (s.122)","Child's testimony (s.50)","Hearsay (s.117–119)","Deposition taken before trial (CrPC s.123–128)","Other"].map(k=>[k,k]);
const isWitness = ev => /witness|testimony|officer|expert|child|deposition/i.test(ev.kind||"") || !!(ev.cross||"").trim();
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
    row.appendChild(mkField("Produced by", mkSelect("evp"+i,[["State","The State"],["Defence","The defence"],["Court","The court"]],ev.party,v=>ev.party=v)));
    row.appendChild(mkField("Kind (Evidence Act)", mkSelect("evk"+i,EVKINDS,ev.kind,v=>{ ev.kind=v; crossF.hidden=!isWitness(ev); })));
    row.appendChild(mkField("Degree (s.38–40)", mkSelect("evd"+i,[["first","First-degree: proves the fact directly"],["second","Second-degree: supports it"],["","Not stated"]],ev.degree,v=>ev.degree=v)));
    row.appendChild(mkField("What it is", mkInput("evt"+i,ev.title,v=>ev.title=v)));
    row.appendChild(mkField("Reference (for the footnote and annex)", mkInput("evr"+i,ev.ref,v=>ev.ref=v)));
    row.appendChild(mkField("What it says or shows", mkInput("evs"+i,ev.summary,v=>ev.summary=v,"textarea",60), true));
    const crossF=mkField("Cross-examination / re-examination", mkInput("evc"+i,ev.cross,v=>ev.cross=v,"textarea",44), true);
    crossF.hidden=!isWitness(ev); row.appendChild(crossF);
    list.appendChild(row);
  });
}
const chName = (c,i) => "Charge "+(i+1)+(c.offence?": "+c.offence.slice(0,60):"");
function renderIssues(){
  const list=$("issList"); list.textContent="";
  const chOpts=S.form.charges.map((c,i)=>[String(i),chName(c,i)]).concat([["-1","All charges / general"]]);
  S.form.issues.forEach((it,i)=>{
    const row=document.createElement("div"); row.className="row iss";
    const top=document.createElement("div"); top.className="top full";
    const lb=document.createElement("span"); lb.className="lbl"; lb.textContent="Question "+(i+1); top.appendChild(lb);
    top.appendChild(moveBtns(S.form.issues, i, renderIssues, "question"));
    const rm=document.createElement("button"); rm.className="btn ghost small"; rm.textContent="Remove"; rm.setAttribute("aria-label","Remove question "+(i+1));
    rm.onclick=()=>{ S.form.issues.splice(i,1); if(!S.form.issues.length) S.form.issues.push(blankIss()); save(); renderIssues(); renderChecks(); };
    top.appendChild(rm); row.appendChild(top);
    row.appendChild(mkField("The question to decide", mkInput("isq"+i,it.q,v=>it.q=v)));
    row.appendChild(mkField("Type", mkSelect("isk"+i,[["element","An element of the offence"],["evidence","Admissibility or weight of evidence"],["defence","A defence"],["fact","Another question of fact"],["law","A question of law"]],it.kind,v=>it.kind=v)));
    row.appendChild(mkField("Charge", mkSelect("isc"+i,chOpts,String(it.ci==null?0:it.ci),v=>it.ci=Number(v))));
    row.appendChild(mkField("Your finding", mkInput("isf"+i,it.finding,v=>it.finding=v,"textarea",50), true));
    row.appendChild(mkField("Your reasons: which evidence you accept or reject, and why", mkInput("isr"+i,it.reasons,v=>it.reasons=v,"textarea",90), true));
    list.appendChild(row);
  });
}
const LAWOPTS=[["pc","Penal Code 9/2014"],["soa","Sexual Offences Act 17/2014"],["wa","Weapons Act 17/2010"],["aca","Anti-Corruption Act 2/2000"],["da","Drug Act 17/2011"],["ta","Anti-Terrorism Act 32/2015"],["other","Another law"]];
const GRADES=[["F1","Felony, class 1"],["F2","Felony, class 2"],["F3","Felony, class 3"],["F4","Felony, class 4"],["F5","Felony, class 5"],["M1","Misdemeanour, class 1"],["M2","Misdemeanour, class 2"],["M3","Misdemeanour, class 3"],["","Penalty set by the Act"]];
function renderCharges(){
  const list=$("chList"); list.textContent="";
  S.form.charges.forEach((c,i)=>{
    const row=document.createElement("div"); row.className="row iss";
    const top=document.createElement("div"); top.className="top full";
    const lb=document.createElement("span"); lb.className="lbl"; lb.textContent="Charge "+(i+1); top.appendChild(lb);
    top.appendChild(moveBtns(S.form.charges, i, ()=>{ renderCharges(); renderVerdicts(); renderIssues(); }, "charge"));
    const rm=document.createElement("button"); rm.className="btn ghost small"; rm.textContent="Remove"; rm.setAttribute("aria-label","Remove charge "+(i+1));
    rm.onclick=()=>{ S.form.charges.splice(i,1); if(!S.form.charges.length) S.form.charges.push(blankCh()); S.form.issues.forEach(x=>{ if(x.ci===i) x.ci=0; else if(x.ci>i) x.ci--; }); save(); renderCharges(); renderVerdicts(); renderIssues(); renderChecks(); };
    top.appendChild(rm); row.appendChild(top);
    row.appendChild(mkField("Offence", mkInput("cho"+i,c.offence,v=>{ c.offence=v; renderVerdicts(); })));
    row.appendChild(mkField("Law", mkSelect("chl"+i,LAWOPTS,c.law,v=>{ c.law=v; renderVerdicts(); })));
    row.appendChild(mkField("Article, as in the charge", mkInput("cha"+i,c.art,v=>{ c.art=v; renderVerdicts(); })));
    row.appendChild(mkField("Grade (Penal Code s.90–91)", mkSelect("chg"+i,GRADES,c.grade,v=>{ c.grade=v; renderVerdicts(); })));
    row.appendChild(mkField("Particulars: when, where, what, to whom", mkInput("chp"+i,c.particulars,v=>c.particulars=v,"textarea",60), true));
    list.appendChild(row);
  });
}
$("addCh").onclick=()=>{ S.form.charges.push(blankCh()); save(); renderCharges(); renderVerdicts(); renderIssues(); renderChecks(); };

/* ---------- sentencing: the Penal Code s.1002 table, the s.1100-1110 adjustments, s.1006 for several charges ---------- */
const YMD=(y,m,d)=>(y||0)*365+(m||0)*30+(d||0);
/* rows: max, +5, +4, +3, +2, +1, baseline, -1, -2, -3 */
const GRID={
  F1:[YMD(25),YMD(22,6),YMD(20),YMD(17,6),YMD(15),YMD(12,6),YMD(10),YMD(7,6),YMD(5),YMD(2,6)],
  F2:[YMD(15),YMD(13,6),YMD(12),YMD(10,6),YMD(9),YMD(7,6),YMD(6),YMD(4,6),YMD(3),YMD(1,6)],
  F3:[YMD(8),YMD(7,2,12),YMD(6,4,24),YMD(5,7,6),YMD(4,9,18),YMD(4),YMD(3,2,12),YMD(2,4,24),YMD(1,7,6),YMD(0,9,18)],
  F4:[YMD(4),YMD(3,7,6),YMD(3,2,12),YMD(2,9,18),YMD(2,4,24),YMD(2),YMD(1,7,6),YMD(1,0,12),YMD(0,9,18),YMD(0,4,24)],
  F5:[YMD(2),YMD(1,9,18),YMD(1,7,6),YMD(1,4,24),YMD(1,2,12),YMD(1),YMD(0,9,18),YMD(0,7,6),YMD(0,4,24),YMD(0,2,12)],
  M1:[YMD(1),YMD(0,10,24),YMD(0,9,18),YMD(0,8,12),YMD(0,7,6),YMD(0,6),YMD(0,4,24),YMD(0,3,18),YMD(0,2,12),YMD(0,1,6)],
  M2:[YMD(0,6),YMD(0,5,12),YMD(0,4,24),YMD(0,4,6),YMD(0,3,18),YMD(0,3),YMD(0,2,12),YMD(0,1,24),YMD(0,1,6),YMD(0,0,18)],
  M3:[YMD(0,3),YMD(0,2,21),YMD(0,2,12),YMD(0,2,3),YMD(0,1,24),YMD(0,1,15),YMD(0,1,6),YMD(0,0,27),YMD(0,0,18),YMD(0,0,9)]};
const FINE={F1:"2,000,000",F2:"1,000,000",F3:"400,000",F4:"200,000",F5:"100,000",M1:"50,000",M2:"24,000",M3:"12,000"};
const GRADE_DV={F1:"ޖިނާޔަތުގެ 1 ވަނަ ދަރަޖައިގެ ކުށް",F2:"ޖިނާޔަތުގެ 2 ވަނަ ދަރަޖައިގެ ކުށް",F3:"ޖިނާޔަތުގެ 3 ވަނަ ދަރަޖައިގެ ކުށް",F4:"ޖިނާޔަތުގެ 4 ވަނަ ދަރަޖައިގެ ކުށް",F5:"ޖިނާޔަތުގެ 5 ވަނަ ދަރަޖައިގެ ކުށް",M1:"ޖުނަހްގެ 1 ވަނަ ދަރަޖައިގެ ކުށް",M2:"ޖުނަހްގެ 2 ވަނަ ދަރަޖައިގެ ކުށް",M3:"ޖުނަހްގެ 3 ވަނަ ދަރަޖައިގެ ކުށް"};
function fmtDays(n){ if(n==null) return ""; const y=Math.floor(n/365), r=n%365, m=Math.floor(r/30), d=r%30; const p=[]; if(y) p.push(y+(y===1?" year":" years")); if(m) p.push(m+(m===1?" month":" months")); if(d||!p.length) p.push(d+(d===1?" day":" days")); return p.join(" "); }
function fmtDaysDv(n){ if(n==null) return ""; const y=Math.floor(n/365), r=n%365, m=Math.floor(r/30), d=r%30; const p=[]; if(y) p.push(y+" އަހަރު"); if(m) p.push(m+" މަސް"); if(d||!p.length) p.push(d+" ދުވަސް"); return p.join("، "); }
/* each factor: id, label, article, options [value,label] (aggravating positive, mitigating negative) */
const AGG=[
  ["a1101","Higher culpability than the offence requires","1101",[[0,"No"],[1,"+1 (one level higher)"],[2,"+2 (two levels higher)"]]],
  ["a1102","Serious harm: public service, vulnerable victim, heritage, harm well beyond the offence","1102",[[0,"No"],[1,"+1 (one point)"],[2,"+2 (two points)"],[3,"+3 (exceptional)"]]],
  ["a1103","Cruelty or disregard for human dignity","1103",[[0,"No"],[1,"+1"]]],
  ["a1104","Prior record","1104(ހ)",[[0,"None that counts"],[1,"+1: felony in 6 years, or misdemeanour in 2 years"],[2,"+2: 2+ felonies in 6 years, or violent felony in 10"],[3,"+3: 3 violent felonies in 5 years"]]],
  ["a1104b","Same kind of offence a second time within 2 years","1104(ށ)",[[0,"No"],[1,"+1"]]],
  ["a1105","Refused to compensate the victim","1105",[[0,"No"],[1,"+1 (court's discretion)"]]]];
const MIT=[
  ["m1104d","Out of character, unplanned, previously law-abiding","1104(ރ)",[[0,"No"],[1,"−1"],[2,"−2"]]],
  ["m1106a","Public remorse and confession before being charged","1106(ހ)",[[0,"No"],[2,"−2"]]],
  ["m1106b","Confession after the charge, before the trial began","1106(ށ)",[[0,"No"],[1,"−1"]]],
  ["m1107","Cooperation with law enforcement, on the State's request only","1107",[[0,"No"],[1,"−1"],[2,"−2"],[3,"−3"]]],
  ["m1108","A justification defence almost made out","1108",[[0,"No"],[1,"−1"],[2,"−2"]]],
  ["m1109","An excuse defence almost made out","1109",[[0,"No"],[1,"−1"],[2,"−2"]]],
  ["m1110","Extreme mental or emotional disturbance","1110",[[0,"No"],[1,"−1"],[2,"−2"]]]];
function guide(c){
  if(c.law!=="pc" || !GRID[c.grade]) return null;
  let up=0, down=0; const used=[];
  AGG.forEach(([id,l,a])=>{ const v=Number((c.agg||{})[id]||0); if(v){ up+=v; used.push("s."+a+" +"+v); } });
  MIT.forEach(([id,l,a])=>{ const v=Number((c.mit||{})[id]||0); if(v){ down+=v; used.push("s."+a+" −"+v); } });
  const adj=Number(c.adj||0); if(adj) used.push("factor in the offence article "+(adj>0?"+":"−")+Math.abs(adj));
  let steps=up-down+adj, note="";
  if(steps>5){ note="More than +5 steps: the guideline is the maximum for the grade (s.1200(ހ) caps it there)."; }
  if(steps<-3){ note="Below −3 steps: the guideline stays at −3; the court cannot impose no sentence (s.1200(ށ))."; steps=-3; }
  const row=steps>5?0:6-steps, days=GRID[c.grade][row];
  return {steps,days,base:GRID[c.grade][6],max:GRID[c.grade][0],used,note,cell:steps>5?"maximum":(steps===0?"baseline":(steps>0?"+"+steps:"−"+(-steps)))};
}
const minQuarter = c => (c.grade==="F1"||c.grade==="F2") || (c.law==="pc" && /^11[0-4]\b/.test(String(c.art||"").trim()) && /^F/.test(c.grade));
function aggregate(f){
  const g=f.charges.map((c,i)=>({c,i,g:c.verdict==="proved"?guide(c):null})).filter(x=>x.g);
  if(g.length<2) return null;
  g.sort((a,b)=>b.g.days-a.g.days);
  let total=0; const rows=g.map((x,k)=>{ const part=Math.round(x.g.days/Math.pow(2,k)); total+=part; return {i:x.i,days:x.g.days,share:k===0?"full":"1/"+Math.pow(2,k),part}; });
  return {rows,total};
}
function factorSelect(c,list,key,i){
  const g=document.createElement("div"); g.className="grid";
  list.forEach(([id,label,art,opts])=>{
    const sel=mkSelect("f"+key+id+i,opts.map(o=>[String(o[0]),o[1]]),String((c[key]||{})[id]||0),v=>{ c[key]=c[key]||{}; if(Number(v)) c[key][id]=Number(v); else delete c[key][id]; renderVerdicts(); });
    g.appendChild(mkField(label+" (s."+art+")", sel));
  });
  return g;
}
function renderVerdicts(){
  const list=$("vdList"); if(!list) return; list.textContent="";
  S.form.charges.forEach((c,i)=>{
    const row=document.createElement("div"); row.className="row";
    const top=document.createElement("div"); top.className="top"; const lb=document.createElement("span"); lb.className="lbl"; lb.textContent=chName(c,i); top.appendChild(lb); row.appendChild(top);
    row.appendChild(mkField("Verdict on this charge", mkSelect("vdv"+i,[["","Not decided yet"],["proved","Proved: guilty (s.156)"],["notproved","Not proved: acquitted (s.155)"],["noresp","Not criminally responsible: defence proved (s.155(ށ)(3))"]],c.verdict,v=>{ c.verdict=v; renderVerdicts(); })));
    if(c.verdict==="proved"){
      const g=guide(c);
      if(c.law==="pc" && GRID[c.grade]){
        const d1=document.createElement("details"); d1.open=!!(Object.keys(c.agg||{}).length||Object.keys(c.mit||{}).length);
        d1.appendChild(el("summary",null,"Factors that raise or lower the baseline (s.1100–1110)"));
        d1.appendChild(el("div","sub2","Raise"));
        d1.appendChild(factorSelect(c,AGG,"agg",i)); d1.appendChild(el("div","sub2","Lower")); d1.appendChild(factorSelect(c,MIT,"mit",i));
        const g2=document.createElement("div"); g2.className="grid";
        g2.appendChild(mkField("Factor stated in the offence article itself (steps, + or −)", mkSelect("vda"+i,[["0","None"],["1","+1"],["2","+2"],["-1","−1"],["-2","−2"]],String(c.adj||0),v=>{ c.adj=Number(v); renderVerdicts(); })));
        g2.appendChild(mkField("Which factor, and why", mkInput("vdw"+i,c.adjWhy,v=>c.adjWhy=v)));
        d1.appendChild(g2); row.appendChild(d1);
        const res=el("div","pcard ok");
        res.appendChild(el("div","cite","Guideline: "+fmtDays(g.days)+" ("+g.cell+")"));
        res.appendChild(el("div","meta",(GRADE_DV[c.grade]?c.grade+" · ":"")+"baseline "+fmtDays(g.base)+", maximum "+fmtDays(g.max)+" in prison or a fine of up to MVR "+FINE[c.grade]+" or twice the loss or gain (s.92–93)."));
        res.appendChild(el("div","meta",g.used.length?"Steps: "+g.used.map(x=>"\u200E"+x+"\u200E").join(", ")+" = \u200E"+(g.steps>0?"+":"")+g.steps:"No factor ticked: the baseline applies."));
        if(g.note) res.appendChild(el("div","warnline",g.note));
        if(minQuarter(c)) res.appendChild(el("div","meta","At least a quarter of this sentence must be served in prison (s.1201(ށ))."));
        row.appendChild(res);
        const g3=document.createElement("div"); g3.className="grid";
        g3.appendChild(mkField("Your sentence on this charge", mkInput("vds"+i,c.sentence,v=>c.sentence=v)));
        g3.appendChild(mkField("Compared with the guideline (s.1003)", mkSelect("vdx"+i,[["","Within one step of it"],["up2","Two steps or more above it"],["down2","Two steps or more below it"]],c.depart,v=>{ c.depart=v; renderVerdicts(); })));
        if(c.depart) g3.appendChild(mkField("Reasons for departing (s.1003(ށ))", mkInput("vdr"+i,c.departWhy,v=>c.departWhy=v,"textarea",50),true));
        g3.appendChild(mkField("Alternative to prison (s.1004–1005), if any", mkInput("vdt"+i,c.alt,v=>c.alt=v),true));
        row.appendChild(g3);
      } else {
        const g3=document.createElement("div"); g3.className="grid";
        g3.appendChild(mkField(c.law==="pc"?"Grade not set: the sentence you impose":"Sentence you impose, within the range the Act sets", mkInput("vds"+i,c.sentence,v=>c.sentence=v)));
        g3.appendChild(mkField("The penalty the Act provides (article and range)", mkInput("vdt"+i,c.alt,v=>c.alt=v)));
        row.appendChild(g3);
      }
    }
    list.appendChild(row);
  });
  const box=$("aggBox"), a=aggregate(S.form); box.textContent="";
  if(!a){ box.appendChild(document.createTextNode(S.form.charges.filter(c=>c.verdict==="proved").length>1?"Set the grade of each Penal Code charge proved to see the total.":"Only one charge proved: no total under s.1006.")); }
  else {
    box.appendChild(el("div","cite","Total under s.1006: "+fmtDays(a.total)));
    a.rows.forEach(r=>box.appendChild(el("div","meta","Charge "+(r.i+1)+": "+fmtDays(r.days)+" × "+r.share+" = "+fmtDays(r.part))));
    box.appendChild(el("div","meta","Each charge is served one after the other (s.1006(ނ)). Equal charges: the court ranks them (s.1006(ރ))."));
  }
}
function sentencingText(f){
  const lines=[];
  f.charges.forEach((c,i)=>{
    const head="  Charge "+(i+1)+" ("+(c.offence||"-")+"; "+(LAWOPTS.find(x=>x[0]===c.law)||["","another law"])[1]+" art. "+(c.art||"[ ]")+(c.grade?"; grade "+c.grade+" = "+GRADE_DV[c.grade]:"")+"): ";
    if(c.verdict!=="proved"){ lines.push(head+({notproved:"NOT PROVED: acquitted (CrPC s.155)",noresp:"NOT CRIMINALLY RESPONSIBLE: defence proved (CrPC s.155(ށ)(3))","":"verdict not given"})[c.verdict||""]); return; }
    const g=guide(c);
    let t=head+"PROVED: guilty (CrPC s.156).";
    if(g) t+="\n     Guideline worked out by the desk (Penal Code s.1001-1002): baseline for "+c.grade+" = "+fmtDays(g.base)+" ("+fmtDaysDv(g.base)+"); adjustments: "+(g.used.length?g.used.join(", "):"none")+(c.adjWhy?" ("+c.adjWhy+")":"")+"; total "+(g.steps>0?"+":"")+g.steps+" steps; guideline cell: "+g.cell+" = "+fmtDays(g.days)+" ("+fmtDaysDv(g.days)+"); maximum for the grade "+fmtDays(g.max)+"; maximum fine MVR "+FINE[c.grade]+" (s.92-93)."+(g.note?" "+g.note:"")+(minQuarter(c)?" At least one quarter must be imprisonment (s.1201(ށ)).":"");
    t+="\n     Sentence the magistrate imposes on this charge: "+(c.sentence||"[not given]")+(c.depart?" | departs from the guideline by two steps or more ("+(c.depart==="up2"?"above":"below")+"); reasons (s.1003(ށ)): "+(c.departWhy||"[not given]"):"")+(c.alt?" | "+(g?"alternative under s.1004-1005: ":"penalty the Act provides: ")+c.alt:"");
    lines.push(t);
  });
  const a=aggregate(f);
  if(a) lines.push("  Several charges (Penal Code s.1006): "+a.rows.map(r=>"charge "+(r.i+1)+" "+fmtDays(r.days)+" × "+r.share+" = "+fmtDays(r.part)).join("; ")+"; total "+fmtDays(a.total)+" ("+fmtDaysDv(a.total)+"); served consecutively (s.1006(ނ)).");
  return lines.join("\n")||"  (no charges)";
}
$("addEv").onclick=()=>{ S.form.evidence.push(blankEv()); save(); renderEvidence(); };
$("addIss").onclick=()=>{ S.form.issues.push(blankIss()); save(); renderIssues(); renderChecks(); };


/* ---------- checks against the Acts ---------- */
const anyProved = f => f.charges.some(c=>c.verdict==="proved");
function missing(){
  const f=S.form, m=[];
  if(isProc(f)) return procMissing(f);
  if(!f.offenceKind.trim()) m.push("the kind of case (box 01)");
  if(!f.charges.some(c=>c.offence.trim()&&c.art.trim())) m.push("at least one charge with its article (box 02)");
  if(!f.chargeFacts.trim()) m.push("the State's case in brief (box 02)");
  if(!f.plea.trim()) m.push("the accused's answer to each charge (box 03)");
  if(f.route!=="expedited" && !f.defence.trim()) m.push("the defence (box 04)");
  if(!f.issues.some(x=>x.q.trim() && x.finding.trim())) m.push("at least one question with your finding (box 07)");
  if(f.charges.some(c=>c.offence.trim() && !c.verdict)) m.push("a verdict on every charge (box 08)");
  if(!f.finalSentence.trim()) m.push("the sentence or the acquittal in words (box 08)");
  return m;
}
/* Law 27/2026 (in force 21 Dec 2026) replaced the Courts Act's Schedule 5. */
function filedBeforeJA26(f){ const d=Date.parse(String(f.filedOn||"").replace(/\s*\(.*$/,"")); return !isNaN(d) && d<Date.UTC(2026,11,21); }
function warnings(){
  const f=S.form, w=[];
  if(isProc(f)) return procWarnings(f).concat(precWarnings(f));
  f.charges.forEach((c,i)=>{
    const n="Charge "+(i+1);
    const art=String(c.art||"").trim(), artN=Number((art.match(/^\d+/)||[])[0]);
    if(c.law==="da" && artN===112) w.push(n+": drug trafficking that carries the death penalty (Drugs Act s.112(ބ), (ޅ)) cannot be heard by a magistrate court (Courts Act, Schedule 5 item 2(ށ)). Check whether the charge seeks it.");
    if(c.law==="ta") w.push(n+": magistrate courts cannot hear terrorism cases (Courts Act, Schedule 5 item 2(ބ)).");
    if(c.law==="pc" && artN===110) w.push(n+": magistrate courts cannot hear intentional murder (Courts Act, Schedule 5 item 2(ހ)). Check the charge.");
    if((c.law==="pc" && artN===130) || (c.law==="soa" && artN===14)) w.push(n+": magistrate courts cannot hear rape by force (Courts Act, Schedule 5 item 2(ޅ)). Check the charge.");
    if(c.law==="pc" && artN>=211 && artN<=216 && c.grade==="F3") w.push(n+": theft, fraud and similar offences of MVR 1,000,000 or more cannot be heard by a magistrate court (Courts Act, Schedule 5 item 2(ނ)). This grade covers values over MVR 500,000 (Penal Code s.210(ށ)): check the value.");
    if(filedBeforeJA26(f) && (c.law==="da" || (c.law==="pc" && artN>=211 && artN<=216 && /^F[34]$/.test(c.grade)))) w.push(n+": this case was filed before 21 December 2026. The old Schedule 5 kept all Drug Act cases, and theft or fraud of MVR 100,000 or more, from magistrate courts; Law 27/2026 has no transitional rule for pending cases.");
    if(c.law==="pc" && c.offence.trim() && !c.grade) w.push(n+": the grade is not set, so the guideline sentence cannot be worked out.");
    if(c.verdict==="proved" && c.depart && !String(c.departWhy||"").trim()) w.push(n+": the sentence departs from the guideline by two steps or more but no reasons are given (s.1003(ށ)).");
    if(c.verdict==="proved" && !String(c.sentence||"").trim()) w.push(n+": proved, but no sentence is given for it in box 08.");
    if((c.mit||{}).m1106a && (c.mit||{}).m1106b) w.push(n+": s.1106(ހ) and s.1106(ށ) are both ticked; normally only one applies.");
    if((c.mit||{}).m1107 && !/state|prosecut|ދައުލަތ/i.test(f.notes+" "+f.pleaDeal)) w.push(n+": the s.1107 reduction can be given only on the State's request. Say in the notes or the plea agreement that the State asked for it.");
  });
  if(!anyProved(f) && /prison|ޖަލަށ|ގޭ ބަންދ|fine|ޖޫރިމަނާ/i.test(f.finalSentence)) w.push("No charge is marked proved, but box 08 gives a sentence.");
  if(anyProved(f) && /acquit|ބަރީއަ/i.test(f.finalSentence) && f.charges.every(c=>c.verdict!=="notproved")) w.push("Box 08 says acquitted, but a charge is marked proved.");
  if(f.route==="expedited" && !f.confession.trim()) w.push("Expedited trial is chosen, but box 03 does not record how the confession was checked (s.108(ހ)).");
  if(f.defenceKind && f.defenceKind!=="alibi" && !f.issues.some(x=>x.kind==="defence"&&x.finding.trim())) w.push("A defence is relied on (box 04) but no question in box 07 decides it.");
  if(/under 18|1[0-7] (at|years)|ކުޑަކުއްޖ/i.test(f.accusedAge)) w.push("The accused was a minor: apply the juvenile rules (CrPC s.205; Penal Code s.1104(ބ)) and check that this court may hear the case.");
  f.issues.forEach((x,i)=>{ if(x.q.trim() && (!x.finding.trim() || !x.reasons.trim())) w.push("Question "+(i+1)+" needs both a finding and reasons (CrPC s.155(ށ), s.156(ށ))."); });
  if(f.compensation.trim() && !/\d/.test(f.compensation)) w.push("Compensation is ordered without an amount (CrPC s.156(ށ)(9)).");
  return w.concat(precWarnings(f));
}
let SECS=[["01","Parties"],["02","Charges"],["03","Plea"],["04","Defence"],["05","Trial"],["06","Evidence"],["07","Questions"],["08","Verdict"],["09","Orders"],["10","Style"]];
function secOf(m){ const x=/box (\d\d|p\d)/.exec(m); return x?x[1]:""; }
/* ================= procedures other than the trial: remand, bail, detention review, court orders, habeas corpus, seized property =================
   Each type has its own boxes (fields), a hearing checklist taken from the Act and the Regulation, its own law references and its own document plan. */
const TRIAL_SECS = SECS.slice();
const pv = k => String((S.form.p||{})[k]||"").trim();
const hoursBetween=(a,b)=>{ const x=Date.parse(a), y=Date.parse(b); return (isFinite(x)&&isFinite(y)) ? (y-x)/3600000 : null; };
const daysBetween=(a,b)=>{ const h=hoursBetween(a,b); return h==null?null:h/24; };
const DV_MONTHS=["ޖަނަވަރީ","ފެބުރުއަރީ","މާރިޗު","އޭޕްރީލް","މެއި","ޖޫން","ޖުލައި","އޮގަސްޓު","ސެޕްޓެންބަރު","އޮކްޓޫބަރު","ނޮވެންބަރު","ޑިސެންބަރު"];
const dvDate = d => d.getDate()+" "+DV_MONTHS[d.getMonth()]+" "+d.getFullYear();
const hhmm = d => String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
function remandEnd(p){ const t=Date.parse(p.from||""), n=numOf(p.days); if(!isFinite(t)||!n) return ""; const e=new Date(t+n*86400000-60000); return dvDate(e)+"، "+hhmm(e); }
function remandStart(p){ const t=Date.parse(p.from||""); if(!isFinite(t)) return ""; const d=new Date(t); return dvDate(d)+"، "+hhmm(d); }
function ageOf(dob,at){ const a=Date.parse(dob||""), b=Date.parse(at||"")||Date.now(); if(!isFinite(a)) return ""; const x=new Date(a), y=new Date(b); let g=y.getFullYear()-x.getFullYear(); if(y.getMonth()<x.getMonth()||(y.getMonth()===x.getMonth()&&y.getDate()<x.getDate())) g--; return g; }
const numOf = v => { const m=/\d+/.exec(String(v||"")); return m?Number(m[0]):null; };

/* contempt penalty limits, Courts Act s.85(ހ) as amended by Law 27/2026: an act in a hearing or the court building, fine
   up to MVR 25,000 and/or jail 7-14 days; an act outside a hearing, fine up to MVR 100,000 and/or jail up to 3 months */
const CTP=p=>{ const bad=[], out=p.where==="outside", pen=p.penalty||"";
  const amt=(()=>{ const m=/\d[\d,]*/.exec(String(p.amount||"")); return m?Number(m[0].replace(/,/g,"")):null; })();
  const per=(()=>{ const t=String(p.period||""), m=/\d+/.exec(t); if(!m) return null; const n=Number(m[0]); return /month|މަސ/i.test(t)?n*30:n; })();
  if(/fine|both/.test(pen)&&amt!=null&&amt>(out?100000:25000)) bad.push(out?"A contempt fine for an act outside a hearing may not exceed MVR 100,000 (Judicature Act s.85(ހ)(2)(i)).":"A contempt fine for an act in a hearing or the court building may not exceed MVR 25,000 (Judicature Act s.85(ހ)(1)(i)).");
  if(/prison|both/.test(pen)&&per!=null){ if(out&&per>90) bad.push("Jail for contempt outside a hearing may not exceed 3 months (Judicature Act s.85(ހ)(2)(ii)).");
    if(!out&&(per<7||per>14)) bad.push("Jail for contempt in a hearing or the court building must be between 7 and 14 days (Judicature Act s.85(ހ)(1)(ii))."); }
  if(/prison|both/.test(pen)&&!p.jailAct) bad.push("Jail for contempt only for an act listed in Judicature Act s.86(ށ): choose it.");
  if(/prison|both/.test(pen)&&p.jailHearing==="no") bad.push("Jail for contempt must be decided at a separate hearing after he could answer (Judicature Act s.86(ޅ)).");
  if(pen&&!p.where) bad.push("Say where it happened: the limits differ (Judicature Act s.85(ހ)).");
  return {bad}; };
const pT=(k,label,o)=>Object.assign({k,label,t:"text"},o||{});
const pA=(k,label,o)=>Object.assign({k,label,t:"area",full:true},o||{});
const pS=(k,label,opts,o)=>Object.assign({k,label,t:"select",opts},o||{});
const pDT=(k,label,o)=>Object.assign({k,label,t:"dt"},o||{});
const pD=(k,label,o)=>Object.assign({k,label,t:"date"},o||{});
const pCB=(k,label,o)=>Object.assign({k,label,t:"check",full:true},o||{});
const NONBAIL=[["","None of these"],["63ހ","Intentional murder (s.63(ހ))"],["63ށ","Assault with a lethal weapon causing dangerous harm (s.63(ށ))"],["63ނ","Terrorism (s.63(ނ))"],["63ރ","Offence against the State's independence (s.63(ރ))"],["63ބ","Drug trafficking (s.63(ބ))"],["63ޅ","Sexual abuse of a child (s.63(ޅ))"],["63ކ","Another law bars bail (s.63(ކ))"]];
const CONDS66=["Commit no offence and break no law (s.66(ށ)(1))","Attend when the investigators summon him (s.66(ށ)(2))","Attend court when required (s.66(ށ)(3))","Stay in work or seek work (s.66(ށ)(4))","Attend or continue an education programme (s.66(ށ)(5))","Travel, places and contacts as the court sets (s.66(ށ)(6))","No contact with the victim or witnesses (s.66(ށ)(7))","Report to a set office (s.66(ށ)(8))","Stay at home at set times (s.66(ށ)(9))","Take medical or psychological treatment (s.66(ށ)(10))","Return to custody at set times (s.66(ށ)(11))"];
const COMMON_FIRST = [pT("_caseNo","Number of this matter",{top:"caseNo",hint:"Leave blank for a placeholder"}), pD("heardOn","Date of the hearing or decision"), pT("judge","Magistrate's name",{hint:"Leave blank for a placeholder"})];
const APPEAL_ORDER = "APPEAL: an order of the court may be appealed to the High Court (CrPC s.198(ހ)(2)) within 10 (ދިހައެއް) days of the order; the State within 10 (ދިހައެއް) working days (s.198-3(ޅ),(ކ)); the Regulation's appeal chapter is ch. 19 (art. 168). State it as: މި އަމުރާމެދު ހިތްހަމަނުޖެހޭ ފަރާތަކަށް، ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނުގެ 198-3 ވަނަ މާއްދާގެ (ޅ) ގައިވާ ގޮތުގެމަތިން، މި އަމުރު ނެރުނު ތާރީހުން ފެށިގެން 10 (ދިހައެއް) ދުވަހުގެ ތެރޭގައި ދިވެހިރާއްޖޭގެ ހައިކޯޓަށް އިސްތިއުނާފުކުރުމުގެ ފުރުސަތު ހުޅުވިފައިވެއެވެ.";
const ORDER_SUBS = {
  search:{en:"Search of a place or thing",dv:"ތަނެއް ނުވަތަ އެއްޗެއް ބަލައި ފާސްކުރުމުގެ އަމުރު",crpc:[27,30,31,32,33,35],reg:[36,37,48,49],
    fields:[pT("place","Place or thing to be searched (s.32(ހ)(2))",{full:true}),pT("owner","Owner or occupier (s.32(ހ)(4))"),pT("ownerOfItems","Owner of the items sought, if known (s.32(ހ)(5))"),pA("items","Items sought (s.32(ހ)(7))"),pS("isHome","Is it the suspect's home or under his control? (s.32(ހ)(14))",[["","Not stated"],["yes","Yes"],["no","No"]]),pT("via","Entry through another place, if needed (s.32(ހ)(3))"),pS("multi","Entry more than once? (s.32(ހ)(9))",[["no","No"],["yes","Yes"]]),pT("hours","Hours of entry (s.32(ހ)(11), (ނ), (ކ))",{hint:"Normally between 06:00 and 21:00"}),pA("hoursWhy","If outside 06:00-21:00: why the purpose would otherwise be lost (s.32(ނ))"),pS("ground","Ground made out (s.32(ށ))",[["","Not decided"],["1","(1) Reasonable grounds that an offence is being or was committed there"],["2","(2) Reasonable grounds that the evidence sought is there"]]),pCB("onlyWay","Satisfied that the purpose cannot be achieved without entering (s.32(ށ)(3))")],
    contents:"s.32(ހ): purpose; place(s); entry through another place if needed; owner of the place; owner of the items if known; the offence and the law; the items sought; reasonable force allowed; more than one entry if allowed; the duration; the hours of entry; the judge's name and signature and the court seal; the suspect's details; whether it is the suspect's home or under his control."},
  arrest:{en:"Arrest",dv:"ހައްޔަރުކުރުމުގެ އަމުރު",crpc:[40,41],reg:[38,32,48,49],
    fields:[pT("address","Address of the person to be arrested (s.41(ހ)(2))"),pA("linkEv","Evidence that he committed the offence (s.41(ހ)(3); Reg. 38(ނ)(1))"),pS("privileged","Does the law give him special immunities or procedures? (Reg. 38(ނ)(2))",[["no","No"],["yes","Yes"]])],
    contents:"s.41(ށ): purpose; name and address of the person; the offence and the law; reasonable force allowed; the duration; the judge's name and signature and the court seal. Reg. 32(ބ): in a court with more than one judge, the judge who issues an arrest order may not decide the remand of the person arrested under it."},
  stop:{en:"Stop and search of people",dv:"މީހުން ހުއްޓުވައި ބަލައި ފާސްކުރުމުގެ އަމުރު",crpc:[38],reg:[39,48,49],fields:[pT("area","Area or occasion"),pA("linkEv","Grounds for the stop and search")],contents:"s.38 and Reg. 39: who may be stopped, where, why, and for how long."},
  body:{en:"Intimate examination, photographs or body samples",dv:"ހަށިގަނޑު ބަލައި ފާސްކުރުމާއި، ފޮޓޯ ނެގުމާއި، ސާމްޕަލް ނެގުމުގެ އަމުރު",crpc:[53,54,56,57],reg:[40,48,49],
    fields:[pT("sample","Examination, photographs or sample sought (s.56(ބ))",{full:true}),pS("consent","Written consent of the person (s.56(ށ))",[["no","Not given"],["yes","Given (no order needed)"]]),pS("serious","Serious or sexual offence? (s.56(ހ))",[["","Not stated"],["yes","Yes"],["no","No"]]),pA("linkEv","Why the sample will show whether he committed or took part in it (s.56(ހ))")],
    contents:"s.56: a sample from inside the body only for a serious or sexual offence, on reasonable belief of an officer of inspector rank or above, and only with written consent or a court order; the sample goes to an approved laboratory."},
  account:{en:"Bank account: monitoring, freezing or release",dv:"ބޭންކް އެކައުންޓާ ގުޅޭ އަމުރު",crpc:[72,"72-1","72-4",73],reg:[41,42,48,49],
    fields:[pS("acctKind","Order sought",[["monitor","Monitor the account and its transactions (s.72)"],["freeze","Freeze the money and stop transactions (s.73, s.72-4)"],["release","Release money that is not proceeds of crime (Reg. 42)"]]),pT("bank","Bank and account holder"),pA("acctSource","How the account details were obtained (Reg. 41(ނ)(2))"),pA("linkEv","Documents showing the grounds (Reg. 41(ނ)(4))"),pCB("stmt","The holder's investigation statement is attached, if one was taken (Reg. 41(ނ)(5))")],
    contents:"Reg. 41(ނ): the law and procedure the order is sought under; how the account details were obtained; the grounds; the documents showing the grounds; the holder's statement if taken."},
  intercept:{en:"Interception of private communications",dv:"ޒާތީ މުއާމަލާތް އަޑުއެހުމާއި ބެލުމާއި ރެކޯޑުކުރުމުގެ އަމުރު",crpc:[74,"74-6"],reg:[43,48,49],fields:[pT("means","Communications and means (phone, messages, online)",{full:true}),pA("linkEv","Grounds and why other means will not do")],contents:"s.74: the communications covered, the grounds, the duration and the limits on use of what is obtained."},
  data:{en:"Computer data: preservation, production or search",dv:"ކޮމްޕިއުޓަރ ޑޭޓާއާ ގުޅޭ އަމުރު",crpc:["74-1","74-2","74-3","74-4","74-5","74-6"],reg:[47,48,49],fields:[pS("dataKind","Order sought",[["preserve","Preserve stored data / disclose traffic data (s.74-2)"],["produce","Production order (s.74-3)"],["search","Search and seize stored data (s.74-4)"],["realtime","Collect traffic data in real time (s.74-5)"],["subscriber","Subscriber information and retention (s.74-1)"]]),pT("holder","Service provider or person holding the data"),pA("linkEv","Grounds")],contents:"The section of CrPC ch. 8 for the order sought sets what it must contain."},
  passport:{en:"Retention of a passport or travel document",dv:"ޕާސްޕޯޓު ނުވަތަ ދަތުރުކުރާ ލިޔުން ހިފެހެއްޓުމުގެ އަމުރު",crpc:[68],reg:[44,57,48,49],fields:[pT("passport","Passport or travel document details"),pA("linkEv","Grounds")],contents:"Reg. 44: a copy goes to Maldives Immigration and to the person through the law-enforcement agency on the date of the order; the agency must apply to cancel it once its purpose is achieved (44(ރ)); the person may apply to cancel it (44(ބ))."},
  travel:{en:"Travel ban",dv:"ފުރުން މަނާކުރުމުގެ އަމުރު",crpc:[75,68],reg:[56,48,49],
    fields:[pT("address","Address of the person (s.75(ނ)(1))"),pT("passport","Passport details, if any (s.75(ނ)(1))"),pA("linkEv","Evidence linking him to the offence, or intelligence (s.75(ނ)(3), (ބ)(1)-(2))"),pA("fleeWhy","Why he is believed to be about to leave the Maldives (s.75(ނ)(4), (ބ)(3))"),pA("stayWhy","Why he must stay in the Maldives (s.75(ނ)(5), (ބ)(4))"),pDT("receivedAt","When the application was received (decide within 24 hours, s.75(ޅ))"),pDT("decidedAt","When you decided it")],
    contents:"s.75(ރ): name, address and passport details; the offence; why he must stay; the duration; that his passport is held and he may not leave during it; the date and time of the order, the judge's name and signature and the court seal. s.75(ކ): the order goes to the agency, which sends a copy to Immigration at once; s.75(އ): the person is told as soon as possible and given a copy within 24 hours."},
  evidence:{en:"Protection or disclosure of evidence",dv:"ހެކި ރައްކާތެރިކުރުމުގެ ނުވަތަ ހާމަކުރުމުގެ އަމުރު",crpc:[129,130,131,132,133,134,136],reg:[45,46],fields:[pS("evKind","Order sought",[["protect","Not to disclose, disclose in part, or delay disclosure (Reg. 45)"],["disclose","Disclose evidence withheld (Reg. 46)"]]),pA("linkEv","The evidence concerned and the grounds")],contents:"Reg. 45-46: a request for disclosure unanswered for 3 days, with no protection order sought, is treated as unlawful withholding (Reg. 46(ހ))."},
  produce:{en:"Production of a person in custody",dv:"ބަންދުގައި ބަހައްޓައިގެން ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރު",crpc:[178],reg:[52],fields:[pT("custodyPlace","Where he is held"),pT("forHearing","Hearing he must attend")],contents:"Reg. 52 and CrPC s.178."},
  other:{en:"Another order the law requires",dv:"ކޯޓު އަމުރު",crpc:[204],reg:[47,48,49],fields:[pT("lawFor","Law and section that requires a court order",{full:true}),pA("linkEv","Grounds")],contents:"Reg. 47: other orders the law requires; CrPC s.204 on issuing court orders."}
};
const PROC = {
  remand:{en:"Remand: deciding on detention",dv:"ބަންދާމެދު ގޮތެއް ނިންމުން",doc:"ކޯޓު އަމުރު",brief:"A suspect produced within 24 hours of arrest (CrPC s.58-60; Regulation ch. 1)",numbered:[],
    laws:{crpc:[58,59,60,66,"61-1",62,63],reg:[3,7,8,9,10,11,12,13,14,15,16,18,19],con:[48,49]},
    boxes:[
      {n:"Request and suspect",dv:"ހުށަހެޅުމާއި ތުހުމަތުކުރެވޭ ފަރާތް",acts:[["crpc","58"],["reg","3-12"]],why:"The request comes on Schedule 01 with the investigator's declaration (Reg. 7). The 24 hours run from the arrest; for the time of production, the court records the time he entered the court building (Reg. 9(ހ)). These fields fill the top of the order.",
       fields:COMMON_FIRST.concat([pS("applicant","Who asks (Reg. 8)",[["police","Maldives Police Service"],["pg","The Prosecutor General (Reg. 8(ނ), 12(ނ))"],["other","Another law-enforcement agency"]]),pT("officer","Officer who appeared (Reg. 8(ހ)-(ށ))"),pT("requestNo","Request form number (ހަވާލާދޭ ފޯމުގެ ނަންބަރު)"),pT("agencyRef","Agency's reference number (e.g. MF/...)"),pT("lcNo","LC number"),
         pT("suspect","Full name"),pT("idNo","ID card or passport number"),pD("dob","Date of birth"),pS("gender","Sex",[["m","Male"],["f","Female"]]),pT("nationality","Nationality",{hint:"Blank = Maldivian"}),pT("addrPerm","Permanent address"),pT("addrNow","Current address"),pT("counsel","Counsel, or none"),pS("counselAsk","Did he ask for time to get a lawyer? (Reg. 14)",[["no","No"],["yes","Yes"]]),
         pDT("arrestedAt","Date and time of arrest (s.58(ޅ)(3))"),pDT("enteredAt","Time he entered the court building (Reg. 9(ހ))"),pA("lateWhy","If over 24 hours: the reason and the document proving it (s.58(ނ)-(ރ), (ކ))",{need:p=>{ const h=hoursBetween(p.arrestedAt,p.enteredAt); return h!=null&&h>24; }}),pS("underOrder","Arrested under a court order? (s.58(ށ))",[["no","No"],["yes","Yes"]]),pT("arrestOrder","Arrest order number, if any")])},
      {n:"The request",dv:"ހުށަހެޅުން",acts:[["crpc","58"],["reg","12-13"]],why:"What the agency must put before you (s.58(ޅ)). The agency speaks first, then the suspect or his lawyer; the PG may speak (Reg. 12).",
       fields:[pT("offence","Kind of case: offence suspected and the law (s.58(ޅ)(5))",{full:true}),pS("bailBar","Is it an offence where bail is barred? (s.63)",NONBAIL),pA("facts","Why he was arrested: the facts alleged (s.58(ޅ)(4))"),pA("evidence","Evidence of the suspicion, one item per line (s.58(ޅ)(6))",{hint:"These become the numbered list under ހެކީގެ ނިސްބަތް"}),pT("record","Criminal record (s.58(ޅ)(9))",{full:true}),pA("reasonsAsked","Why further detention is sought (s.58(ޅ)(7))"),pT("daysAsked","Days asked for (s.58(ޅ)(8))"),pA("defence","What the suspect or his lawyer said"),pA("pgSaid","What the PG said, if he appeared (Reg. 12(ށ))"),pS("confessed","Did he confess at this hearing? (Reg. 10)",[["no","No"],["yes","Yes: recorded and minuted (Reg. 10(ށ)-(ނ))"]])]},
      {n:"Your decision",dv:"ނިންމުން",acts:[["crpc","59-60, 66"],["reg","13-16"]],why:"Weigh s.59 and the Regulation's factors under art. 13 for each ground you rely on. The order must state the reasons (s.60(އ)). The desk works out when the period ends.",
       fields:[pS("lawful","Was the arrest lawful? (s.60(ހ))",[["","Not decided"],["yes","Lawful: made in accordance with the procedure"],["no","Not lawful"]]),pA("lawfulWhy","Why, if not lawful",{need:p=>p.lawful==="no"}),pS("evLevel","Evidence of the suspicion",[["","Not decided"],["enough","Reasonable evidence to suspect him (s.60(ށ))"],["some","Some evidence only (s.60(ބ): at most 15 days)"],["none","No evidence that he is suspected of it (s.60(ނ))"]]),pCB("g1","Ground: he may hide evidence or influence a witness (s.60(ށ)(1); Reg. 13(ހ))"),pCB("g2","Ground: he may not attend court (s.60(ށ)(2); Reg. 13(ށ))"),pCB("g3","Ground: he may abscond (s.60(ށ)(3); Reg. 13(ށ))"),pCB("g4","Ground: danger to the public, e.g. may reoffend (s.60(ށ)(4); Reg. 13(ނ))"),pA("groundsWhy","Why the ground exists (ހާލަތް އޮތްކަމަށް ދެކޭ ސަބަބު)",{hint:"e.g. record of the same kind of offence, so he may reoffend"}),pA("s59","The s.59 factors: nature, seriousness and circumstances of the offence, violence; weight of the evidence; criminal record; past conduct in attending court"),
         pS("outcome","Order made (s.60(ހ))",[["","Not decided"],["detain","Detain (s.60(ށ))"],["detain15","Detain on some evidence (s.60(ބ), up to 15 days)"],["extend","Extend detention: serious offence (s.60(ޅ))"],["trial","Detain until the end of trial (s.60(ކ))"],["release","Release without conditions (s.60(ނ))"],["bail","Release on bail (s.60(ރ)(1))"],["conditions","Release on conditions (s.60(ރ)(2), s.66)"]]),pT("days","Days ordered",{need:p=>/^detain|extend/.test(p.outcome||"")}),pT("custodyPlace","Where he is to be held",{need:p=>/^detain|extend|trial/.test(p.outcome||""),hint:"e.g. ކަސްޓޯޑިއަލް ޖަލު"}),pDT("from","Detention runs from",{need:p=>/^detain|extend/.test(p.outcome||"")}),{k:"_end",label:"Detention ends (worked out)",t:"calc",calc:p=>remandEnd(p)||"Enter the days and the start",need:p=>/^detain|extend/.test(p.outcome||"")},pA("conds","Conditions (s.66(ށ)), with the period: at most 100 days (Reg. 16(ށ))",{need:p=>p.outcome==="conditions"||p.outcome==="bail"}),pA("reasons","Anything else to state in the order (އިތުރު ބަޔާން)")]}
    ],
    checks:[
      ["He was produced within 24 hours of arrest, or the delay is explained by a s.58(ނ) reason with a document","crpc 58(ހ),(ނ),(ރ),(ކ); reg 9",p=>{ const h=hoursBetween(p.arrestedAt,p.enteredAt); return h==null?null:(h<=24||!!String(p.lateWhy||"").trim()); }],
      ["The request was on Schedule 01 with the investigator's declaration (Schedule 02), and he or his lawyer was given a copy","reg 7(ހ)-(ށ)",null],
      ["The agency was heard first, then the suspect or his lawyer; the PG was given the chance to speak","reg 12; crpc 58(އ)",p=>!!String(p.defence||"").trim()||null],
      ["The hearing was public, unless Constitution art. 42(ނ) applied","reg 11",null],
      ["Any confession at the hearing was audio-recorded and minuted, one copy to the investigator","reg 10",p=>p.confessed==="yes"?null:true],
      ["If he asked for time to get a lawyer, detention for that is no longer than 5 days","reg 14",p=>p.counselAsk!=="yes"?true:(numOf(p.days)==null?null:numOf(p.days)<=5)],
      ["Lawfulness of the arrest decided","crpc 60(ހ)",p=>!!p.lawful],
      ["Every ground relied on is made out on the Reg. 13 factors, and the reason is stated","crpc 60(ށ); reg 13",p=>/^detain|extend|trial/.test(p.outcome||"")?((p.g1||p.g2||p.g3||p.g4)&&!!String(p.groundsWhy||"").trim()):true],
      ["The s.59 factors were weighed","crpc 59",p=>!!String(p.s59||"").trim()||null],
      ["The evidence of the suspicion is listed in the order","crpc 60(އ)",p=>!!String(p.evidence||"").trim()],
      ["The order follows Schedule 03; two originals go to the investigator, and it is published electronically","reg 15, 18",null]
    ],
    warn:p=>{ const w=[]; const h=hoursBetween(p.arrestedAt,p.enteredAt);
      if(h!=null&&h>24&&!String(p.lateWhy||"").trim()) w.push("He entered the court building "+Math.round(h)+" hours after the arrest, and no s.58(ނ) reason is recorded. Without a lawful reason he cannot be held beyond 24 hours (CrPC s.58(ނ), (ކ)).");
      if(p.outcome==="detain15"&&numOf(p.days)>15) w.push("Detention on some evidence only is limited to 15 days (CrPC s.60(ބ)).");
      if(p.outcome==="extend"&&p.evLevel!=="enough"&&numOf(p.days)>15) w.push("Without reasonable evidence linking him to the offence an extension may not exceed 15 days (CrPC s.60(ޅ)).");
      if(p.counselAsk==="yes"&&/^detain/.test(p.outcome||"")&&numOf(p.days)>5) w.push("He asked for time to get a lawyer: detention for that may not exceed 5 days (Reg. 14).");
      if(/^detain|extend|trial/.test(p.outcome||"")&&!(p.g1||p.g2||p.g3||p.g4)) w.push("Detention is ordered but no s.60(ށ) ground is ticked.");
      if(p.outcome==="bail"&&p.bailBar) w.push("Bail is barred for this kind of offence (CrPC s.63).");
      if(p.evLevel==="none"&&/^detain|extend|trial/.test(p.outcome||"")) w.push("You found no evidence of the suspicion: the law requires release without conditions (CrPC s.60(ނ)), unless s.60(ބ) applies.");
      if(p.outcome==="trial"&&p.evLevel!=="enough") w.push("Detention until the end of trial needs reasonable evidence linking him to the offence (CrPC s.60(ކ)).");
      if(p.lawful==="no"&&/^detain|extend|trial/.test(p.outcome||"")) w.push("You found the arrest unlawful but order detention. Check the order.");
      if(p.underOrder==="yes") w.push("He was arrested under a court order: if you issued that order and your court has more than one judge, another judge must decide his remand (Reg. 32(ބ)).");
      return w; },
    need:[["suspect","the suspect's name (box p1)"],["offence","the kind of case (box p2)"],["arrestedAt","the time of arrest (box p1)"],["evidence","the evidence of the suspicion (box p2)"],["outcome","the order you make (box p3)"]],
    plan:[["header","","the TOP OF THE ORDER only, as plain lines in this order: މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު، / ބ. އޭދަފުށި، / ދިވެހިރާއްޖެ / ނަންބަރު: [number] / ކޯޓު އަމުރު / then one line each, label and colon: އަމުރުގެ ބާވަތް: (ބަންދުކުރުން / ބަންދުގެ މުއްދަތު އިތުރުކުރުން / ޝަރީއަތް ނިމެންދެން ބަންދުކުރުން / ބަންދުން ދޫކޮށްލުން / ޝަރުތުތަކާއެކު ދޫކޮށްލުން / ކަފާލަތުގައި ދޫކޮށްލުން, as ordered) / އަމުރަށް އެދުނު ފަރާތް: / ހަވާލާދޭ ފޯމުގެ ނަންބަރު: / ހުށަހަޅާ ފަރާތުގެ ރެފަރެންސް ނަންބަރު: / then the LC number on its own line"],
      ["susp","ތުހުމަތުކުރެވޭ ފަރާތް","the ތުހުމަތުކުރެވޭ ފަރާތް block only: one line each, label and colon, no numbers: ފުރިހަމަ ނަން: / ދާއިމީ އެޑްރެސް: / މިހާރު އުޅޭ އެޑްރެސް: / އައިޑީ ކާޑު/ޕާސްޕޯޓު ނަންބަރު: / އުފަން ތާރީހު/އުމުރު: (date, then the age in brackets, e.g. 3 ޖުލައި 1979 (47 އަހަރު)) / ޖިންސު: / ގައުމު: / މައްސަލައިގެ ބާވަތް: ; then, if he is detained: ބަންދުގައި ބަހައްޓަންވީ މުއްދަތު: / ބަންދުކޮށްފައި ބަހައްޓަންވީ ތަން: / ބަންދުގެ މުއްދަތު ފެށޭ ތާރީހު: / މުއްދަތު ފެށޭ ގަޑި: / ބަންދުގެ މުއްދަތު ނިމޭ ތާރީހު: / މުއްދަތު ނިމޭ ގަޑި: (use the figures in the input exactly, including the end worked out by the desk); if released on conditions, the conditions and their period instead"],
      ["why","ބަންދުގައި ބެހެއްޓުމަށް އަމުރުކުރި ސަބަބު","the reasons block only (if he is released, the heading is ދޫކޮށްލުމަށް ނިންމި ސަބަބު instead). Three labelled parts, each label on its own line ending with a colon: ހެކީގެ ނިސްބަތް: one sentence on the level of evidence found (e.g. ތުހުމަތުކުރެވޭ އެކަށީގެންވާ މިންވަރުގެ ހެކި ހުށަހެޅިފައިވޭ.) then each item of evidence from the input numbered 1- 2- 3-; ބަންދުގައި ބަހައްޓަންޖެހޭ ހާލަތް: one sentence citing ދިވެހިރާއްޖޭގެ ޖުމްހޫރިއްޔާގެ ގާނޫނުއަސާސީގެ 49 ވަނަ މާއްދާ and ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު) ގެ 59 ވަނަ މާއްދާ އާއި 60 ވަނަ މާއްދާ and stating the ground(s) ticked, ending ...ބަންދުގައި ބެހެއްޓުމަށް ނިންމައިފީމެވެ.; ބަންދުގައި ބަހައްޓަންޖެހޭ ހާލަތް އޮތްކަމަށް ދެކޭ ސަބަބު: the reason given, in one sentence. For a release, state instead why the grounds are not made out or the evidence is insufficient"],
      ["extra","އިތުރު ބަޔާން","the އިތުރު ބަޔާން block only, numbered 1. 2.: first the finding on the arrest (e.g. މީނާ ހައްޔަރުކޮށްފައިވަނީ އިޖުރާއަތާ އެއްގޮތަށްކަމަށް ކަނޑައަޅަމެވެ.), then any other matter in the input (conditions, the delay, counsel); then the APPEAL sentence; then the signature lines: [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް / ތާރީހު: [date] / ގަޑި: [time]"]],
    rules:"This order follows the layout of the judiciary's case-management (ICMS) court orders used by the Criminal Court (CO/.../Cr-C/...): a short header, labelled lines, then the reasons in three labelled parts. Keep it short and in labelled lines; no paragraphs of narrative. "+APPEAL_ORDER},
  bail:{en:"Bail",dv:"ކަފާލަތުގެ ދަށުން ދޫކުރުން",doc:"ކަފާލަތުގެ ދަށުން ދޫކުރުމަށް އެދުނު ހުށަހެޅުމާމެދު ނިންމި ގޮތް",brief:"An application for release on bail (CrPC ch. 7; Regulation ch. 2)",
    laws:{crpc:[59,60,61,"61-1",62,63,64,65,66,"66-1",67,68],reg:[20,21,22,23,24,25,26,27,28,29,30,31]},
    boxes:[
      {n:"Application",dv:"ހުށަހެޅުން",acts:[["crpc","61-65"],["reg","20-22"]],why:"Anyone held may apply on Schedule 05, at the remand hearing, at trial or separately (Reg. 20). Bail is barred for the offences in s.63.",
       fields:COMMON_FIRST.concat([pT("accused","Applicant: name, ID number, address"),pT("appliedBy","Applied by (himself, or on his behalf)"),pT("counsel","Counsel"),pS("stage","Stage",[["remand","Before charge"],["trial","During trial"],["sentence","Until sentence (s.66-1)"],["appeal","Pending appeal (s.201-1)"]]),pT("offence","Offence and law",{full:true}),pS("bailBar","Offence where bail is barred? (s.63)",NONBAIL),pA("grounds","Grounds of the application"),pA("state","What the State said")])},
      {n:"Your decision",dv:"ނިންމުން",acts:[["crpc","59-60, 62, 64-66"],["reg","21-31"]],why:"Weigh s.59 and s.60(ށ) (Reg. 22). Conditions must be reasonable, practicable and directly linked to the reason for release (s.62(ނ)).",
       fields:[pA("s59","The s.59 and s.60(ށ) factors weighed"),pS("outcome","Decision",[["","Not decided"],["grant","Bail granted"],["refuse","Bail refused"]]),pS("form","Form of bail (s.62(ހ))",[["","Not set"],["deposit","Deposit of money (s.65)"],["surety","A surety (s.64)"]],{need:p=>p.outcome==="grant"}),pT("amount","Amount (Schedule 09)",{need:p=>p.outcome==="grant"&&p.form==="deposit"}),pT("surety","Surety: name, ID, and how s.64(ށ) is satisfied (Reg. 21)",{need:p=>p.outcome==="grant"&&p.form==="surety"}),pA("conds","Conditions (s.62(ށ)-(ނ), s.66(ށ))"),pA("reasons","Reasons")]}
    ],
    checks:[["The offence is not one where s.63 bars bail","crpc 63; reg 20(ހ)",p=>p.outcome==="grant"?!p.bailBar:true],["The s.59 and s.60(ށ) factors were weighed","crpc 59, 60(ށ); reg 22",p=>!!String(p.s59||"").trim()],["Conditions are reasonable, practicable and linked to the reason for release","crpc 62(ނ)",null],["A surety meets s.64(ށ), or his written word is taken where it cannot be checked","crpc 64(ށ); reg 21",p=>p.form==="surety"?!!String(p.surety||"").trim():true],["The accused, the surety and any depositor sign their undertakings (Schedules 06-08)","reg 23-25",null],["Reasons are stated","crpc 60(އ)",p=>!!String(p.reasons||"").trim()]],
    warn:p=>{ const w=[]; if(p.outcome==="grant"&&p.bailBar) w.push("Bail is barred for this offence (CrPC s.63)."); if(p.outcome==="grant"&&!p.form) w.push("Bail is granted but its form (deposit or surety) is not set (CrPC s.62(ހ))."); return w; },
    need:[["accused","the applicant (box p1)"],["offence","the offence (box p1)"],["outcome","your decision (box p2)"],["reasons","your reasons (box p2)"]],
    plan:[["header","","the HEADER only: court name, the title, the number, the date, the applicant"],["req","ހުށަހެޅުން","the application: who applied, the offence, the stage, the grounds, and what the State said"],["why","ނިންމި ސަބަބު","the reasoning on s.63, the s.59 and s.60(ށ) factors, and the form and conditions of bail"],["order","ނިންމުން","the DECISION: bail granted or refused; the form, the amount or the surety, the conditions and that breach leads to re-arrest (s.66(ނ)); the undertakings to be signed; then the APPEAL paragraph, the date and the signature lines and [ކޯޓުގެ ސިއްކަ]. Numbered (1) (2)"]],
    rules:"Bail amounts follow Schedule 09 of the Regulation; deposits are kept, released (Schedule 09.01) or forfeited (09.02) as the Regulation sets. "+APPEAL_ORDER},
  review:{en:"Review of detention during trial",dv:"ބަންދު މުރާޖާކުރުން",doc:"ބަންދު މުރާޖާކުރުމުގެ ނިންމުން",brief:"The 30-day review of detention until the end of trial (CrPC s.60(ވ); Regulation ch. 15)",
    laws:{crpc:[60],reg:[143,144,145]},
    boxes:[{n:"Review",dv:"މުރާޖާ",acts:[["crpc","60"],["reg","143-145"]],why:"Detention until the end of trial is reviewed every 30 days. The PG applies on Schedule 37 at least 7 days before the 30 days end; the accused replies on 37.01; you review it in open court (Reg. 144).",
      fields:COMMON_FIRST.concat([pT("accused","Accused: name, ID number"),pT("charge","Charge"),pD("lastOrder","Date of the last detention order or review"),pD("appliedOn","Date the PG applied (Schedule 37)"),pA("pgReasons","The PG's reasons for continued detention"),pA("reply","The accused's reply (Schedule 37.01)"),pA("change","Any change since the last order"),pS("outcome","Decision",[["","Not decided"],["continue","Continue detention until the end of trial"],["release","Release"],["conditions","Release on conditions or bail"]]),pA("reasons","Reasons (s.60(އ))"),pD("nextReview","Next review due")])}],
    checks:[["The PG applied at least 7 days before the 30 days end","reg 144(ށ)",p=>{ const d=daysBetween(p.lastOrder,p.appliedOn); return d==null?null:d<=23; }],["The accused received a copy and could reply","reg 144(ނ)",p=>!!String(p.reply||"").trim()||null],["Reviewed by the trial judge in open court","reg 144(ރ)",null],["Reasons stated","crpc 60(އ)",p=>!!String(p.reasons||"").trim()]],
    warn:p=>{ const w=[]; const d=daysBetween(p.lastOrder,p.heardOn); if(d!=null&&d>30) w.push("More than 30 days have passed since the last order or review (CrPC s.60(ވ))."); return w; },
    need:[["accused","the accused (box p1)"],["outcome","your decision (box p1)"],["reasons","your reasons (box p1)"]],
    plan:[["header","","the HEADER only: court name, the title, the case number, the date, the parties"],["req","ހުށަހެޅުން","the application, the last order and the reply"],["why","ނިންމި ސަބަބު","the reasoning: whether a s.60(ށ) ground still exists, and any change"],["order","ނިންމުން","the DECISION, the next review date, the APPEAL paragraph, the date and the signature lines and [ކޯޓުގެ ސިއްކަ]"]],
    rules:"The decision is recorded on Schedule 37.02 (the desk does not have it; write an ordinary decision with the same contents). "+APPEAL_ORDER},
  order:{en:"Court order on application",dv:"ކޯޓު އަމުރު",doc:"",brief:"Search, arrest, samples, bank accounts, interception, data, passport, travel ban, evidence, production (CrPC ch. 4, 5, 8; Regulation ch. 3)",
    laws:{reg:[32,33,34,35,36,48,49,50,53,59],crpc:[204]},
    boxes:[
      {n:"Application",dv:"ހުށަހެޅުން",acts:[["reg","32-36, 48"]],why:"Applications come on the Schedule 10 forms with the applicant's undertaking on Schedule 14 (Reg. 48), and copies of every earlier decision on orders in the case (Reg. 36(ށ)). Choose the kind of order first.",
       fields:COMMON_FIRST.concat([pS("sub","Kind of order",Object.keys(ORDER_SUBS).map(k=>[k,ORDER_SUBS[k].en]),{full:true,rerender:true}),pT("agency","Applicant agency and officer"),pDT("appliedAt","When the application was made"),pT("subject","Person the order is about: name, ID number"),pT("offence","Offence suspected and the law",{full:true}),pA("facts","Facts and grounds in the application"),pA("previous","Earlier orders or decisions in this case (Reg. 36(ށ)-(ނ))"),pCB("undertaking","The applicant signed and thumb-printed the undertaking (Schedule 14, Reg. 48)")])},
      {n:"Order details",dv:"އަމުރުގެ ތަފްސީލު",acts:[],why:"The fields the Act requires for this kind of order.",fields:null},
      {n:"Your decision",dv:"ނިންމުން",acts:[["reg","35, 49-50, 59"]],why:"The order is a document of your court, sealed and signed by you (Reg. 35(ނ)). Give a refusal in writing (Reg. 59).",
       fields:[pS("outcome","Decision",[["","Not decided"],["grant","Granted as asked"],["part","Granted in part"],["refuse","Refused"]]),pT("duration","Duration of the order",{need:p=>p.outcome==="grant"||p.outcome==="part"}),pS("force","Reasonable force allowed?",[["yes","Yes"],["no","No"]]),pA("limits","Limits or changes, if granted in part"),pA("reasons","Reasons")]}
    ],
    checks:[["The applicant's undertaking (Schedule 14) is signed and thumb-printed","reg 48",p=>!!p.undertaking],["Earlier decisions on orders in the case were disclosed","reg 36(ށ)",p=>!!String(p.previous||"").trim()||null],["This court has jurisdiction over the person, vessel or place (normally the suspect's island)","reg 33",null],["The statutory grounds for this kind of order are made out","see the order's section",p=>!!String(p.reasons||"").trim()||null],["The order contains everything the section requires","see the order's section",null],["The order is sealed and signed by you; the original goes to the applicant (Reg. 49)","reg 35(ނ), 49",null]],
    warn:p=>{ const w=[], s=p.sub||"search";
      if(s==="search"&&/(2[1-4]|0[0-5]):\d\d/.test(p.hours||"")&&!String(p.hoursWhy||"").trim()) w.push("Entry outside 06:00-21:00 needs a finding that the purpose would otherwise be lost (CrPC s.32(ނ), (ކ)).");
      if(s==="search"&&(p.outcome==="grant"||p.outcome==="part")&&!p.ground) w.push("Say which s.32(ށ) ground is made out.");
      if(s==="search"&&(p.outcome==="grant"||p.outcome==="part")&&!p.onlyWay) w.push("A search order needs reasonable grounds that the purpose cannot be achieved without entering (CrPC s.32(ށ)(3)).");
      if(s==="body"&&p.consent==="yes") w.push("He gave written consent: no court order is needed for the sample (CrPC s.56(ށ)).");
      if(s==="body"&&p.serious==="no") w.push("A sample from inside the body may be taken only for a serious or sexual offence (CrPC s.56(ހ)).");
      if(s==="travel"){ const h=hoursBetween(p.receivedAt,p.decidedAt); if(h!=null&&h>24) w.push("A travel-ban application must be decided within 24 hours (CrPC s.75(ޅ))."); if((p.outcome==="grant"||p.outcome==="part")&&(!String(p.fleeWhy||"").trim()||!String(p.stayWhy||"").trim())) w.push("A travel ban needs both reasonable grounds that he is about to leave and a reason he must stay (CrPC s.75(ބ)(3)-(4))."); }
      if(s==="arrest") w.push("If you issue this arrest order and your court has more than one judge, you may not decide the remand of the person arrested under it (Reg. 32(ބ)).");
      if(!p.undertaking) w.push("The applicant's undertaking (Schedule 14) is not recorded (Reg. 48).");
      return w; },
    need:[["sub","the kind of order (box p1)"],["subject","the person the order is about (box p1)"],["offence","the offence (box p1)"],["outcome","your decision (box p3)"],["reasons","your reasons (box p3)"]],
    plan:[["header","","the HEADER only: court name, the order's title (given in ORDER TYPE), the number, the date and time"],["req","ހުށަހެޅުން","the application: who applied and when, the person, place or thing, the offence and the law, the grounds put forward, and the earlier orders"],["why","ނިންމި ސަބަބު","the reasoning on the statutory grounds for this kind of order, applied to the facts"],["order","އަމުރު","the ORDER with every item the section requires for this kind of order (ORDER TYPE), each as a numbered line; or the refusal with its reasons; then the APPEAL paragraph, the date and time, the signature lines and [ކޯޓުގެ ސިއްކަ]"]],
    rules:"Every order is a document of the court that issues it, sealed and signed by the judge who issued it (Reg. 35(ނ)). The order follows the Schedule 11 form for its kind (the desk does not have the forms; write an ordinary court order with the same contents). "+APPEAL_ORDER},
  habeas:{en:"Habeas corpus",dv:"ހޭބިއަސް ކޯޕަސް",doc:"ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު",brief:"A claim that a person is held unlawfully (CrPC s.207-210; Regulation ch. 5)",
    laws:{crpc:[207,208,209,210],reg:[65,66,67,68,69],con:[45,46,48]},
    boxes:[
      {n:"Application",dv:"ހުށަހެޅުން",acts:[["crpc","207-208"],["reg","65-66"]],why:"Made by the detainee or someone for him, on Schedule 23 (Reg. 65). The statement must give the date of arrest, the place held, who arrested him, and the believed reasons; a copy of any order he is held under goes with it (s.207).",
       fields:COMMON_FIRST.concat([pT("applicant","Applicant"),pT("detainee","Person held: name, ID number"),pD("arrestedOn","Date of arrest (s.207(ށ)(1))"),pT("place","Where he is held (s.207(ށ)(1))"),pT("detainer","Who arrested or holds him (s.207(ށ)(2))"),pA("believed","Reasons believed for the arrest (s.207(ށ)(3))"),pT("orderCopy","Order he is held under, and whether a copy was supplied or refused (s.207(ބ)-(ކ))",{full:true}),pS("produced","Was he produced in court under s.208?",[["","Not yet"],["yes","Yes"],["no","No: consider contempt (s.208(ނ))"]])])},
      {n:"Hearing and decision",dv:"އަޑުއެހުމާއި ނިންމުން",acts:[["crpc","209-210"],["reg","66-67"]],why:"The applicant is heard first, then the detaining party. The detaining party must prove the detention lawful, on the civil standard (Reg. 66(ނ); s.209(ހ)).",
       fields:[pA("appSaid","What the applicant said"),pA("detSaid","What the detaining party said and proved"),pS("outcome","Decision",[["","Not decided"],["unlawful","Not proved lawful: release at once (s.209(ށ); Reg. 67(ހ))"],["lawful","Proved lawful (s.209(ނ); Reg. 67(ށ))"]]),pA("reasons","Reasons")]}
    ],
    checks:[["Dealt with at once and decided as soon as possible","reg 66(ހ)",null],["The applicant was heard first, then the detaining party","reg 66(ށ)",p=>!!String(p.detSaid||"").trim()||null],["The burden was put on the detaining party, on the civil standard","crpc 209(ހ); reg 66(ނ)",null],["The decision is in the case-report format","reg 67(ނ)",null],["The original order goes to the parties","reg 68",null]],
    warn:p=>{ const w=[]; if(p.produced==="no") w.push("He was not produced as ordered: the detaining party is treated as in contempt and may be ordered to appear (CrPC s.208(ނ))."); return w; },
    need:[["detainee","the person held (box p1)"],["detainer","who holds him (box p1)"],["outcome","your decision (box p2)"],["reasons","your reasons (box p2)"]],
    plan:[["header","","the HEADER of the case report (Regulation art. 154 items that apply): court name, ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު, the number, the type of case (ހޭބިއަސް ކޯޕަސް), the dates, the parties"],["req","ހުށަހެޅުން","the application and the statement under s.207"],["subm","ދެފަރާތުން ދެއްކި ވާހަކަ","what the applicant said, then the detaining party"],["why","ނިންމި ސަބަބު","the reasoning: the burden on the detaining party and the civil standard, whether lawfulness was proved"],["order","ނިންމުން","the DECISION: release at once, or that the detention is lawful; if unlawful, note that a claim for compensation lies as a civil case (s.210); then the appeal line [ޔަގީންކުރައްވާ: އިސްތިއުނާފުގެ މުއްދަތު], the date and the signature lines and [ކޯޓުގެ ސިއްކަ]"]],
    rules:"The decision takes the case-report format (Reg. 67(ނ)). The standard of proof is the civil standard and the burden is on the party holding him (Reg. 66(ނ); CrPC s.209(ހ))."},
  property:{en:"Return of property held by law enforcement",dv:"ހިފަހައްޓާފައިވާ މުދާ ހޯދުން",doc:"މުދާ ހޯދުމަށް އެދުނު މައްސަލައިގެ ނިންމުން",brief:"The owner's claim for property seized under CrPC s.36 (s.37; Regulation ch. 4)",
    laws:{crpc:[36,37],reg:[60,61,62,63,64]},
    boxes:[{n:"Claim and decision",dv:"ހުށަހެޅުމާއި ނިންމުން",acts:[["crpc","36-37"],["reg","60-64"]],why:"The owner claims the seizure was unlawful, or that being deprived of it causes him loss (s.37(ހ)). If urgent, act at once and hear it within 5 days (Reg. 61). If the applicant fails to attend without good reason, the case is struck out (Reg. 62).",
      fields:COMMON_FIRST.concat([pT("owner","Owner (applicant)"),pT("agency","Agency holding it"),pA("item","Property and when and how it was seized (s.36)"),pS("claim","Claim",[["unlawful","Seized unlawfully (s.37(ހ), (ނ))"],["loss","Deprivation causes loss (s.37(ހ), (ބ))"]]),pA("agencySaid","What the agency said"),pS("prohibited","Is it an item that may not be imported or possessed?",[["no","No"],["yes","Yes (cannot be returned, s.37(ނ))"]]),pS("harm","Would returning it harm the investigation? (s.37(ޅ))",[["","Not decided"],["no","No"],["yes","Yes"]]),pS("outcome","Decision",[["","Not decided"],["return","Return to the owner (s.37(ނ))"],["returnTerms","Return on terms (s.37(ބ))"],["keep","Held lawfully: stays with the agency (s.37(ރ))"]]),pA("terms","Terms of return",{need:p=>p.outcome==="returnTerms"}),pA("reasons","Reasons")])}],
    checks:[["If urgent: steps taken at once and heard within 5 days","reg 61",null],["The applicant attended (otherwise struck out, Reg. 62)","reg 62",null],["Return refused if it would harm the investigation","crpc 37(ޅ)",p=>/^return/.test(p.outcome||"")?p.harm!=="yes":true],["Prohibited items are not returned","crpc 37(ނ)",p=>/^return/.test(p.outcome||"")?p.prohibited!=="yes":true],["The original order goes to the parties","reg 63",null]],
    warn:p=>{ const w=[]; if(/^return/.test(p.outcome||"")&&p.harm==="yes") w.push("You found that returning it would harm the investigation: the law forbids ordering its return (CrPC s.37(ޅ))."); if(/^return/.test(p.outcome||"")&&p.prohibited==="yes") w.push("A prohibited item cannot be returned (CrPC s.37(ނ))."); return w; },
    need:[["owner","the owner (box p1)"],["item","the property (box p1)"],["outcome","your decision (box p1)"],["reasons","your reasons (box p1)"]],
    plan:[["header","","the HEADER only: court name, the title, the number, the date, the parties"],["req","ހުށަހެޅުން","the claim and what the agency said"],["why","ނިންމި ސަބަބު","the reasoning under s.37"],["order","އަމުރު","the ORDER: return, return on terms, or that it stays held; then the appeal line [ޔަގީންކުރައްވާ: އިސްތިއުނާފުގެ މުއްދަތު], the date and the signature lines and [ކޯޓުގެ ސިއްކަ]"]],
    rules:"Reg. 63: the original order goes to the parties."}
};

/* ---- decisions in a case already filed: no case to answer, pre-trial submissions, contempt ---- */
const PARTY_FIELDS = [pT("pgRef","Prosecution's reference number (e.g. 1731/2026/CRC/528)"),pT("lcNo","Investigating agency's reference (LC number)"),pT("offenceKind","Kind of case (ގަޒިއްޔާގެ ބާވަތް)",{full:true}),pD("filedOn","Date filed"),pT("prosecutor","Prosecutor(s) appearing"),pT("accused","Accused: full name"),pT("idNo","ID card or passport number"),pT("address","Permanent address"),pD("dob","Date of birth"),pT("counsel","Defence counsel, or none")];
const SUB_KINDS=[["1","A defect in the charge or the charge form (s.119(ހ)(1))"],["2","A defence that bars the prosecution (s.119(ހ)(2))"],["3","That evidence is inadmissible (s.119(ހ)(3))"],["4","To separate a joint charge (s.119(ހ)(4))"],["5","A witness protection order (s.119(ހ)(5))"],["6","An order to disclose evidence (s.119(ހ)(6); s.129, 132)"]];
function subFields(n){ return [pS("s"+n+"kind","Submission "+n+": kind",[["","None"]].concat(SUB_KINDS),{full:true}),pA("s"+n+"what","Submission "+n+": what the applicant asks and why",{need:p=>!!p["s"+n+"kind"]}),pA("s"+n+"reply","Submission "+n+": the other side's reply",{need:p=>!!p["s"+n+"kind"]}),pA("s"+n+"notes","Submission "+n+": what you note, and the law (ފާހަގަކުރެވުނު ކަންކަން)",{need:p=>!!p["s"+n+"kind"]}),pS("s"+n+"result","Submission "+n+": decision",[["","Not decided"],["granted","Granted"],["part","Granted in part"],["refused","Refused"]],{need:p=>!!p["s"+n+"kind"]})]; }
Object.assign(PROC,{
  nocase:{en:"No case to answer: civil standard",dv:"ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްތޯ ބެލުން",doc:"މަދަނީ މިންގަނޑުން ބަލާއިރު މައްސަލަ ކުރިއަށް ނުގެންދެވޭނެކަމަށް ނިންމި ނިންމުން",brief:"After a denial and disclosure: whether the charge can go on, judged on the civil standard (CrPC s.115-116; Regulation art. 115-116)",numbered:["hear"],
    laws:{crpc:[107,115,116],reg:[113,114,115,116]},
    boxes:[
      {n:"Case and parties",dv:"މައްސަލައާއި ފަރާތްތައް",acts:[["crpc","115"],["reg","115"]],why:"These fill the information block at the top of the decision, as in the Criminal Court's decisions of this kind.",fields:COMMON_FIRST.concat(PARTY_FIELDS).concat([pT("chargeFormNo","Charge form number (for the footnote)"),pT("chargeArt","Charge: law and article",{full:true}),pA("chargeFacts","What the charge form says happened")])},
      {n:"Hearing and decision",dv:"އަޑުއެހުމާއި ނިންމުން",acts:[["crpc","115-116"],["reg","113-116"]],why:"After both sides disclose their evidence, consider the charge and all the evidence for it. If, on the civil standard, there is no case to answer, the charge is void; release him if he is held (s.115(ހ)-(ށ)). The decision gives the summary, the points noted and the result (Reg. 115(ނ)).",
       fields:[pS("plea","Answer to the charge",[["denied","Denied"],["absent","Did not attend the preliminary hearing"]]),pA("stateSaid","The State's evidence and what it said (one item per line)"),pA("defSaid","What the accused or his counsel said"),pA("docs","Documents in the case, one per line (become ޖަދުވަލު 1)"),pS("outcome","Decision",[["","Not decided"],["nocase","No case on the civil standard: the charge is void (s.115(ހ))"],["case","There is a case to answer: it goes on (s.115(ބ), s.116)"]]),pS("inCustody","Is he held in custody?",[["no","No"],["yes","Yes: order his release (s.115(ށ))"]]),pA("reasons","Your reasons (s.115(ރ))"),pT("pretrialBy","If it goes on: deadline for pre-trial submissions (up to 15 days, Reg. 117)",{need:p=>p.outcome==="case"})]}
    ],
    checks:[["He denied the charge or did not attend (s.107(ހ))","crpc 107(ހ), 115(ހ)",p=>p.plea?true:null],["Both sides disclosed their evidence","reg 114, 115(ހ)",null],["All the evidence for the charge was considered on the civil standard","crpc 115(ހ); reg 115(ހ)",p=>!!String(p.stateSaid||"").trim()||null],["Reasons are stated","crpc 115(ރ)",p=>!!String(p.reasons||"").trim()],["If void and he is held: release ordered","crpc 115(ށ); reg 115(ށ)",null],["The decision goes to the State and the accused","crpc 115(ރ); reg 115(ނ)",null]],
    warn:p=>{ const w=[]; if(p.outcome==="case"&&!String(p.pretrialBy||"").trim()) w.push("The case goes on: set the deadline for pre-trial submissions (Reg. 117(ހ), up to 15 days)."); return w; },
    need:[["accused","the accused (box p1)"],["chargeArt","the charge (box p1)"],["outcome","your decision (box p2)"],["reasons","your reasons (box p2)"]],
    plan:[["header","","the TOP only, plain lines: the court lines (މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު / ބ. އޭދަފުށި، / ދިވެހިރާއްޖެ), ނަންބަރު: [number], the title, then the block: މައްސަލައާގުޅޭ މައުލޫމާތު: with lines beginning ▪ : ގަޒިއްޔާ ނަންބަރު: / ދައުވާކުރާ ފަރާތުގެ ރެފަރެންސް ނަންބަރު: / ތަހުގީގުކުރި ފަރާތުގެ ރެފަރެންސް ނަންބަރު: / ގަޒިއްޔާގެ ބާވަތް: / ހުށަހެޅި ތާރީހު: / ނިމުނު ތާރީހު: ; then ދައުވާކުރާ ފަރާތް: ▪ ނަން: ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް ▪ ވަކީލު: ; then ދައުވާލިބޭ ފަރާތް: ▪ ނަން: ▪ އައިޑީ / ޕާސްޕޯޓު ނަންބަރު: ▪ ދާއިމީ އެޑްރެސް: ▪ އުފަން ތާރީހު: ▪ ވަކީލު: ; then the line: މައްސަލައިގެ ލިޔެކިޔުންތައް (ޖަދުވަލު 1 ގެ ގޮތުގައި ލިސްޓުކުރެވި، އެޓޭޗް ކުރެވިފައި)"],
      ["intro","ތައާރަފު","two unnumbered paragraphs: what the case is (މި ގަޒިއްޔާއަކީ ... ދައުވާކުރުމުން ... ބަލާފައިވާ ގަޒިއްޔާއެކެވެ.), and what the charge form says happened, ending ...ކަމަށް ދައުވާ ހުށަހަޅާ ފޯމުގައިވެއެވެ. with a footnote giving the charge form number"],
      ["hear","ޝަރީއަތުގެ މަރުހަލާ","numbered paragraphs 1. 2. 3.: the plea at the preliminary hearing; the evidence the State put forward and what it said about it; what the accused said; and the points the court noted"],
      ["dec","ނިންމުން","the DECISION: one paragraph beginning ދެންފަހެ، އިސްވެ ބަޔާންވެދިޔަ ކަންކަން އެގޮތުގައި ހުރުމުން، citing the law and article of the charge, stating that on the civil standard there is no case to proceed with and the charge is void (…ދައުވާ ބާތިލުކޮށްފީމެވެ.), with the release order if he is held (CrPC s.115(ށ)); or, if there is a case to answer, that the case proceeds, the reasons, and the deadline for pre-trial submissions; then the APPEAL sentence; then the signature lines: [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް"],
      ["annex","ޖަދުވަލު 1","the annex: heading ޖަދުވަލު 1: then the documents in the case from the input, numbered 1. 2. 3., each naming the document, who made it, its date and reference"]],
    rules:"Model: the Criminal Court's decisions under CrPC s.115 (e.g. 1121/Cr-C/2026). A decision that the charge is void does not stop the State bringing it again with more evidence or an amended charge (s.115(ނ)): do not say otherwise. "+APPEAL_ORDER.replace("މި އަމުރާމެދު","މި ނިންމުމާމެދު").replace("މި އަމުރު ނެރުނު","މި ނިންމުން ނިންމި")},
  ptm:{en:"Pre-trial submission",dv:"ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުން",doc:"ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުމާމެދު ނިންމި ނިންމުން",brief:"Submissions before the trial: defects, bars, inadmissible evidence, severance, witness protection, disclosure (CrPC s.119; Regulation art. 117-120)",numbered:[],
    laws:{crpc:[117,118,119,120,121,122,129,132,136],reg:[117,118,119,120],con:[51]},
    boxes:[
      {n:"Case and parties",dv:"މައްސަލައާއި ފަރާތްތައް",acts:[["crpc","119"],["reg","117"]],why:"Who filed the submission and against whom. Submissions are filed on Schedule 33 within the period you set (up to 15 days); the other side gets a copy within 2 working days and may reply within 2 working days, in writing (Schedule 33.01) or orally (Reg. 117).",fields:COMMON_FIRST.concat([pT("pgRef","Prosecution's reference number"),pT("offenceKind","Kind of case",{full:true}),pD("filedOn","Date the submission was filed"),pT("decidedTime","Time of the decision"),pS("by","Filed by",[["state","The State"],["accused","The accused"]]),pA("applicant","Applicant: name, address, ID, date of birth"),pA("respondents","Respondent(s), one per line: name, address, ID, date of birth, counsel")])},
      {n:"The submissions",dv:"ހުށަހެޅުންތައް",acts:[["crpc","119-122"],["reg","117-119"]],why:"Up to three submissions in this decision. For each: what is asked, the reply, what you note with the law, and your decision.",fields:subFields(1).concat(subFields(2)).concat(subFields(3))}
    ],
    checks:[["Filed within the period you set (at most 15 days)","reg 117(ހ),(ނ)",null],["A copy went to the other side within 2 working days, and it could reply within 2 working days","reg 117(ރ),(ބ)",null],["Both sides were told of the hearing 5 days before it","reg 117(ޅ)",null],["Both sides were heard on each submission","reg 118",p=>!!String(p.s1reply||"").trim()||null],["Each submission is decided with reasons","reg 119",p=>[1,2,3].every(n=>!p["s"+n+"kind"]||(p["s"+n+"result"]&&String(p["s"+n+"notes"]||"").trim()))]],
    warn:p=>{ const w=[]; [1,2,3].forEach(n=>{ if(p["s"+n+"kind"]&&!p["s"+n+"result"]) w.push("Submission "+n+" has no decision."); }); return w; },
    need:[["s1kind","at least one submission (box p2)"],["s1result","the decision on submission 1 (box p2)"]],
    plan:null,
    rules:"Model: the Criminal Court's decisions on pre-trial submissions (e.g. 476/Cr-C/2024): an information block, then for each submission a heading line ހުށަހެޅުން 1: [what it asks, under which provision], the applicant's case and the reply numbered 1.1 1.2, the line ފާހަގަކުރެވުނު ކަންކަން: then the court's reasoning numbered 1.3 1.4 …, ending with the decision on it. Paragraph numbers restart for each submission (2.1, 2.2 …). "+APPEAL_ORDER.replace("މި އަމުރާމެދު","މި ނިންމުމާމެދު").replace("މި އަމުރު ނެރުނު","މި ނިންމުން ނިންމި")},
  contempt:{en:"Contempt of court",dv:"ކޯޓުގެ ހުރުމަތް ކެނޑުން",doc:"ކޯޓުގެ ހުރުމަތް ކެނޑުމުގެ މައްސަލަ",brief:"Contempt of court, in a hearing or outside it (Judicature Act ch. 8, s.81-89; CrPC s.170)",numbered:[],
    laws:{crpc:[170],ja:[81,82,83,84,85,86,88]},
    boxes:[{n:"What happened and the penalty",dv:"ހިނގި ގޮތާއި އަދަބު",acts:[["crpc","170"],["ja","82"],["ja","84"],["ja","85"],["ja","86"]],why:"From 21 December 2026 contempt is governed by chapter 8 of the Judicature Act as amended by Law 27/2026 (s.81-89); s.76 no longer exists. In a hearing the judge may warn, remove the person, or tell him what he did and let him answer or apologise, then decide a penalty (s.84(ހ)). For an act outside a hearing he is told in writing, may answer, and a hearing is held first (s.84(ނ)). Penalty (s.85(ހ)): for an act in a hearing or in the court building, a fine up to MVR 25,000 and/or jail of 7 to 14 days; for an act outside a hearing, a fine up to MVR 100,000 and/or jail up to 3 months. Jail only for an act listed in s.86(ށ), where s.85(ނ) is shown, as a last resort, at a separate hearing (s.86(ބ),(ޅ)). Decide at once or within 24 hours for an act in a hearing, otherwise within 6 months (s.86(ނ)). Appeal lies to the higher court (s.88).",
      fields:COMMON_FIRST.concat([pT("caseRef","Case in which it happened (number and kind)",{full:true}),pT("person","Person: name and address"),pD("hearingOn","Date of the hearing or of the act"),
        pS("where","Where it happened",[["","Not decided"],["hearing","In a hearing (s.82(ހ))"],["building","In the court building (s.82(ށ))"],["outside","Outside the hearing (s.82(ނ))"]]),
        pA("conduct","What he said or did (quote his words exactly)"),
        pS("warned","Was he warned and given the chance to answer or apologise?",[["yes","Yes"],["no","No"]]),
        pS("notified","Act outside a hearing: told in writing, given time to answer, and a hearing held?",[["","Not applicable"],["yes","Yes"],["no","No"]]),
        pS("penalty","Penalty",[["","Not decided"],["warn","Warning only (s.84(ހ)(1))"],["remove","Removed from the hearing (s.84(ހ)(2))"],["fine","Fine (s.85(ހ))"],["prison","Jail (s.85(ހ))"],["both","Fine and jail (s.85(ހ))"]]),
        pT("amount","Fine amount (MVR)"),pT("period","Jail period (days or months)"),
        pS("jailAct","If jail: the act in s.86(ށ)",[["","Not applicable"],["1","Repeatedly interrupting the hearing so it cannot go on (s.86(ށ)(1))"],["2","Deliberately and repeatedly acting against the judge's directions (s.86(ށ)(2))"],["3","Threatening the judge, a party, a witness, a lawyer or court staff (s.86(ށ)(3))"],["4","Harming them or trying to (s.86(ށ)(4))"],["5","Directly obstructing justice or trying to influence the trial (s.86(ށ)(5))"],["6","Repeating it after warnings or an earlier contempt (s.86(ށ)(6))"],["7","Knowingly disobeying or not carrying out a judgment or order (s.86(ށ)(7))"]]),
        pS("jailHearing","If jail: decided at a separate hearing after he could answer?",[["","Not applicable"],["yes","Yes"],["no","No"]]),
        pS("further","In addition to a sentence he is already serving?",[["no","No"],["yes","Yes: 'additional' (އިތުރު) period"]])])}],
    checks:[["Where it happened is recorded, and it is an act in s.82, not one of the cases in s.83","ja 82; ja 83",p=>p.where?null:false],
      ["He was warned and given the chance to apologise before the penalty, where possible","ja 84(ހ); ja 86(ރ)",p=>p.warned==="yes"?true:null],
      ["Act outside a hearing: told in writing, given time to answer, and heard","ja 84(ނ)",p=>p.where!=="outside"?true:p.notified==="yes"?true:p.notified==="no"?false:null],
      ["The penalty is within s.85(ހ)","ja 85(ހ)",p=>{ const c=CTP(p); return c.bad.length?false:(p.penalty?true:null); }],
      ["If jail: an act in s.86(ށ), the s.85(ނ) conditions shown, as a last resort, at a separate hearing","ja 85(ނ); ja 86(ށ),(ބ),(ޅ)",p=>!/prison|both/.test(p.penalty||"")?true:(p.jailAct&&p.jailHearing==="yes")?true:p.jailHearing==="no"?false:null],
      ["Decided at once or within 24 hours for an act in a hearing; otherwise within 6 months","ja 86(ނ)",null]],
    warn:p=>CTP(p).bad,
    need:[["person","the person (box p1)"],["where","where it happened (box p1)"],["conduct","what he did (box p1)"],["penalty","the penalty (box p1)"]],
    plan:[["header","","the TOP only, plain lines: the court lines, ނަންބަރު: [number], and the title ކޯޓުގެ ހުރުމަތް ކެނޑުމުގެ މައްސަލަ"],["hukum","• ހުކުމް","ONE paragraph, beginning ދެންފަހެ، : the case in which it happened, the date of the hearing or of the act, what the person did (his words in quotation marks exactly as given), the warning given and the chance to answer or apologise (if so), citing ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު) ގެ 170 ވަނަ މާއްދާ (only where it happened in the proceedings) and ގާނޫނު ނަންބަރު 22/2010 (ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ޤާނޫނު) ގެ 82 ވަނަ މާއްދާގެ (ހ), (ށ) or (ނ) (where it happened), 84 ވަނަ މާއްދާ (the step taken) and 85 ވަނަ މާއްދާގެ (ހ) ގެ (1) or (2) ވަނަ ނަންބަރު (the penalty); for jail, also 86 ވަނަ މާއްދާގެ (ށ) with the number of the act, that the conditions in 85 ވަނަ މާއްދާގެ (ނ) are met and that it was decided at a separate hearing (86 ވަނަ މާއްދާގެ (ޅ)); never cite s.76, which Law 27/2026 repealed; ending with the penalty in figures and words, e.g. …10,000/- (ދިހަހާސް) ރުފިޔާގެ ޖޫރިމަނާއެއް ކުރުމަށް ހުކުމްކޮށްފީމެވެ.; then the signature lines: ނިޔާކަނޑައެޅީ / މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު / [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް / ތާރީހު: / ގަޒިއްޔާ ނަންބަރު: ; then the APPEAL sentence"]],
    rules:"Model: the Criminal Court's contempt order (145-B9(1221-2026)/04): a single short operative paragraph. The law is chapter 8 of the Courts Act 22/2010 as amended by Law 27/2026, in force 21 December 2026 (s.81-89); the old s.76 is repealed. A contempt penalty may be appealed to the higher court under the general rules (Courts Act s.88). "+APPEAL_ORDER}
});
PROC.ptm.planFn = f => { const p=f.p||{}, out=[{k:"header",h:"",d:"the TOP only, plain lines: the court lines, ނަންބަރު: [number], the title ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުމާމެދު ނިންމި ނިންމުން; then blocks with lines beginning ▪ : ހުށަހެޅިފައިވާ މައްސަލައާ ގުޅޭ މައުލޫމާތު: ▪ ގަޒިއްޔާ ނަންބަރު ▪ ދައުވާކުރާ ފަރާތުގެ ރެފަރެންސް ނަންބަރު ▪ ގަޒިއްޔާގެ ބާވަތް; ހުށަހެޅި ހުށަހެޅުމާ ގުޅޭ މައުލޫމާތު: ▪ ހުށަހެޅި ތާރީހު ▪ ނިމުނު ތާރީހު ▪ ގަޑި; ހުށަހެޅި ފަރާތް: ▪ ނަން ▪ ދާއިމީ އެޑްރެސް ▪ ދ.ރ.އ ކާޑު ނަންބަރު ▪ އުފަން ތާރީހު; then for each respondent ހުށަހެޅުން ރައްދުވާ ފަރާތް 1: ▪ ނަން ▪ ދާއިމީ އެޑްރެސް ▪ ދ.ރ.އ ކާޑު ނަންބަރު ▪ އުފަން ތާރީހު, and the counsel line"}];
  [1,2,3].forEach(n=>{ if(p["s"+n+"kind"]) out.push({k:"s"+n,h:null,d:"submission "+n+" only. Its first line: ހުށަހެޅުން "+n+": followed by what it asks and the provision it is made under (from the input). Then "+n+".1 the applicant's case, "+n+".2 the reply, then the line ފާހަގަކުރެވުނު ކަންކަން: and the court's reasoning numbered "+n+".3 "+n+".4 … with the law, ending with the decision on this submission"}); });
  out.push({k:"dec",h:"ނިންމުން",d:"the DECISION: one numbered line per submission with its result; then the APPEAL sentence; then the signature lines [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް"});
  return out; };

const PROC_ORDER=["trial","remand","bail","review","order","habeas","property","nocase","ptm","contempt"];
const TYPE_LABEL = t => t==="trial"||!t ? "ޝަރީއަތާއި ހުކުމް" : (PROC[t]?PROC[t].dv:t);
const isProc = f => !!(f && f.type && f.type!=="trial" && PROC[f.type]);
const procOf = f => PROC[f.type];
function procBoxes(f){ const s=procOf(f); return s.boxes.map((b,i)=>{ if(b.fields===null && f.type==="order"){ const o=ORDER_SUBS[(f.p||{}).sub||"search"]; return Object.assign({},b,{fields:o.fields,why:"What the Act requires for: "+o.en+". "+o.contents,acts:[["crpc",o.crpc.join(", ")],["reg",o.reg.join(", ")]]}); } return b; }); }
function procSecs(f){ return procBoxes(f).map((b,i)=>["p"+(i+1),b.n]); }
function fieldNeeded(fd,p){ return !fd.need || !!fd.need(p); }
const CALCS={};
function renderProc(){
  const box=$("procBoxes"); if(!box) return; box.textContent="";
  const f=S.form; if(!isProc(f)){ box.hidden=true; return; } box.hidden=false; f.p=f.p||{}; const p=f.p;
  procBoxes(f).forEach((b,i)=>{
    const id="p"+(i+1), card=el("div","card"); card.id="sec-"+id;
    const h=el("h2"); h.appendChild(el("span","n",id.toUpperCase())); h.appendChild(document.createTextNode(b.n+" ")); const dv=el("span","dv",b.dv); dv.lang="dv"; h.appendChild(dv); card.appendChild(h);
    (b.acts||[]).forEach(([law,q])=>{ const s=el("span","act",(law==="reg"?"Regulation art. ":law==="crpc"?"Criminal Procedure Act s.":law==="con"?"Constitution art. ":law+" ")+q); s.dataset.law=law; s.dataset.q=q; card.appendChild(s); card.appendChild(document.createTextNode(" ")); });
    if(b.why) card.appendChild(el("p","why",b.why));
    const g=el("div","grid");
    (b.fields||[]).forEach(fd=>{
      if(!fieldNeeded(fd,p) && !String(p[fd.k]||"").trim()) return;
      const key=fd.top||fd.k, get=()=>fd.top?f[fd.top]:p[fd.k], set=v=>{ if(fd.top) f[fd.top]=v; else p[fd.k]=v; save(); box.querySelectorAll(".calc").forEach(c=>{ const fx=CALCS[c.dataset.ck]; if(fx) c.textContent=fx(p); }); if(fd.rerender){ renderProc(); } renderChecks(); renderProcChecks(); };
      let inp;
      if(fd.t==="select") inp=mkSelect("pf_"+key,fd.opts,get()==null?fd.opts[0][0]:String(get()),v=>{ set(v); const need=(b.fields||[]).some(x=>x.need); if(need) renderProc(); });
      else if(fd.t==="check"){ inp=document.createElement("label"); inp.className="chk"; const c=document.createElement("input"); c.type="checkbox"; c.id="pf_"+key; c.checked=!!get(); c.onchange=()=>set(c.checked); inp.appendChild(c); inp.appendChild(document.createTextNode(" "+fd.label)); g.appendChild(Object.assign(el("div","field full"),{}).appendChild(inp).parentNode); return; }
      else if(fd.t==="dt"||fd.t==="date"){ inp=document.createElement("input"); inp.type=fd.t==="dt"?"datetime-local":"date"; inp.id="pf_"+key; inp.value=get()||""; inp.oninput=()=>set(inp.value); inp.onchange=()=>{ set(inp.value); if((b.fields||[]).some(x=>x.need)) renderProc(); }; }
      else if(fd.t==="calc"){ const c=el("div","calc",fd.calc(p)); c.dataset.ck=fd.k; CALCS[fd.k]=fd.calc; g.appendChild(mkField(fd.label,c)); return; }
      else inp=mkInput("pf_"+key,get()||"",v=>{ set(v); },fd.t==="area"?"textarea":null,fd.t==="area"?60:null);
      const fl=mkField(fd.label,inp,fd.full); if(fd.hint) fl.appendChild(el("span","hint",fd.hint)); g.appendChild(fl);
    });
    card.appendChild(g); box.appendChild(card);
  });
  const ck=el("div","card"); ck.id="procChecks"; box.appendChild(ck); renderProcChecks();
  wireActs(box); SECS=procSecs(f); if(!SECS.some(x=>x[0]===curSec)) curSec=SECS[0][0]; addSecNav(); applySecMode();
}
function procCheckState(f){ const s=procOf(f), p=f.p||{}, man=f.pchk||{}; return s.checks.map(([t,cite,auto],i)=>{ let a=auto?auto(p):null; if(a===false&&!p.outcome) a=null; return {t,cite,auto:a,man:!!man[i],ok:a===true||(a==null&&!!man[i]),bad:a===false}; }); }
function renderProcChecks(){
  const ck=$("procChecks"); if(!ck||!isProc(S.form)) return; ck.textContent="";
  const f=S.form, st=procCheckState(f);
  const h=el("h2"); h.appendChild(el("span","n","✓")); h.appendChild(document.createTextNode("Hearing checklist ")); const dv=el("span","dv","އަޑުއެހުމުގެ ލިސްޓު"); dv.lang="dv"; h.appendChild(dv); ck.appendChild(h);
  ck.appendChild(el("p","why","Each step the Act or the Regulation requires for this hearing. Steps the desk can see from your entries tick themselves; tick the others once done. "+st.filter(x=>x.ok).length+" of "+st.length+" done."));
  const ul=el("ul","checklist");
  st.forEach((x,i)=>{ const li=el("li",x.bad?"bad":x.ok?"ok":""); const lb=document.createElement("label"); const c=document.createElement("input"); c.type="checkbox"; c.checked=x.ok; c.disabled=x.auto!=null; c.onchange=()=>{ f.pchk=f.pchk||{}; f.pchk[i]=c.checked; save(); renderProcChecks(); renderNav(); };
    lb.appendChild(c); lb.appendChild(document.createTextNode(" "+x.t)); li.appendChild(lb); li.appendChild(el("span","cite"," "+x.cite.replace(/crpc\s*/g,"CrPC s.").replace(/reg\s*/g,"Reg. art. ")+(x.auto!=null?" · from your entries":""))); ul.appendChild(li); });
  ck.appendChild(ul);
}
function procMissing(f){ const s=procOf(f), p=f.p||{}; return s.need.filter(([k])=>!String(p[k]||"").trim()).map(([,m])=>m); }
function procWarnings(f){ const s=procOf(f), p=f.p||{}; const w=s.warn(p).slice(); procCheckState(f).forEach(x=>{ if(x.bad) w.push("Checklist: "+x.t+" ("+x.cite.replace(/crpc\s*/g,"CrPC s.").replace(/reg\s*/g,"Reg. art. ")+")."); }); return w; }
function procFilled(f,id){ const i=Number(id.slice(1))-1, b=procBoxes(f)[i]; if(!b) return false; const p=f.p||{}; return (b.fields||[]).some(fd=>!["sub","applicant","underOrder","counselAsk","confessed","force","consent","multi","claim","prohibited"].includes(fd.k) && String(fd.top?f[fd.top]:p[fd.k]||"").trim() && p[fd.k]!==false); }
function procLabelOf(f){ if(!isProc(f)) return ""; if(f.type==="order"){ const o=ORDER_SUBS[(f.p||{}).sub||"search"]; return o.en; } return procOf(f).en; }
function procDocTitle(f){ if(f.type==="order") return ORDER_SUBS[(f.p||{}).sub||"search"].dv; return procOf(f).doc; }
function procText(f){
  const s=procOf(f), p=f.p||{}, lines=["MATTER: "+procLabelOf(f)+" ("+procDocTitle(f)+")","Number: "+(f.caseNo||"[ނަންބަރު]")+"; date: "+(p.heardOn||"[ތާރީހު]")+"; magistrate: "+(p.judge||"[ފަނޑިޔާރުގެ ނަން]"),"Page footer: "+(f.courtFooter||FOOTER)];
  if(f.type==="order"){ const o=ORDER_SUBS[p.sub||"search"]; lines.push("ORDER TYPE: "+o.en+" = "+o.dv+". WHAT THIS ORDER MUST CONTAIN: "+o.contents); }
  procBoxes(f).forEach((b,i)=>{ lines.push("BOX P"+(i+1)+": "+b.n.toUpperCase()); (b.fields||[]).forEach(fd=>{ if(fd.top) return; let v=p[fd.k]; if(fd.t==="select"){ const o=fd.opts.find(x=>x[0]===String(v==null?fd.opts[0][0]:v)); v=o?o[1]:v; } if(fd.t==="check") v=v?"yes":"no"; if(String(v||"").trim()) lines.push("  "+fd.label+": "+v); }); });
  if(f.type==="remand"){ if(remandStart(p)) lines.push("WORKED OUT BY THE DESK: detention starts "+remandStart(p)+"; ends "+remandEnd(p)+"."); if(p.dob) lines.push("WORKED OUT BY THE DESK: age on the date of the order: "+ageOf(p.dob,p.heardOn||p.enteredAt)+" years; date of birth "+dvDate(new Date(Date.parse(p.dob)))+"."); lines.push("Nationality: "+(p.nationality||"ދިވެހިރާއްޖެ")+"; sex: "+(p.gender==="f"?"އަންހެން":"ފިރިހެން")); }
  const st=procCheckState(f); lines.push("HEARING STEPS (done = confirmed by the magistrate or shown by his entries):"); st.forEach(x=>lines.push("  ["+(x.ok?"done":x.bad?"NOT MET":"not confirmed")+"] "+x.t+" ("+x.cite+")"));
  lines.push("Voice: impersonal; the court refers to itself as ޝަރީއަތް or މި ކޯޓު; the judge is މެޖިސްޓްރޭޓް.");
  lines.push("Other notes: "+(f.notes||"-"));
  return lines.join("\n");
}
const RULES_PROC = [
"You draft orders and decisions of a magistrate of the "+COURT_DV+" (B. Eydhafushi Magistrate Court), Maldives, in criminal matters other than the trial itself: remand, bail, review of detention, court orders on application, habeas corpus and seized property. The governing laws: ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު) and ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު (ގަވާއިދު ނަންބަރު 2021-SC-REG-01); the Constitution for the rights engaged.",
"",
"NON-NEGOTIABLE",
"1. The magistrate decides; you only write up. Never add a finding, ground, period, condition, amount or order he did not give. Where a finding looks unsupported, still write it as given and add [ޔަގީންކުރައްވާ: what to check].",
"2. Nothing invented. Names, numbers, dates, times, places and facts only from the input; placeholders in square brackets where something is missing.",
"3. Each statutory requirement for this kind of order appears in the order itself, as the input lists it under WHAT THIS ORDER MUST CONTAIN or in these rules. A requirement with no input becomes a bracketed placeholder, never an invented value.",
"4. A step in HEARING STEPS marked NOT MET is not hidden: write the order as decided and add after the relevant passage [ޔަގީންކުރައްވާ: the step].",
"5. Formal written Dhivehi in the register of Maldives court orders, never colloquial; short numbered paragraphs; the operative order in numbered lines (1) (2) (3). Periods: 15 (ފަނަރަ) ދުވަސް; times: 14:30; money: 5,000.00ރ. (ފަސްހާސް ރުފިޔާ).",
"6. SPELLING (Dhivehi Academy 2024, the magistrate's standing rule): court words undotted: ދައުވާ، ގާނޫނު، ހުކުމް، ގަޒިއްޔާ، ތަހުގީގު، ހާޒިރު، މުއްދަތު، ފުރުސަތު، ސަބަބު، ތާރީހު، ހާލަތު، މައުލޫމާތު، ގަވާއިދު، އަމުރު. Keep ޚ ޣ ޝ (ޝަރީއަތް). Dots only where meaning would be confused, for Arabic personal names, titles of office and names of Allah. Never ޘ ޛ ޟ ޡ ޥ ޜ. Ordinal ވަނަ with a space after the number: 60 ވަނަ މާއްދާ.",
"7. CITATION: first mention with number: ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު), then ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު; ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު (ގަވާއިދު ނަންބަރު 2021-SC-REG-01), then by its name (never މި ގަވާއިދު). Sub-sections by their Thaana letters as in ACT TEXT. Cite only what governs the point; never a section number you were not given; quote only word for word from ACT TEXT.",
"8. FORMS: the Regulation prescribes forms (Schedules) for these orders. The desk does not hold them, so write an ordinary court order with the contents the law requires; do not claim to reproduce a Schedule.",
"9. No case law unless the magistrate supplied it in the notes."
].join("\n");
function procRules(f){ return RULES_PROC+"\n\nTHIS MATTER: "+procLabelOf(f)+". "+procOf(f).rules+standingText(); }
function procPlan(f){ if(procOf(f).planFn) return procOf(f).planFn(f); const t=procDocTitle(f); return procOf(f).plan.map(([k,h,d])=>({k,h,d:(k==="header"?d.replace("the title","the title "+t):d)})); }
function procLawRefs(f,k){ const s=procOf(f), refs=[], seen=new Set(); const add=(key,arr)=>arr.forEach(n=>{ const id=key+":"+n; if(!seen.has(id)&&lawSec(key,n)){ seen.add(id); refs.push([key,n]); } });
  Object.keys(s.laws).forEach(key=>add(key,s.laws[key]));
  if(f.type==="order"){ const o=ORDER_SUBS[(f.p||{}).sub||"search"]; add("crpc",o.crpc); add("reg",o.reg); }
  if(k==="order"||k==="all") add("crpc",[198,"198-3"]);
  lawNums(Object.values(f.p||{}).filter(v=>typeof v==="string").join(" . ")+" . "+(f.notes||"")).forEach(([key,n])=>add(key,[n]));
  return refs; }
function wireActs(root){
  (root||document).querySelectorAll("span.act").forEach(p=>{ if(p.dataset.wired) return; p.dataset.wired="1";
    p.setAttribute("role","button"); p.tabIndex=0; p.title="Read these sections of the law";
    const go=()=>{ lwLaw=p.dataset.law||"pc"; lwChap=""; lwShow=12;
      lwQ=p.dataset.q!=null ? p.dataset.q : p.textContent.replace(/\([^)]*\)/g,"").replace(/[–—]/g,"-").replace(/[^\d,-]/g," ").split(/[\s,]+/).filter(x=>/^\d/.test(x)).join(", ");
      $("lwQ").value=lwQ; show("act"); };
    p.onclick=go; p.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); go(); } }; });
}
/* the picker shown by New case */
function openTypePicker(){
  const pk=$("typePicker"); if(!pk) return; pk.textContent=""; pk.hidden=false;
  pk.appendChild(el("div","sub2","What kind of matter?"));
  const g=el("div","typegrid");
  PROC_ORDER.forEach(t=>{ const b=el("button","typebtn"); b.type="button"; const n=el("b",null,TYPE_LABEL(t)); b.appendChild(n); b.appendChild(el("span",null,t==="trial"?"Charges, plea, evidence, verdict and sentence: the judgement (CrPC ch. 13-22; Regulation ch. 10-14)":PROC[t].brief)); b.onclick=()=>{ pk.hidden=true; newCaseOf(t); }; g.appendChild(b); });
  pk.appendChild(g);
  pk.appendChild(btn("Cancel","ghost small",()=>{ pk.hidden=true; }));
}
function secFilled(id){
  const f=S.form;
  if(isProc(f)) return procFilled(f,id);
  if(id==="02") return f.charges.some(c=>(c.offence+c.art).trim()) || !!f.chargeFacts.trim();
  if(id==="06") return f.evidence.some(e=>(e.title+e.summary).trim());
  if(id==="08" && f.charges.some(c=>c.verdict)) return true;
  if(id==="07") return f.issues.some(x=>(x.q+x.finding).trim());
  if(id==="cl") return (f.cases||[]).length>0;
  const card=$(id==="cl"?"clCard":"sec-"+id); if(!card) return false;
  const skip={prosecutor:1,accused:1,victim:1,courtFooter:1,route:1,defenceKind:1,format:1,closingLine:1,voice:1};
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
let secMode="one"; try{ secMode = localStorage.getItem("cjd-secmode")==="all" ? "all" : "one"; }catch(e){}
function saveSecMode(){ try{ localStorage.setItem("cjd-secmode", secMode); }catch(e){} }
const secCard = id => $(id==="cl"?"clCard":"sec-"+id);
function applySecMode(){
  document.querySelectorAll("#view-in .card[id^='sec-']").forEach(c=>{ const id=c.id.slice(4); c.hidden = !SECS.some(s=>s[0]===id) || (secMode!=="all" && id!==curSec); });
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
    const b=document.createElement("button"); b.type="button"; b.className="btn small primary"; b.textContent = next ? next[1]+" →" : (isProc(S.form)?"Write the order →":"Next: precedents →");
    b.onclick = next ? ()=>goSec(next[0]) : isProc(S.form) ? ()=>create() : ()=>{ const m=missing(); if(m.length) goSec(secOf(m[0])||"01"); else { show("cl"); status("Case file complete. Next: find the precedents for your questions."); } };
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
const DVN = s => String(s).replace(/[ޢ]/g,"އ").replace(/[ޙ]/g,"ހ").replace(/[ޤ]/g,"ގ").replace(/[ޠ]/g,"ތ").replace(/[ޞޘ]/g,"ސ").replace(/[ޟޛޡޜ]/g,"ޒ").replace(/[ޥ]/g,"ވ");
const clHay = c => c._hay || (c._hay=DVN(c.cite+" "+c.no+" "+(c.parties||"")+" "+(c.t||[]).join(" ")+" "+(c.outcome||"")+" "+(c.question||"")+" "+(c.facts||"")+" "+(c.hn||[]).map(x=>x[1]).join(" ")).toLowerCase());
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
  terms=[...new Set((terms||[]).map(t=>DVN(String(t).toLowerCase().trim())).filter(t=>t.length>2))];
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
  return ["Kind of case: "+f.offenceKind,
    "Charges: "+f.charges.filter(c=>c.offence.trim()).map((c,i)=>(i+1)+". "+c.offence+" ("+(LAWOPTS.find(x=>x[0]===c.law)||["","another law"])[1]+" art. "+(c.art||"?")+(c.grade?", "+c.grade:"")+")").join("; "),
    "The State's case: "+(f.chargeFacts||"-"),"Plea: "+(f.plea||"-"),"Confession: "+(f.confession||"-"),
    "Defence: "+(DEFK[f.defenceKind]||"-")+": "+(f.defence||"-")].join("\n");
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
      "You help a magistrate of a Maldivian magistrate court find binding precedent in a library of notes on Supreme Court and High Court criminal judgments (most notes are the Dhivehi headnotes from saeedlex.com, some are in English). The case information may be in Dhivehi or English.\n"+
      "For EACH numbered question: (1) restate in one English sentence the precise LEGAL question the court must answer (the rule or doctrine in dispute, not the story); a pure question of fact that turns only on which witness or document is believed has no legal question beyond burden and weight of evidence, so say that. (2) give 10 to 16 English search terms, lower case, single words or two-word phrases, as they would appear in an English headnote on that legal question (doctrines, remedies, kinds of document or transaction, procedural steps); no party names, no generic words like 'case' or 'court'. Then add 8 to 12 Dhivehi search terms for the same legal question, single words or short phrases as they are written in Maldivian court judgments and headnotes (for example ހެކިބަސް, އިޢުތިރާފު, ބަންދު, ކުޑަކުއްޖާ, ޤާނޫނުއަސާސީ), in the same terms array. (3) pick up to 3 topics from: "+CL_TOPICS.join("; ")+".\n"+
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
          "THE TEST. A judgment is ON POINT only if the higher court decided the SAME legal question that the magistrate must decide (the same rule, doctrine or procedural point in dispute), in circumstances materially comparable, so that its ratio would bind or directly guide the answer here. Sharing a subject (both are theft cases, both mention a confession, both involve a child witness), a statute or a word is NOT enough. A general remark made in passing is not a ratio.\n"+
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
  $("precLib").textContent = clLoaded ? "Library: "+CASELAW.length+" criminal judgments ("+CASELAW.filter(c=>c.court==="SC").length+" Supreme Court, "+CASELAW.filter(c=>c.court==="HC").length+" High Court)"+(LIBMETA&&LIBMETA.checked?"; last checked against Saeed Lex "+LIBMETA.checked:"")+"." : "Loading the library…";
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
  $("libMeta").textContent = clLoaded ? CASELAW.length+" criminal judgments of the Supreme Court and the High Court, from saeedlex.com."+(LIBMETA&&LIBMETA.checked?" Last checked "+LIBMETA.checked+(LIBMETA.through?" (judgments to "+LIBMETA.through+")":"")+".":"")+" New judgments are added each week." : "Loading…";
  if(!clLoaded) return;
  const words=libQ.toLowerCase().split(/\s+/).filter(Boolean);
  let res=CASELAW.filter(c=>(!libCourt||c.court===libCourt) && words.every(w=>clHay(c).includes(DVN(w))));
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
fetch("caselaw.json").then(r=>r.ok?r.json():[]).catch(()=>[]).then(d=>{
  CASELAW=(Array.isArray(d)?d:[]).map(libNormalize).filter(Boolean); libSort(); clLoaded=true; renderPrec(); renderLib(); renderNav();
  libFromDb();
});
/* judgments added by the weekly Saeed Lex check live in the page's database and are merged over the published file */
async function libFromDb(){
  try{
    const db=await dbP; if(!db) return;
    const snap=await withTimeout(db.collection("library").get(),10000);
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



/* ---------- the law, word for word: act.json, published beside the page, holds the Penal Code, the Criminal Procedure Act, the Evidence Act and eight other Acts in full ---------- */
let LAW=null, lawLoaded=false, lawFailed=false, lwLaw="pc", lwChap="", lwQ="", lwShow=12, lawCorpus=null;
const lawOf=k=>LAW?(LAW.find(l=>l.key===k)||null):null;
const lawSec=(k,n)=>{ const l=lawOf(k); return l?(l.byN[String(n)]||null):null; };
const lawMark=p=>p[0]?"("+p[0]+") ":p[1]?(/^[ivx]+$/.test(p[1])?p[1]+". ":"("+p[1]+") "):"";
const lawNorm=s=>String(s||"").replace(/\((?:[ހ-ޥ]|\d{1,2}|[ivx]{1,4})\)/g,"").replace(/[^ހ-ޱA-Za-z0-9]/g,"");
const lawHay=s=>s._h||(s._h=lawNorm(s.h+" "+s.p.map(p=>p[3]).join(" ")));
function lawSecText(k,n,plain){
  const l=lawOf(k), s=lawSec(k,n); if(!s) return "";
  return l.dv+" ގެ "+(s.label||(s.n+" ވަނަ މާއްދާ"))+(s.h?" ("+s.h+")":"")+(s.partial&&!plain?" [only these paragraphs are supplied]":"")+"\n"+s.p.map(p=>"  ".repeat(p[2]||0)+lawMark(p)+p[3]).join("\n");
}
/* section numbers named in a piece of text, each given to the law named nearest before it (the Penal Code when none is named) */
const LAW_RE={
  crpc:/criminal procedure act|crpc|12\/2016|ޖިނާއީ އިޖުރާއަތު(?!ގެ ގަވާއިދު)/gi,
  reg:/regulation|reg\.|2021-SC-REG-01|ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު/gi,
  ea:/evidence act|11\/2022|ހެއްކާބެހޭ/gi,
  pc:/penal code|9\/2014|ގާނޫނުލްއުގޫބާތު|ޤާނޫނުލްޢުޤޫބާތު/gi,
  da:/drug act|17\/2011|މަސްތުވާތަކެއްޗާ/gi,
  soa:/sexual offences|17\/2014|ޖިންސީ ކުށު/gi,
  wa:/weapons act|17\/2010|ހަތިޔާރާއި/gi,
  aca:/corruption|2\/2000|ކުރަޕްޝަން/gi,
  ta:/terrorism|32\/2015|ޓެރަރިޒަމް/gi,
  ja:/judicature act|22\/2010|ކޯޓުތަކުގެ ގާނޫނު|ކޯޓުތަކުގެ ޤާނޫނު/gi,
  jda:/judges act|13\/2010|ފަނޑިޔާރުންގެ ގާނޫނު/gi,
  con:/constitution|ގާނޫނުއަސާސީ|ޤާނޫނުއަސާސީ/gi};
const LAW_OTHER=/contract act|interpretation act|4\/2011|family act|4\/2000|ޢާއިލާ|އާއިލާ/gi;
function lawNums(t){
  const out=[]; t=String(t||"");
  const last=(re,w)=>{ let i=-1, m; re.lastIndex=0; while((m=re.exec(w))) i=m.index; return i; };
  const keyAt=idx=>{ const w=t.slice(Math.max(0,idx-110),idx); let best="pc", bi=-1; Object.keys(LAW_RE).forEach(k=>{ const i=last(LAW_RE[k],w); if(i>bi){ bi=i; best=k; } }); return last(LAW_OTHER,w)>bi ? null : best; };
  const put=(idx,a,b)=>{ const key=keyAt(idx); if(!key) return;
    if(b!=null && b<a && b<10){ out.push([key,a+"-"+b]); return; }
    b=b==null?a:b; if(b<a||b-a>8) b=a; for(let i=a;i<=b;i++) out.push([key,i]); };
  let m; const r1=/\b(?:ss?\.|sections?|arts?\.|articles?)\s*(\d{1,4})(?:\s*[-–]\s*(\d{1,4}))?/gi;
  while((m=r1.exec(t))) put(m.index,Number(m[1]),m[2]!=null?Number(m[2]):null);
  const r2=/(\d{1,4})(?:-(\d))?\s*ވަނަ މާއްދާ/g;
  while((m=r2.exec(t))) put(m.index,Number(m[1]),m[2]!=null?Number(m[2]):null);
  return out;
}
const artBase = a => { const m=/^\s*(\d{1,4}(?:-\d)?)/.exec(String(a||"")); return m?m[1]:null; };
/* which provisions go with which part of the judgement ("all" for the outline and the review) */
function lawRefs(f,k,extra){
  if(isProc(f)) return procLawRefs(f,k);
  const all=k==="all", isQ=/^q\d+$/.test(k), refs=[], seen=new Set();
  const add=(key,arr)=>arr.forEach(n=>{ if(n==null) return; const id=key+":"+n; if(!seen.has(id)&&lawSec(key,n)){ seen.add(id); refs.push([key,n]); } });
  const chArt=c=>{ if(!c||c.law==="other") return; const b=artBase(c.art); if(!b) return; add(c.law,[b]); if(c.law==="pc"&&Number(b)>=211&&Number(b)<=216) add("pc",[210]); };
  if(all||k==="intro"||k==="sum") add("ja",[66,"sch5"]);
  if(all||k==="intro"||k==="sum"||k==="bg"||k==="why"||k==="verdict") f.charges.forEach(chArt);
  if(isQ){ const x=f.issues[Number(k.slice(1))]; if(x) chArt(f.charges[x.ci]); if(x&&x.ci<0) f.charges.forEach(chArt); }
  if(all||k==="ans"||k==="bg"){ if(String(f.pleaDeal||"").trim()) add("crpc",[104]); if(f.route!=="trial") add("crpc",[108,162]); }
  if(all||k==="ev"||k==="evalIntro"||k==="def"||k==="args"||isQ||k==="why"){
    add("pc",[15]); add("ea",[138]);
    if(k!=="ev") add("ea",[37,38,39,40,41]);
    const kinds=f.evidence.map(e=>e.kind).join(" ");
    if(/child/i.test(kinds)) add("ea",[50]); if(/outside court/i.test(kinds)) add("ea",[74]); if(/hearsay/i.test(kinds)) add("ea",[117,118,119]);
    if(/electronic/i.test(kinds)) add("ea",[64,65,66,67]); if(/expert/i.test(kinds)) add("ea",[122]);
  }
  if((all||k==="def"||k==="args"||isQ)&&f.defenceKind){ add("ea",[145]); lawNums("Penal Code s."+String(f.defenceArt||"").replace(/[^\d,\s–-]/g," ")).forEach(([key,n])=>add(key,[n])); }
  if(all||k==="verdict"||k==="why"||k==="concl"){ add("crpc",[154]); add("crpc",anyProved(f)?[156]:[155]); if(f.charges.some(c=>c.verdict==="notproved"||c.verdict==="noresp")) add("crpc",[155]); }
  if((all||k==="sent"||k==="hukum")&&anyProved(f)){
    add("pc",[1000,1001,1002,1003]);
    f.charges.filter(c=>c.verdict==="proved").forEach(c=>{ Object.keys(Object.assign({},c.agg,c.mit)).forEach(id=>add("pc",[id.slice(1,5)])); if(String(c.alt||"").trim()) add("pc",[1004,1005]); if(c.grade) add("pc",[90,91,92]); });
    if(f.charges.filter(c=>c.verdict==="proved").length>1) add("pc",[1006]);
    add("pc",[1200,1201]); add("crpc",[156,186]);
  }
  if(all||k==="meas"||k==="hukum"){ if(String(f.compensation||"").trim()) add("pc",[1007]); if(String(f.confiscation||"").trim()) add("pc",[1202]); if(String(f.compensation||f.confiscation||"").trim()) add("crpc",[156]); }
  if(all||k==="final"||k==="hukum") add("crpc",[198,"198-1","198-3"]);
  /* Criminal Trial Procedure Regulation 2021-SC-REG-01 */
  if(all||k==="header"||k==="intro") add("reg",[105,154]);
  if(all||k==="ans"||k==="bg"){ add("reg",[109,110,111,113]); if(String(f.pleaDeal||"").trim()) add("reg",[112]); if(f.route!=="trial") add("reg",[122,123]); if(f.route!=="expedited") add("reg",[116]); }
  if(all||k==="ev"||k==="evalIntro"){ add("reg",[125,126]); if(f.evidence.some(e=>/child/i.test(e.kind||""))) add("reg",[127]); }
  if(isQ&&f.evidence.some(e=>/child/i.test(e.kind||""))) add("reg",[127]);
  if(all||k==="verdict"||k==="concl") add("reg",[137,139]);
  if((all||k==="sent"||k==="hukum")&&anyProved(f)) add("reg",[138,140,141]);
  if(all||k==="final"||k==="hukum") add("reg",[142,168,169]);
  let scan="";
  if(isQ){ const i=Number(k.slice(1)), x=f.issues[i]; if(x) scan+=[x.q,x.finding,x.reasons].join(" "); const o=f.outline, it=o&&o.items&&o.items.find(y=>y.qi===i); if(it) scan+=" "+it.text; }
  if(all||isQ||k==="args"||k==="def"||k==="rewrite"||k==="why") scan+=" . "+[f.law,f.args,f.credibility,f.defence,f.notes,G.law].join(" . ");
  if(all||k==="sent") scan+=" . "+f.charges.map(c=>[c.adjWhy,c.departWhy].join(" ")).join(" . ");
  if(all&&f.outline&&f.outline.items) scan+=" . "+f.outline.items.map(x=>x.text).join(" . ");
  if(extra) scan+=" . "+extra;
  lawNums(scan).forEach(([key,n])=>add(key,[n]));
  return refs;
}
function lawText(f,k,extra){
  if(!lawLoaded) return "";
  /* the limit grows by the length of the articles charged, so that they always fit, however long (Penal Code s.246, 310,
     616). Claude takes at most 256 KB in one request and a Thaana letter is 2 bytes: a very large case keeps the plain
     limit instead of failing */
  const base=k==="all"?16000:9000;
  const charged=isProc(f)?0:[...new Set(f.charges.filter(c=>c.law!=="other").map(c=>c.law+":"+artBase(c.art)))].reduce((a,x)=>a+lawSecText(...x.split(":")).length,0);
  const size=new Blob([rulesFor(f),caseText(f),S.out&&S.out.dv?fullText(S.out.dv):""]).size;
  const cap=base+(size+2*(base+charged)+30000<262144?charged:0), parts=[]; let used=0;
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
  const nums=[]; for(const t of toks){ if(/^sch\d$/i.test(t)){ nums.push(t.toLowerCase()); continue; } const m=/^(\d{1,4})(?:[-–](\d{1,4}))?$/.exec(t); if(!m) return null; const a=Number(m[1]); if(m[2]&&Number(m[2])<a&&Number(m[2])<10){ nums.push(a+"-"+m[2]); continue; } const b=m[2]?Math.min(Number(m[2]),a+80):a; for(let i=a;i<=Math.max(a,b);i++) nums.push(String(i)); }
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
  const res=law.sections.filter(s=>(!lwChap||String(s.c)===lwChap) && (nums?nums.includes(String(s.n)):words.every(w=>lawHay(s).includes(w))));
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
fetch("act.json").then(r=>r.ok?r.json():null).catch(()=>null).then(d=>{
  if(!d||!Array.isArray(d.laws)){ lawFailed=true; renderLaw(); return; }
  LAW=d.laws.map(l=>{ l.byN={}; l.sections.forEach(s=>{ l.byN[String(s.n)]=s; }); return l; }); lawLoaded=true; renderLaw(); renderNav();
});
$("lwLaw").addEventListener("change",e=>{ lwLaw=e.target.value; lwChap=""; lwShow=12; renderLaw(); });
$("lwChap").addEventListener("change",e=>{ lwChap=e.target.value; lwShow=12; renderLaw(); });
$("lwQ").addEventListener("input",e=>{ lwQ=e.target.value.trim(); lwShow=12; renderLaw(); });
$("lwMore").onclick=()=>{ lwShow+=12; renderLaw(); };
/* the section labels on the case-file boxes open those sections here */
wireActs(document.getElementById("view-in"));

/* ---------- storage: cases and standing instructions in the magistrate's private space of this page's database ---------- */
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej({code:"timeout"}),ms))]);
const capP=name=>{ try{ return (window.__cdC&&window.__cdC.use) ? Promise.resolve(window.__cdC.use(name)).catch(()=>null) : Promise.resolve(null); }catch(e){ return Promise.resolve(null); } };
const dbP=capP("db"), userP=capP("user");
const LIB_KEY="cjd-cases", G_KEY="cjd-standing", OUT_KEY=id=>"cjd-out-"+id;
const ST={col:null,lib:{},ready:false,timer:null,dirty:false,last:0,q:Promise.resolve(),err:"",sig:{}};
const G={style:"",law:"",models:[]};
const newId=()=>"c"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const lsGet=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ if(v==null) localStorage.removeItem(k); else localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
function hasContent(){ const f=S.form; if(isProc(f)) return !!(S.out || String(f.caseNo||"").trim() || Object.values(f.p||{}).some(v=>typeof v==="string"&&v.trim()&&v!=="search")); return !!(S.out || [f.caseNo,f.offenceKind,f.chargeFacts,f.plea,f.defence,f.finalSentence].concat(f.charges.map(c=>c.offence)).some(v=>String(v||"").trim())); }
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
  const rec={kind:"case",id:S.id,caseNo:String(S.form.caseNo||"").trim(),claimType:isProc(S.form)?procLabelOf(S.form):String(S.form.offenceKind||"").trim(),summary:String(isProc(S.form)?[pv("subject")||pv("suspect")||pv("accused")||pv("detainee")||pv("owner"),pv("offence")].filter(Boolean).join(" · "):(S.form.chargeFacts||"")).trim().slice(0,180),updated:Date.now(),stage:stageOf(),form:clone(S.form)};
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
async function newCaseOf(t){ if(working||matching||outlining){ status("Stop the current step first.", true); return; } await pcFlush(); const b=clone(BLANK); b.type=t||"trial"; b.p={}; if(b.type==="order") b.p.sub="search"; loadCase(b,null,null,false); curSec=SECS[0][0]; applySecMode(); show("in"); status("New "+TYPE_LABEL(b.type).toLowerCase()+" matter. It saves by itself as you fill it in."); }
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
      const col=db.collection("data/users/"+uid+"/bench/crim");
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
      "You prepare a reasoning outline for a magistrate of the B. Eydhafushi Magistrate Court (Maldives) to correct and approve BEFORE his criminal judgement is written. You decide nothing: every finding is his. Work only from the case input; invent no fact, law or case.\n\n"+
      "For EACH question, in the order given, write in plain English:\n"+
      "- facts: the facts he found on this question, each tied to the specific evidence that supports it (name the evidence by its number in the EVIDENCE list), and the evidence he rejected and why.\n"+
      "- rule: the law that answers this question, set out fully. (a) The provisions in THE RULES that govern it: these are available to you, so name them wherever they apply (for example the elements of the offence under the Penal Code article charged, the burden on the State and the standard beyond reasonable doubt under Penal Code s.15 and Evidence Act s.138, the degree of the evidence under Evidence Act s.37-41, a confession under s.74, a child witness under s.50, a defence proved on the balance of probabilities under s.138(ނ)). (b) Law in LAW CONFIRMED BY THE MAGISTRATE and any statute he listed. (c) Every precedent listed under PRECEDENTS IN USE for this question, by court and case number, for what it HELD, and any statute its summary says the court applied. (d) If an Act plainly governs the subject but its section is not in any of these, name the Act and write [section to verify] instead of a number; never give a section number you were not given. Only if truly nothing applies write: No statute or precedent applies; reasoned on the evidence alone.\n"+
      "- application: how that rule applies to those facts, and the answer to each argument the losing party made on this point.\n"+
      "- answer: his finding, in one sentence.\n"+
      "- gaps: anything he should fix before writing: a finding or reason the listed evidence does not support, an argument raised and not answered, an element of the offence not covered by any finding, a confirmed precedent that does not actually fit. Empty string if none.\n"+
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
  if(["concl","args","def","why","verdict","sent","evalIntro"].includes(item.k)) return "\n\n=== REASONING OUTLINE APPROVED BY THE MAGISTRATE (stay consistent with it) ===\n"+o.items.map(fmt).filter(Boolean).join("\n\n");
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
      "You are the reviewing judge's clerk. Check this draft Maldivian "+(isProc(f)?"court order or decision in a criminal matter ("+procLabelOf(f)+")":"criminal judgement")+" (Dhivehi) against the magistrate's inputs. Report ONLY real defects; if there are none reply []. Be specific: name the part by its heading and quote the few words concerned.\n"+
      "Check, in this order:\n"+
      "1. precedent: each confirmed precedent is cited only in the part for its question, only for what it HELD, stated accurately (compare with HELD and with the court's own words if supplied), applied to the facts found, and quoted in quotation marks only where the court's own words were supplied. Any case cited that is not confirmed is a defect.\n"+
      "2. statute: each provision cited actually governs the point it is cited for; no provision is misdescribed against THE RULES or the confirmed law; no wording is put in quotation marks unless it is word for word in ACT TEXT or was supplied; a sub-section letter that differs from ACT TEXT is a defect.\n"+
      "3. finding: every finding, reason, fact, date, name and amount in the draft matches the inputs and the approved outline; nothing decided that the magistrate did not decide; no reasoning that contradicts his reasons.\n"+
      (isProc(f)?"4. sentence: the order made, its period, conditions, amounts and dates match the inputs exactly, and every item the law requires for this order is present.\n":"4. sentence: the verdict on each charge, the sentence on each, the guideline figures, the s.1006 total, the custody deducted, compensation and confiscation all match the VERDICT AND SENTENCING and ORDERS inputs exactly; every element of each offence proved is covered by a finding; the CrPC s.156(ށ) or s.155(ށ) items are all present.\n")+
      "5. unanswered: a question or party's point that the draft does not answer.\n"+
      "6. language: Dhivehi that is ungrammatical, misspelt, colloquial, or not in the formal register of Supreme Court judgments; repeated stock phrases; a sentence that is unclear.\n"+
      "Reply with only a JSON array: [{\"kind\":\"precedent|statute|finding|sentence|unanswered|language\",\"part\":\"heading of the part\",\"problem\":\"what is wrong\",\"fix\":\"what to change\"}]\n\n"+
      "=== THE RULES THE DRAFT WAS WRITTEN UNDER ===\n"+rulesFor(f)+lawText(f,"all",draft)+"\n\n=== INPUTS ===\n"+caseText(f)+
      (f.outline&&f.outline.approved?"\n\n=== APPROVED OUTLINE ===\n"+f.outline.items.map(x=>x.text).join("\n\n"):"")+"\n\n=== DRAFT ===\n"+draft,
      {modelTier:"complex",cache:false});
    const names={precedent:"Precedent",statute:"Statute",finding:"Finding",sentence:"Sentence",amount:"Amount",unanswered:"Unanswered point",language:"Language"};
    const A=mine(); if(A) (Array.isArray(r)?r:[]).forEach(x=>{ const k=String(x.kind||"").toLowerCase(); if(!x.problem) return;
      A.items.push({sev:["precedent","statute","finding","sentence","amount","unanswered"].includes(k)?"high":"check",kind:names[k]||"Point",part:String(x.part||""),text:String(x.problem),fix:String(x.fix||"")}); });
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
  in:["Case file","The boxes follow the stages of the Criminal Procedure Act (Law No. 12/2016). Your findings in box 07 and your verdict and sentence in box 08 are the judgement; the desk only writes them up."],
  cl:["Precedents","Matched to each question by the legal point decided and used automatically. Read and confirm each before you issue the judgement."],
  ol:["Reasoning","The reasoning for each question, for you to correct and approve before anything is written."],
  dv:["Judgement","Edit any part, ask for a change to one part, or read it through as a document."],
  pt:["Review","Every citation, section, finding and sentence in the draft, checked against what you gave."],
  lib:["Case-law library","Supreme Court and High Court criminal judgments."],
  act:["Laws","The Penal Code, the Criminal Procedure Act, the Evidence Act, eight other Acts and the Supreme Court’s Criminal Trial Procedure Regulation, word for word."],
  set:["Standing instructions","Your own corrections, kept and applied to every judgement the desk writes."]};
let curView="home";
function afterShow(v){
  curView=v; const t=TITLES[v]||["",""]; $("hTitle").textContent=t[0]; $("hSub").textContent=(v==="in"&&isProc(S.form))?procOf(S.form).brief+". Fill in the boxes, work through the hearing checklist, then write the order.":t[1];
  const inCase=!["home","lib","act","set"].includes(v);
  $("hCase").textContent = S.isExample ? "Fictional example" : (hasContent() ? caseTitle({caseNo:S.form.caseNo})+((isProc(S.form)?procLabelOf(S.form):S.form.offenceKind)?" · "+(isProc(S.form)?procLabelOf(S.form):S.form.offenceKind):"") : "New case");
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
  set("act",lawLoaded?String(LAW.reduce((n,l)=>n+l.sections.length,0)):"");
  set("set",(G.models.length||String(G.style||"").trim()||String(G.law||"").trim())?"Set":"","ok");
  const cb=$("createBtn"); if(cb && !working) cb.textContent = has ? (left>0?"Continue writing":"Write it again") : (isProc(f)?"Write the order":"Write the judgement");
  ["cl","ol"].forEach(t=>{ const x=$("tab-"+t); if(x) x.hidden=isProc(f); });
  paintSave();
}
const armedAt={};
function armed(key){ const now=Date.now(); if(armedAt[key] && now-armedAt[key]<10000){ armedAt[key]=0; return true; } armedAt[key]=now; return false; }
function preWrite(){
  const f=S.form; if(isProc(f)) return true;
  if(!(f.outline&&f.outline.approved) && !armed("ol")){ status("There is no approved reasoning outline. Open Reasoning to prepare one (recommended), or press Write again to write without it.", true); return false; }
  return true;
}
$("homeNew").onclick=openTypePicker;
$("typeSel").onchange=e=>{ const t=e.target.value; if(t===S.form.type) return; S.form.type=t; S.form.p=S.form.p||{}; if(t==="order"&&!S.form.p.sub) S.form.p.sub="search"; save(); loadForm(); curSec=SECS[0][0]; applySecMode(); renderNav(); afterShow("in"); status("Kind of matter changed to "+TYPE_LABEL(t)+". What you entered for the other kind is kept."); }; $("homeEx").onclick=exampleCase;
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
"You draft CRIMINAL judgements for a magistrate of the "+COURT_DV+" (B. Eydhafushi Magistrate Court), Maldives, in the standard of writing of current (2025-2026) Maldives Supreme Court judgements, adapted for a first-instance court that finds the facts and passes sentence. The governing laws: ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު) for procedure and for what the judgement must contain; ގާނޫނު ނަންބަރު 9/2014 (ދިވެހިރާއްޖޭގެ ގާނޫނުލްއުގޫބާތު) for the offence, its elements, the defences and sentencing; ގާނޫނު ނަންބަރު 11/2022 (ހެއްކާބެހޭ ގާނޫނު) for admissibility, weight and the standard of proof. After the first mention use the short name (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު / ގާނޫނުލްއުގޫބާތު / ހެއްކާބެހޭ ގާނޫނު).",
"",
"NON-NEGOTIABLE",
"1. The magistrate decides; you only write up. Never add a finding, a verdict, a sentence, an order or an amount that he did not give. If a finding seems unsupported by the evidence listed, still write it as given, and add after it the mark [ޔަގީންކުރައްވާ: what to check].",
"2. Nothing invented. Facts, dates, times, places, names, quantities and witnesses come only from the input. Witnesses by role (ދައުލަތުން ހާޒިރުކުރި ފުރަތަމަ ހެކިވެރިޔާ, ތަހުގީގުކުރި ފުލުހުގެ އޮފިސަރު) unless a name is given. Use the placeholders given for the parties.",
"3. Each charge separately. Decide each charge on its own evidence, element by element, and state the verdict on each (ސާބިތުވޭ / ސާބިތުނުވޭ). A charge not proved beyond reasonable doubt is not proved: the accused is presumed innocent until proved guilty (ގާނޫނުއަސާސީގެ 51 ވަނަ މާއްދާގެ (ހ) [ޔަގީންކުރައްވާ: އަކުރު]) and every element must be proved beyond reasonable doubt (ގާނޫނުލްއުގޫބާތުގެ 15 ވަނަ މާއްދާގެ (ހ); ހެއްކާބެހޭ ގާނޫނުގެ 138 ވަނަ މާއްދާގެ (ހ) އަދި (ށ)). The State carries that burden; a defence raised by the accused is proved on the balance of probabilities (ހެއްކާބެހޭ ގާނޫނުގެ 138 ވަނަ މާއްދާގެ (ނ)); once raised, the State must disprove a general defence beyond reasonable doubt unless the law says otherwise (ގާނޫނުލްއުގޫބާތުގެ 15 ވަނަ މާއްދާގެ (ށ)).",
"4. The sentence is the magistrate's. The SENTENCING lines in the input give the guideline worked out by the desk from the Penal Code table (s.1002) and the factors he ticked. Write the reasoning for exactly those factors, the guideline cell and his sentence; never add a factor he did not tick, never change his sentence, never compute a different figure. If he departs from the guideline by two steps or more, his reasons must be stated (s.1003(ށ)).",
"5. Full-length reasoned judgement in formal written Dhivehi (endings -އެވެ, -ކަމަށެވެ, -ފައިވެއެވެ, -ކުރެވެއެވެ), in the register of the Supreme Court judgements, never colloquial. Correct Thaana spelling and fili.",
"6. SPELLING (Dhivehi Academy 2024, the magistrate's standing rule): court words undotted: ދައުވާ، ގާނޫނު، ހުކުމް، ގަޒިއްޔާ، ތައާރަފު، ހުލާސާ، ދިފާއު، ހައްގު، ގަބޫލު، ތަހުގީގު، އުސޫލު، ގަވާއިދު، މައުލޫމާތު، ފުރުސަތު، ތާރީހު، ހާޒިރު، ހާލަތު. Keep ޚ ޣ ޝ (ޝަރީއަތް، ޚިޔާލު، ޝަރުއީ). Dots only where meaning would be confused (ޢަމަލު deed vs އަމަލު), for Arabic personal names, titles of office (ޤާޟީ) and names of Allah (ﷲ). Never ޘ ޛ ޟ ޡ ޥ ޜ. Ordinal ވަނަ written with a space after the number: 58 ވަނަ މާއްދާ. Words written separately by default; join the verb suffixes (ކުރުން، ވުން، ލުން), particles (އަށް، އިން، އާއި، ގެ، އެވެ) and plurals (ތައް).",
"",
"CRIMINAL PROCEDURE ACT 12/2016: WHAT THE JUDGEMENT MUST SHOW",
"- s.156(ހ)-(ށ) on a conviction, state: (1) what the court notes about how the offence was committed, having regard to the evidence of both sides; (2) if a defence was raised, why the accused failed to prove it; (3) what the court weighed in finding the charge proved and its reasons; (4) any confession by the accused; (5) the sentence; (6) how the basic sentencing standard was applied; (7) any plea agreement with the Prosecutor General under s.104 that the court accepted; (8) any reduction of sentence under such an agreement; (9) compensation to the victim, how it is paid and the amount; (10) any order that money or property be taken by the State.",
"- s.155(ށ) on an acquittal, state: (1) what the court notes about how the alleged offence happened, having regard to the evidence of both sides; (2) what it weighed and why the charge is not proved; (3) if the accused is found not criminally responsible, that the defence he raised was proved.",
"- s.156(ނ)-(ރ): the judgement is pronounced orally and written word for word as pronounced; the judge signs it then. s.186: time in custody before judgement is deducted from a sentence of imprisonment unless a law says otherwise: state the period and that it is deducted. s.180-181: the case completion report (ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު).",
"- APPEAL (s.198 and s.198-3): a judgement may be appealed to the High Court within 60 (ފަސްދޮޅަސް) days of the date of judgement; if the case completion report has not been delivered within that time, time runs from the date it is delivered (s.198-3(ހ),(ށ)). Orders and decisions before trial: 10 (ދިހައެއް) days (s.198-3(ޅ)). An appeal does not suspend the sentence (s.198-1(ހ)); a stay must be applied for separately (s.198-1(ށ)).",
"- Course of the case: s.81-93 charge sheet; preliminary hearing and the plea (the accused admits or denies each charge); s.104 plea agreement; confession in court and expedited trial; s.129-137 disclosure and pre-trial matters; s.138-152 trial: the State's evidence, cross-examination, the defence case, closing statements; s.154 decision. Record each stage that happened, on the input only.",
"",
"CRIMINAL TRIAL PROCEDURE REGULATION (Supreme Court, 2021-SC-REG-01, in force 15 June 2021), cite as: ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު (ގަވާއިދު ނަންބަރު 2021-SC-REG-01) at first mention; afterwards ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު (never މި ގަވާއިދު, which would mean the regulation itself). Record the stages as it lays them down, on the input only:",
"- Preliminary hearing (art. 109-116): the judge confirmed the accused had the papers, dealt with counsel and an interpreter, explained the rights in CrPC s.107(ނ) (signed on Schedule 32), the State introduced itself and explained the charge and, if asked, its elements, and the accused answered. A confession is accepted only after the judge questions the accused and is satisfied it is free of coercion, influence or threat, of sound mind and by choice, and true (art. 111(ހ)); the case then goes to expedited trial (art. 111(ނ), 122-123). A plea agreement with the PG is decided at the preliminary hearing (art. 112). On a denial: disclosure, pre-trial submissions (art. 113-119), case to answer (art. 116, reasons in the report).",
"- Trial (art. 125): State's opening statement, defence opening, State's evidence and witnesses, defence evidence and witnesses, court experts, submissions on the evidence (State first), closing statements (State first), hearings declared closed. Witness oath (art. 126). A child's evidence is taken by the judge in a video-recorded interview outside the court (art. 127).",
"- Judgement (art. 137-142): held within 30 days of the close of hearings; one of three outcomes (not proved / not criminally responsible / proved); the State is heard on sentence first, then the accused (art. 138); judgement pronounced orally, written word for word and signed at once, after the case report with the CrPC s.154-156 information is prepared, and handed to both parties that day (art. 139); custody deducted after the sentence is set, on the PG's record of custody (art. 140); the accused is told of the right of appeal and its time limit (art. 142). An included offence under CrPC s.87 needs the reasons in the report (art. 136(ނ)).",
"- Case report contents (art. 154(ހ)): report number, case number, file number, type of case, dates filed and decided (Hijri and Gregorian), prosecuting party, charge form number, prosecution's reference number, law-enforcement reference number, prosecution counsel, accused's counsel, the accused's identifying details, counsel's identifying details, investigating agency's reference, summary of the charge, the documents in the case, points noted, the judgement; signed by the judge and sealed (art. 154(ށ)).",
"- Appeal (art. 168-169): to the High Court within 60 days of the judgement, on Schedule 45, filed at the court that decided the case; under art. 169 official holidays are not counted. Where the Regulation and CrPC s.198-3 (added to the Act by amendment) differ, for example on appeals against orders (the Act: 10 days, and 10 working days for the State; the Regulation: 10 days, and 48 hours for the State), the Act prevails. Do not add the holiday rule to the appeal paragraph unless the magistrate asks for it.",
"",
"EVIDENCE ACT 11/2022",
"- Kinds and degrees of evidence (s.37-41): first-degree evidence proves the fact directly; second-degree evidence supports it and cannot by itself convict where the law requires first-degree evidence. A child's testimony is not first-degree evidence (s.50) and needs support. A confession out of court (s.74) is admissible only if made voluntarily, in the presence of a lawyer or after the right to one was waived, as the Act requires [ޔަގީންކުރައްވާ: ހުށަހެޅިފައިވާ އިއުތިރާފުގެ ގާނޫނީ ހަމަތައް]. Electronic evidence s.64-67; material and forensic evidence s.86-92; expert opinion s.122; hearsay s.117-119.",
"- Weighing: internal and external consistency, material versus minor inconsistencies, corroboration (ގަރީނާ), the witness's interest or relationship, opportunity to observe, demeanour only with care, the chain of custody of material evidence, and whether the defence version raises a reasonable doubt. Say which evidence is accepted, which is rejected, and why.",
"- Ḥadd offences: proof as the Evidence Act and Shari'ah require (s.140) [ޔަގީންކުރައްވާ: ހައްދުގެ ހެކީގެ ނިޞާބު].",
"",
"PENAL CODE 9/2014",
"- Elements (ރުކުން): the conduct, the circumstances, the result where the offence requires one, and the culpability (s.20-24: purpose, knowledge, recklessness, negligence; s.30 causation). Decide each element in turn.",
"- Defences: chapter 40 justification (necessity, self-defence, defence of others or property, lawful authority), chapter 50 excuses (duress, mistake, immaturity s.53, mental disease s.55-56, involuntary intoxication), chapter 60 non-exculpatory defences. Decide every defence the accused raised, and any the evidence plainly raises.",
"- Grades (s.90-91) and penalties (s.92-93): F1 25 years, F2 15, F3 8, F4 4, F5 2 years; M1 1 year, M2 6 months, M3 3 months; fines in s.92-93. Grade words in Dhivehi: ޖިނާޔަތުގެ 1 ވަނަ ދަރަޖައިގެ ކުށް ... ޖުނަހްގެ 3 ވަނަ ދަރަޖައިގެ ކުށް.",
"- Sentencing: the basic standard (s.1000-1002): the baseline sentence for the grade, moved one step at a time by the aggravating factors (s.1101 higher culpability; s.1102 serious harm; s.1103 cruelty; s.1104(ހ) prior record; s.1104(ށ) repeat within 2 years; s.1105 refusal to compensate) and the mitigating factors (s.1104(ރ) out of character; s.1106(ހ) remorse and confession before charge; s.1106(ށ) confession before trial; s.1107 cooperation, only on the State's request; s.1108-1109 a defence nearly made out; s.1110 extreme disturbance). s.1003: the court need not impose the guideline, but a sentence two steps or more above or below it needs reasons in the judgement, and opens an appeal. s.1006: several offences: the most serious in full, the next one half, then one quarter, one eighth, served consecutively. s.1200: no sentence above the maximum, and never no sentence at all. s.1201(ށ): at least one quarter in prison for F1 and F2 offences and for homicide. s.1004-1005 alternatives (suspended sentence, house detention, community service, programmes); s.1007 compensation; s.1202 confiscation.",
"",
"PARTIES: the prosecution is ދައުލަތް (ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް) / ދައުވާކުރާ ފަރާތް; the accused is ދައުވާ ލިބޭ ފަރާތް (two words) or ދައުވާ ލިބޭ މީހާ; the victim is ކުށުގެ އަނިޔާ ލިބުނު ފަރާތް. Define each at first mention: (މީގެ ފަހުން \"ދައުވާ ލިބޭ ފަރާތް\" ކަމަށް ބުނެފައިވާ ފަރާތް). The court refers to itself as ޝަރީއަތް (ޝަރީއަތަށް ފާހަގަކުރެވެއެވެ / ޝަރީއަތަށް ސާބިތުވެއެވެ / ޝަރީއަތަށް ފެނެއެވެ), and as މި ކޯޓު only in the jurisdiction sentence. The judge is މެޖިސްޓްރޭޓް.",
"",
"PHRASES from the Supreme Court and the Eydhafushi Magistrate Court (use and vary, never repeat the same opening twice in a row): މިއީ، [ދައުވާ ލިބޭ ފަރާތް] ގެ މައްޗަށް، ... ކުށުގެ ދައުވާ ދައުލަތުން އުފުލާފައިވާ މައްސަލައެކެވެ. / ދައުވާގައި ބުނެފައިވަނީ، ...ކަމަށާއި، ...ކަމަށެވެ. / ދައުވާ ލިބޭ ފަރާތުން ދައުވާއަށް ޖަވާބުދެމުން ބުނެފައިވަނީ، ...ކަމަށެވެ. / ...ކުށަށް ދައުވާ ލިބޭ ފަރާތް އިންކާރުކޮށްފައިވެއެވެ. / ...ކުށަށް ދައުވާ ލިބޭ ފަރާތް ޝަރީއަތުގެ މަޖިލީހުގައި އިއުތިރާފުވެފައިވެއެވެ. / ދައުލަތުން ހާޒިރުކުރި ހެކިވެރިޔާ ޝަރީއަތުގެ މަޖިލީހުގައި ދީފައިވާ ހެކިބަހުގައި ބުނެފައިވަނީ، ... / ...ކަން ފާހަގަކުރެވެއެވެ. / ...ކަމަށް ގަބޫލުކުރެވެއެވެ. / ...ހެކިބަހަށް ބަރޯސާވެވޭނެ ހަމައެއް ނެތެވެ. / ...ގެ ސަބަބުން ދައުވާ ލިބޭ ފަރާތުގެ ދިފާއު ގަބޫލުކުރެވޭ މިންވަރަށް ސާބިތުވެފައި ނުވެއެވެ. / ...ކަން އެކަށީގެންވާ މިންވަރެއްގެ ޝައްކެއްނެތި ސާބިތުވެއެވެ. / ...ކަމަށް ޝަރީއަތަށް ސާބިތުނުވެއެވެ. / ޖުމްލަކޮށް ބަލާއިރު، ... / ކަންމިހެން އޮތުމުން، ... / އެހެންކަމުން، ... / quoting a law: [ގާނޫނު] ގެ X ވަނަ މާއްދާގެ (ހ) ގައިވަނީ؛ \"...\" މިފަދައިންނެވެ. Quote a section's wording ONLY word for word from ACT TEXT or wording the magistrate supplied; otherwise paraphrase it.",
"",
"CITATION AND NUMBERS: first mention with number (ގާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު)), then the short name. Sub-sections by their Thaana letters exactly as the Act letters them, (ހ) (ށ) (ނ) (ރ) (ބ) (ޅ) (ކ) (އ) (ވ) (މ); numbered items as in the Act: 156 ވަނަ މާއްދާގެ (ށ) ގެ (9) ވަނަ ނަންބަރު. Where these rules write a Latin letter it stands for (a)=(ހ), (b)=(ށ), (n)=(ނ), (r)=(ރ); take the letter from ACT TEXT where it is supplied. Periods of time: 4 (ހަތަރެއް) މަސް އަދި 24 (ސައުވީސް) ދުވަސް; 1 (އެކެއް) އަހަރު. Money: 3,000.00ރ. (ތިންހާސް ރުފިޔާ). Gregorian dates in the body: 14 ޖޫން 2026. Punctuation ، ؛ ؟ . Paragraphs numbered 1. 2. 3. continuously through the whole judgement; sub-points 8.1; lists (ހ) (ށ). No markdown.",
"",
"FOOTNOTES (Eydhafushi practice): each piece of evidence, document or statement relied on is referenced by a superscript footnote marker (¹ ² ³ …) at the end of the sentence that relies on it; the footnotes for a part come after a line of underscores (________) at the end of that part, one per line: ¹ [the reference given for that evidence in the input]. Number them continuously through the judgement. ID card numbers and counsel go in footnotes at first mention.",
"",
"PRECEDENT (Supreme Court and High Court of the Maldives). The judgments listed under PRECEDENTS IN USE were matched to each question by the legal point decided. Use every one of them in the part for its question. One marked READ AND CONFIRMED has been checked by the magistrate against the judgment; one marked NOT YET READ comes from a summary: paraphrase it closely, never quote it, and add the mark given for it after its first citation.",
"- Cite ONLY those judgments. Never cite, name or allude to any other case, and never write that the higher courts have held something without one of them. Where none is listed for a question, decide it on the statute and the evidence and cite no case.",
"- Cite each ONLY in the part deciding its question, and ONLY for what it HELD. First citation: [parties exactly as given] ([neutral citation], [case number]) ގަޒިއްޔާގެ [paragraph] ވަނަ ޕެރެގްރާފުގައި ދިވެހިރާއްޖޭގެ ސުޕްރީމް ކޯޓުން / ދިވެހިރާއްޖޭގެ ހައިކޯޓުން ...; later: the neutral citation or case number alone. Quote the court's words only where they are supplied. Then APPLY it in one or two sentences to the facts found. The magistrate court follows the higher courts (Constitution art. 143(d) [Thaana (ރ)]).",
"",
"STATUTES. Cite a provision only where it governs the point being decided. Never give a section number you were not given; if an Act governs the point but its section is not supplied, name the Act and write [ޔަގީންކުރައްވާ: މާއްދާ]. Other laws, cite in Dhivehi as: ގާނޫނު ނަންބަރު 17/2011 (މަސްތުވާތަކެއްޗާބެހޭ ގާނޫނު); ގާނޫނު ނަންބަރު 17/2014 (ޖިންސީ ކުށުގެ ގާނޫނު); ގާނޫނު ނަންބަރު 17/2010 (ހަތިޔާރާއި ހަތިޔާރުގެ ގޮތުގައި ބޭނުންކުރެވޭނެ ތަކެތީގެ ގާނޫނު); ގާނޫނު ނަންބަރު 2/2000 (ކުރަޕްޝަން ހުއްޓުވުމާއި މަނާކުރުމުގެ ގާނޫނު); ގާނޫނު ނަންބަރު 22/2010 (ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ގާނޫނު) for jurisdiction (Schedule 5 as replaced by Law 27/2026 from 21 December 2026: magistrate courts cannot hear intentional murder, drug trafficking that carries the death penalty, theft, embezzlement, fraud or robbery of MVR 1,000,000 or more, counterfeit notes and coins, terrorism, rape by force, or cases of MVR 10,000,000 or more).",
"",
"SHARI'AH: statutes first; add a verse or maxim only where it bears on a question and say why; cite as: ...ކަން، ކީރިތި ގުރުއާނުގެ [Arabic with harakat] ﴿سورة: رقم﴾ މި ވަހީ ބަސްފުޅުން އެނގެއެވެ. (މާނައަކީ: ...) [ޔަގީންކުރައްވާ: އާޔަތުގެ ނައްސާއި މާނަ]. Allowed verses: 4:58 وَإِذَا حَكَمْتُم بَيْنَ النَّاسِ أَن تَحْكُمُوا بِالْعَدْلِ ; 49:6 إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا ; 6:164 وَلَا تَزِرُ وَازِرَةٌ وِزْرَ أُخْرَىٰ ; 2:283 وَلَا تَكْتُمُوا الشَّهَادَةَ ; 65:2 وَأَشْهِدُوا ذَوَيْ عَدْلٍ مِّنكُمْ ; 5:8 وَلَا يَجْرِمَنَّكُمْ شَنَآنُ قَوْمٍ عَلَىٰ أَلَّا تَعْدِلُوا. Maxims (call them ޝަރުއީ ގާއިދާ, never hadith unless sure): الأصل براءة الذمة ; اليقين لا يزول بالشك ; البينة على المدعي واليمين على من أنكر ; ادرءوا الحدود بالشبهات (call it a well-known principle; [ޔަގީންކުރައްވާ: މަސްދަރު])."
].join("\n");

const RULES_T12 = [
"",
"FORMAT: THE MAGISTRATE'S 12-PART FORMAT (his template ‘މައްސަލަ ނިމުނު ގޮތުގެ ލިޔުމުގައި ހިމެނޭ ބައިތައް’). These headings, exactly, in this order, each on its own line, with no numbers in the heading: ދައުވާގެ ހުލާސާ; ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް; ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން; ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން; ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް; ނިންމުމަށް ވާސިލްވި ސަބަބު; ހުކުމް; ކަނޑައެޅި އަދަބު; ފިޔަވަޅު އެޅުން; ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް; ފިޔަވަޅުތަކުގެ މުރާޖާ; ފަހު ނިންމުން. A part with nothing to say on the input (for example no measures ordered) is left out by the desk, not written as empty.",
"- HEADER (cover and parties, plain lines, in this order): [ރަސްމީ ނިޝާން] / މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު / the case number / the court register number in square brackets with spaces, e.g. [ 12-2026 ] / ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު / ރިޕޯޓު ނަންބަރު: [as given] / ދައުލަތް ވ. [ދައުވާ ލިބޭ ފަރާތް] / މައްސަލައިގެ ބާވަތް / [the offence in a word or two, e.g. ޖެހުމާއި ވައްކަން] / މައްސަލަ ބެލި ފަނޑިޔާރު / ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓުގެ މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / blank line / three dates, each as three lines (label, Hijri, Gregorian): ހުށަހެޅުނު ތާރީހު; ބަލައިގަތް ތާރީހު; ނިމުނު ތާރީހު / then, one per line with a colon, the numbers the Regulation (art. 154(ހ)) requires: ފައިލު ނަންބަރު: / ދައުވާ ފޯމު ނަންބަރު: / ދައުވާކުރާ ފަރާތުގެ ރެފަރެންސް ނަންބަރު: / ތަހުގީގުކުރި ފަރާތުގެ ރެފަރެންސް ނަންބަރު: (the value given, or the bracketed placeholder) / [ކޯޓުގެ ސިއްކަ] / a line ===== (new page) / ދައުވާކުރާ ފަރާތް / ދައުލަތް (ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް) / ދައުވާ ލިބޭ ފަރާތް / [name] / [address] / blank line / the catchwords line (e.g. ޖިނާއީ - ޖެހުން - ވައްކަން - އަދަބު ކަނޑައެޅުން.) / a line ===== (new page) / بسم الله الرحمن الرحيم / ދައުލަތް ވ. [ދައުވާ ލިބޭ ފަރާތް] / blank line / the page frame in square brackets on two lines: [ކޮންމެ ސަފްހާއެއްގެ މަތީގައި: ވާތްފަރާތުގައި [case number]، ކަނާތްފަރާތުގައި ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު] and [ކޮންމެ ސަފްހާއެއްގެ ތިރީގައި: [the page footer from the input] / ސަފްހާ: [Y] ގެ [X]]. Never compute a Hijri date; write [ހިޖުރީ ތާރީހު] unless given.",
"- ދައުވާގެ ހުލާސާ: opens with the paragraph defining the parties and the case (މިއީ، ... ދައުލަތުން އުފުލާފައިވާ މައްސަލައެކެވެ.), the case number and the date filed, a short jurisdiction sentence (Judicature Act Schedule 5) where it matters; then each charge in its own paragraph: the offence, the article and law, its grade, the particulars (date, time, place, conduct) as the charge sheet states them; then the State's case in brief.",
"- ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް: the preliminary hearing; the accused's answer to EACH charge (admitted / denied), any confession in court and how the court satisfied itself that it was voluntary and understood, any plea agreement (s.104), the route taken (full trial or expedited), pre-trial rulings, counsel or the right to counsel explained.",
"- ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން: the evidence in the order produced, by party, neutrally: each witness's testimony in chief, cross-examination and re-examination in its own paragraph; each document or exhibit and what it shows; footnote references. Do NOT weigh it here.",
"- ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން: each point of the defence and each other point the parties raised (OTHER POINTS), stated, then answered with reasons: accepted or rejected and why. A defence under the Penal Code is decided here on the balance of probabilities (Evidence Act s.138(ނ)). If no defence was raised, one paragraph saying the accused raised none and why none arises on the evidence.",
"- ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް: first an introductory portion (burden and standard of proof, the elements of each offence charged, the degree of each piece of evidence), then ONE portion PER QUESTION, each opening with a short Dhivehi subheading worded after the question: the evidence weighed (consistency, corroboration, degree, admissibility, credibility), the facts found and the rule applied, ending with one sentence answering the question.",
"- ނިންމުމަށް ވާސިލްވި ސަބަބު: draw the answers together charge by charge: which elements are proved beyond reasonable doubt and on which evidence, or which element fails and why.",
"- ހުކުމް: the verdict on each charge, one numbered paragraph each: ...ކުށުގެ ދައުވާ، [ދައުވާ ލިބޭ ފަރާތް] ގެ މައްޗަށް އެކަށީގެންވާ މިންވަރެއްގެ ޝައްކެއްނެތި ސާބިތުވާތީ، ... ކުށުގެ ކުށްވެރިއަކަށް ހެދުމަށް ... / ... ސާބިތުނުވާތީ، އެ ދައުވާއިން ބަރީއަކުރުމަށް ... (s.155-156).",
"- ކަނޑައެޅި އަދަބު (only if a charge is proved): for each charge proved: the grade, the baseline under s.1002, each aggravating and mitigating factor the magistrate ticked with the fact that makes it out, the guideline cell; his sentence and, if it departs two steps or more, his reasons (s.1003(ށ)); any alternative under s.1004-1005; for several charges the s.1006 calculation and the total, served consecutively; s.1201(ށ) where it applies; the custody period deducted under CrPC s.186; then the sentence in one sentence in words and figures (… ޖަލަށް ލުމަށް ހުކުމް ކުރަމެވެ.).",
"- ފިޔަވަޅު އެޅުން (only if given): compensation to the victim with the amount and how it is paid (s.156(ށ)(9); Penal Code s.1007), confiscation or forfeiture to the State (s.156(ށ)(10); s.1202), and other orders.",
"- ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް (only if given): conditions, programmes, community service, supervision, and who carries them out.",
"- ފިޔަވަޅުތަކުގެ މުރާޖާ (only if given): when and by whom the measures are reviewed, and what happens on breach.",
"- ފަހު ނިންމުން: one short numbered paragraph closing the case; then the APPEAL paragraph, numbered, worded: މި ހުކުމާމެދު ހިތްހަމަނުޖެހޭ ފަރާތަކަށް، ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނުގެ 198-3 ވަނަ މާއްދާގެ (ހ) ގައިވާ ގޮތުގެމަތިން، މި ހުކުމް ކުރި ތާރީހުން ފެށިގެން 60 (ފަސްދޮޅަސް) ދުވަހުގެ ތެރޭގައި ދިވެހިރާއްޖޭގެ ހައިކޯޓަށް އިސްތިއުނާފުކުރުމުގެ ފުރުސަތު ހުޅުވިފައިވެއެވެ. އަދި އެ މުއްދަތުގެ ތެރޭގައި ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ހަވާލުކޮށްފައި ނުވާނަމަ، އިސްތިއުނާފުކުރުމުގެ މުއްދަތު ގުނަން ފަށާނީ ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ހަވާލުކުރާ ތާރީހުން ފެށިގެންނެވެ. (ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނުގެ 198-3 ވަނަ މާއްދާ؛ ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދުގެ 168 ވަނަ މާއްދާގެ (ހ) އަދި 169 ވަނަ މާއްދާގެ (ހ)) — write the citation as a footnote, not in brackets in the text. (where the accused had no lawyer, add that this was explained to him in court). Then the closing line given, then: ހުކުމް ކުރި ތާރީހު: [Hijri] / [Gregorian]; then: މި ޝަރީއަތް ބެލި ފަނޑިޔާރު / ސޮއި: ______ / މެޖިސްޓްރޭޓް [ފަނޑިޔާރުގެ ނަން] / [ކޯޓުގެ ސިއްކަ].",
"- ANNEX (after the signature): heading ޝަރީއަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް, then these subheadings, each ending with a colon, one line per item beginning with •: ދައުލަތުން ހުށަހެޅި ލިޔެކިޔުންތައް: / ދައުވާ ލިބޭ ފަރާތުން ހުށަހެޅި ލިޔެކިޔުންތައް: / ހެކިންގެ ބަޔާންތައް: (leave out a subheading with nothing under it). Each item names the document or statement, who made it, its date and its reference. No paragraph numbers and no footnotes in the annex."
].join("\n");

const RULES_SC = [
"",
"FORMAT: SUPREME COURT LAYOUT. Headings, only these, each on its own line: ތައާރަފު; މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް (the charges, the plea, the course of the trial; ends with the paragraph listing every question as (ހ) ...ތޯ؟ (ށ) ...ތޯ؟); ދެފަރާތުން ހުށަހެޅި ހެކި (burden and standard, then the evidence by party, neutrally); one heading PER QUESTION worded after the question (the evidence weighed, the facts found, the law, the answer); އަދަބު ކަނޑައެޅުން (only if a charge is proved, as under ކަނޑައެޅި އަދަބު above in substance: grade, baseline, factors, guideline, his sentence, departure reasons, s.1006, s.186); މައްސަލަ ނިންމަން ފެންނަ ގޮތް (one paragraph); ހުކުމް. No footnotes: references in brackets in the text.",
"- HEADER BLOCK (plain lines): court name; ގަޒިއްޔާ ނަންބަރު: ...; ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު; ދައުލަތް ވ. [ދައުވާ ލިބޭ ފަރާތް]; ފަނޑިޔާރު: [ފަނޑިޔާރުގެ ނަން]; ނިމުނު ތާރީހު: ...; a catchwords line: ޖިނާއީ – key subjects separated by \" – \".",
"- ހުކުމް: \"ދެންފަހެ، އިސްވެ ބަޔާންކުރެވުނު ސަބަބުތައް އެހެން ހުރުމާއެކު،\" then numbered orders (1) (2) ...: the verdict on each charge, the sentence on each and the total, the custody deducted, compensation, confiscation and other orders; then the closing line; then the APPEAL line (CrPC s.198-3(ހ),(ށ): 60 (ފަސްދޮޅަސް) days, as worded under ފަހު ނިންމުން above); then ހުކުމް ކުރި ތާރީހު and the signature lines. No paragraph numbers in this part."
].join("\n");

const RULES_CRC = [
"",
"FORMAT: CRIMINAL COURT LAYOUT (ޝަރީއަތް ނިމުނު ގޮތް, as in the Criminal Court's judgements, e.g. 717/Cr-C/2026, 928/Cr-C/2026). Paragraph numbers run 1. 2. 3. through the whole judgement except the cover and the ހުކުމް. Footnotes: each fact taken from a hearing cites the minutes, worded: [date] ވަނަ ދުވަހު ބޭއްވި އަޑުއެހުމުގެ މަހުޒަރު ބަޔާން; documents cite their name and reference.",
"- COVER (plain lines): the court lines; ގަޒިއްޔާ ނަންބަރު: ; ރަޖިސްޓަރީ ނަންބަރު: ; then the title ޝަރީއަތް ނިމުނު ގޮތް; ޕްރޮސިކިއުޓަރ ޖެނެރަލް ވ. [ދައުވާ ލިބޭ ފަރާތް]; ގަޒިއްޔާގެ ބާވަތް: ; ފަނޑިޔާރު: ; ހުށަހެޅި ތާރީހު: and ނިމުނު ތާރީހު: each in Hijri and Gregorian; then a parties block (ދައުވާކުރާ ފަރާތް / ދައުވާ ލިބޭ ފަރާތް: name, ID, address, date of birth, counsel); then a catchwords line: ޖިނާއީ – key subjects separated by \" – \".",
"- ތައާރަފު: what the case is, who brought it against whom, the charge in one sentence, the date filed.",
"- ދައުވާގެ ގާނޫނީ އަސާސް: each charge: the law and article, quoting the provision charged and, where relevant, the grading and the definitions it relies on; then the particulars from the charge form.",
"- ޝަރީއަތް ހިނގައިދިޔަ ގޮތް: in order, each under its own short subheading where it happened: އިބްތިދާއީ އަޑުއެހުން (plea, and for a denial the evidence each side lists, as ޝަފަހީ ހެކި and ލިޔުމުން ހުށަހެޅި ހެކި); the s.115 decision on the civil standard; pre-trial submissions; އިފްތިތާހީ ބަޔާން; each witness's testimony; ޚާތިމާ ބަޔާން. For a confession: the hearing where it was made, how the court checked it was given freely and with understanding (CrPC s.104-106), and the އަވަސް ނިޔާގެ އަޑުއެހުން.",
"- ދައުވާއާމެދު ނިންމާ ގޮތް: for each charge, the elements under Penal Code s.24 taken in turn with a short subheading each: އަމަލުގެ ރުކުން, ހާލަތުގެ ރުކުން (where the offence has one), ނަތީޖާގެ ރުކުން (where it has one), ނިޔަތު (the culpability required, s.20-23). Under each: the evidence that proves or fails to prove it, weighed (consistency, corroboration, degree, credibility), and a finding. Then the defence and every other point raised, each answered with reasons. End each charge with one sentence: proved beyond reasonable doubt or not.",
"- އަދަބު ކަނޑައެޅުން (only if a charge is proved): the grade and baseline (s.1002), each aggravating and mitigating factor with its fact, any reduction for a confession, the guideline figure, any departure with reasons (s.1003(ށ)), s.1006 for several charges, the custody period deducted (CrPC s.186).",
"- ހުކުމް: \"ދެންފަހެ، މަތީގައި ބަޔާންކުރެވުނު ސަބަބުތަކަށް ބިނާކޮށް،\" then numbered orders (1) (2) …: the verdict on each charge, the sentence in figures and words, the custody deducted, other orders; then the APPEAL sentence (as under ފަހު ނިންމުން above); then the signature lines: މި ގަޒިއްޔާ ބަލައި ނިޔާ ކަނޑައެޅީ / [ފަނޑިޔާރުގެ ނަން] / މެޖިސްޓްރޭޓް; no annex."
].join("\n");
const rulesFor = f => isProc(f) ? procRules(f) : RULES + "\n" + (f && f.format==="sc" ? RULES_SC : f && f.format==="crc" ? RULES_CRC : RULES_T12) + standingText();
const ROUTE = {trial:"after a full trial (CrPC s.138-154)",expedited:"on the accused's confession in court, by expedited trial",mixed:"some charges on a confession, the rest after trial"};
const DEFK = {"":"none: denial only",alibi:"alibi (CrPC s.122)",justification:"justification (Penal Code ch. 40)",excuse:"excuse (Penal Code ch. 50)",bar:"bar to prosecution (Penal Code ch. 60)",other:"another defence"};
function caseText(f){
  if(isProc(f)) return procText(f);
  const ev = f.evidence.filter(e=>e.title||e.summary).map((e,i)=>"  "+(i+1)+". ["+e.party+"; "+e.kind+(e.degree?"; "+(e.degree==="first"?"first-degree":"second-degree"):"")+"] "+e.title+(e.ref?" (reference: "+e.ref+")":" (reference: not given)")+": "+e.summary+(e.cross?"\n     Cross/re-examination: "+e.cross:"")).join("\n") || "  (none given)";
  const KIND={element:"element of the offence",evidence:"admissibility or weight of evidence",defence:"a defence",fact:"question of fact",law:"question of law"};
  const iss = f.issues.filter(x=>x.q.trim()).map((x,i)=>"  Q"+(i+1)+" ("+(KIND[x.kind]||"question")+"; "+(x.ci>=0&&f.charges[x.ci]?"charge "+(x.ci+1):"all charges")+"): "+x.q+"\n     FINDING: "+x.finding+"\n     REASONS: "+x.reasons).join("\n") || "  (none given)";
  const ch = f.charges.filter(c=>c.offence.trim()||c.art.trim()).map((c,i)=>"  Charge "+(i+1)+": "+(c.offence||"-")+"; "+(LAWOPTS.find(x=>x[0]===c.law)||["","another law"])[1]+", article "+(c.art||"[ ]")+(c.grade?"; grade "+c.grade+" ("+GRADE_DV[c.grade]+")":"")+"\n     Particulars: "+(c.particulars||"-")).join("\n") || "  (none given)";
  return [
    "Case number: "+(f.caseNo||"[ގަޒިއްޔާ ނަންބަރު]")+"; court register number: "+(f.regNo||"[ރަޖިސްޓަރީ ނަންބަރު]")+"; report number: "+(f.reportNo||"[ރިޕޯޓު ނަންބަރު]")+"; file number: "+(f.fileNo||"[ފައިލު ނަންބަރު]")+"; charge form number: "+(f.chargeFormNo||"[ދައުވާ ފޯމު ނަންބަރު]")+"; prosecution reference: "+(f.pgRef||"[ދައުވާކުރާ ފަރާތުގެ ރެފަރެންސް ނަންބަރު]")+"; police / investigating agency reference: "+(f.policeRef||"[ތަހުގީގުކުރި ފަރާތުގެ ރެފަރެންސް ނަންބަރު]")+"; filed: "+(f.filedOn||"[ތާރީހު]")+"; accepted: "+(f.acceptedOn||"[ތާރީހު]")+"; judgement date: "+(f.judgedOn||"[ތާރީހު]"),
    "Page footer: "+(f.courtFooter||FOOTER),
    "Kind of case: "+f.offenceKind+"; decided "+(ROUTE[f.route]||ROUTE.trial),
    "Prosecution: "+(f.prosecutor||P)+"; prosecutor: "+(f.prosecutorName||"[ ]"),
    "Accused: "+(f.accused||A)+"; address: "+(f.accusedAddress||"[ ]")+"; age: "+(f.accusedAge||"[ ]")+"; counsel: "+(f.accusedCounsel||"[ ]"),
    "Victim: "+(f.victim||V),
    "Custody before judgement: "+(f.custody||"-")+(f.interpreter?"\nInterpreter / special measures: "+f.interpreter:""),
    "CHARGES (CrPC s.81-93):\n"+ch+"\n  The State's case in brief: "+(f.chargeFacts||"-"),
    "PRELIMINARY HEARING AND PLEA: held "+(f.prelimOn||"[ ]")+"\n  Answer to each charge: "+(f.plea||"-")+"\n  Confession in court and how it was checked: "+(f.confession||"-")+"\n  Plea agreement (s.104): "+(f.pleaDeal||"none")+"\n  Objections and bars to the case: "+(f.bars||"-")+"\n  Pre-trial matters: "+(f.pretrial||"-"),
    "DEFENCE: kind: "+(DEFK[f.defenceKind]||f.defenceKind||"none raised")+(f.defenceArt?" ("+f.defenceArt+")":"")+"\n  The defence case: "+(f.defence||"-"),
    "COURSE OF THE TRIAL: hearings: "+(f.hearings||"-")+"\n  Rulings during the trial: "+(f.rulings||"-")+"\n  Closing statements: "+(f.closing||"-")+"\n  Hearings closed: "+(f.closedOn||"-"),
    "EVIDENCE (in order produced):\n"+ev,
    "QUESTIONS AND THE MAGISTRATE'S FINDINGS (decide each with reasons, CrPC s.155(ށ), s.156(ށ)):\n"+iss,
    "OTHER POINTS RAISED BY THE PARTIES, WITH THE MAGISTRATE'S ANSWERS (every one must be answered with reasons):\n"+(f.args||"-"),
    "General view of witnesses: "+(f.credibility||"-"),
    "Laws to cite (given by the magistrate): "+(f.law||"-")+"\n"+caseLawText(f)+"\nShari'ah principles to include: "+(f.shariah||"-"),
    "VERDICT AND SENTENCING (the guideline figures were worked out by the desk; write them as given):\n"+sentencingText(f),
    "THE SENTENCE OR ACQUITTAL IN THE MAGISTRATE'S WORDS: "+(f.finalSentence||"-"),
    "Custody deducted (CrPC s.186): "+(f.custodyCredit||"-"),
    "ORDERS: compensation to the victim: "+(f.compensation||"none")+"\n  Confiscation / forfeiture: "+(f.confiscation||"none")+"\n  Measures (ފިޔަވަޅު): "+(f.measures||"none")+"\n  Programmes and how they are carried out: "+(f.programmes||"none")+"\n  Review of the measures: "+(f.review||"none")+"\n  Other orders: "+(f.otherOrders||"none"),
    "Closing line: "+f.closingLine,
    "Voice: "+(f.voice==="first"?"mainly impersonal; first person (އަހުރެން ދެކެމެވެ) allowed for the magistrate's own considered view":"impersonal throughout; the court refers to itself as ޝަރީއަތް"),
    "Other notes: "+(f.notes||"-")
  ].join("\n");
}
function buildPlan(f){
  if(isProc(f)) return procPlan(f);
  const qs=f.issues.map((x,i)=>[x,i]).filter(([x])=>x.q.trim());
  const rank={evidence:0,element:1,fact:2,defence:3,law:4};
  const ordered=qs.slice().sort((a,b)=>(rank[a[0].kind]||0)-(rank[b[0].kind]||0)||a[1]-b[1]);
  const proved=anyProved(f);
  if(f.format==="crc"){
    const p=[{k:"header",h:"",d:"the COVER only (plain lines, as set out under FORMAT), no paragraph numbers"},
      {k:"intro",h:"ތައާރަފު",d:"the ތައާރަފު part only"},
      {k:"basis",h:"ދައުވާގެ ގާނޫނީ އަސާސް",d:"the ދައުވާގެ ގާނޫނީ އަސާސް part only: each charge with the provision quoted and the particulars"},
      {k:"course",h:"ޝަރީއަތް ހިނގައިދިޔަ ގޮތް",d:"the ޝަރީއަތް ހިނގައިދިޔަ ގޮތް part only, with its subheadings, as set out under FORMAT; testimony stated neutrally, not weighed here; a footnote to the hearing minutes for each fact"}];
    if(f.route!=="expedited"||qs.length) p.push({k:"elem",h:"ދައުވާއާމެދު ނިންމާ ގޮތް",d:"the ދައުވާއާމެދު ނިންމާ ގޮތް part only: charge by charge, element by element under Penal Code s.24, using the QUESTIONS AND FINDINGS input, then the defence and other points answered"});
    else p.push({k:"elem",h:"ދައުވާއާމެދު ނިންމާ ގޮތް",d:"the ދައުވާއާމެދު ނިންމާ ގޮތް part only: for a confession, that it was made freely and with understanding, that the facts confessed make out each element of the offence, and that the charge is therefore proved"});
    if(proved) p.push({k:"sent",h:"އަދަބު ކަނޑައެޅުން",d:"the އަދަބު ކަނޑައެޅުން part only, from the VERDICT AND SENTENCING input"});
    p.push({k:"hukum",h:"ހުކުމް",d:"the ހުކުމް part only, as set out under FORMAT; no paragraph numbers in this part"});
    return p;
  }
  if(f.format==="sc"){
    const p=[{k:"header",h:"",d:"the HEADER BLOCK only (plain lines, as set out under FORMAT)"},
      {k:"intro",h:"ތައާރަފު",d:"the ތައާރަފު part only: the parties defined, the case number, the date filed, the charges in one or two sentences, and jurisdiction"},
      {k:"bg",h:"މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް",d:"the މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް part only: each charge and its particulars, the plea to each, any confession or plea agreement, the course of the trial, ending with the paragraph that lists every question in order as (ހ) ...ތޯ؟ (ށ) ...ތޯ؟"}];
    if(f.evidence.some(e=>e.title||e.summary)) p.push({k:"ev",h:"ދެފަރާތުން ހުށަހެޅި ހެކި",d:"the ދެފަރާތުން ހުށަހެޅި ހެކި part only: burden and standard of proof, then the evidence by party, each witness in its own paragraph, neutrally; do NOT weigh it here"});
    ordered.forEach(([x,i])=>p.push({k:"q"+i,h:null,d:"the part deciding Q"+(i+1)+" only (\""+x.q+"\"), under a descriptive Dhivehi heading worded after that question: the evidence weighed, the facts found, the law and any precedent, the answer. Do not decide the other questions here"}));
    if((f.args||"").trim()||f.defence.trim()) p.push({k:"args",h:null,d:"a part answering the defence and every OTHER POINT raised by the parties not already answered (check the judgement so far), each with reasons, under a descriptive Dhivehi heading. If all are answered, one short paragraph saying so"});
    if(proved) p.push({k:"sent",h:"އަދަބު ކަނޑައެޅުން",d:"the އަދަބު ކަނޑައެޅުން part only, from the VERDICT AND SENTENCING input, as set out under FORMAT"});
    p.push({k:"concl",h:"މައްސަލަ ނިންމަން ފެންނަ ގޮތް",d:"the މައްސަލަ ނިންމަން ފެންނަ ގޮތް part only (one paragraph)"});
    p.push({k:"hukum",h:"ހުކުމް",d:"the ހުކުމް part only, as set out under FORMAT: opening line, numbered orders (1) (2) ..., the closing line, the appeal line, the date and the signature lines. No paragraph numbers in this part"});
    return p;
  }
  const has=s=>String(s||"").trim().length>0;
  const p=[{k:"header",h:"",d:"the HEADER only (cover and parties lines, as set out under FORMAT)"},
    {k:"sum",h:"ދައުވާގެ ހުލާސާ",d:"the ދައުވާގެ ހުލާސާ part only, as set out under FORMAT"},
    {k:"ans",h:"ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް",d:"the ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް part only, as set out under FORMAT"}];
  if(f.evidence.some(e=>e.title||e.summary)) p.push({k:"ev",h:"ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން",d:"the ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން part only: the evidence in the order produced, by party, neutrally, with a footnote reference for each; do NOT weigh it here"});
  if(f.route!=="expedited" || has(f.defence) || has(f.args)) p.push({k:"def",h:"ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން",d:"the ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން part only: each point of the defence and each OTHER POINT, stated and answered with reasons; questions in box 07 of kind 'a defence' are decided later under the weighing, so here state the defence and refer forward to that question rather than deciding it twice"});
  p.push({k:"evalIntro",h:"ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް",d:"the OPENING portion of ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް only: the burden and standard of proof, the elements of each offence charged, and the degree of the evidence. Do NOT decide any question yet"});
  ordered.forEach(([x,i])=>p.push({k:"q"+i,h:null,d:"the next portion of ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް deciding Q"+(i+1)+" only (\""+x.q+"\"). Its first line is a short Dhivehi subheading worded after that question (a subheading, not a main heading). Do not decide the other questions here"}));
  p.push({k:"why",h:"ނިންމުމަށް ވާސިލްވި ސަބަބު",d:"the ނިންމުމަށް ވާސިލްވި ސަބަބު part only: charge by charge, which elements are proved and on which evidence, or which fails and why"});
  p.push({k:"verdict",h:"ހުކުމް",d:"the ހުކުމް part only: the verdict on each charge, one numbered paragraph each, as set out under FORMAT"});
  if(proved) p.push({k:"sent",h:"ކަނޑައެޅި އަދަބު",d:"the ކަނޑައެޅި އަދަބު part only, from the VERDICT AND SENTENCING input, as set out under FORMAT"});
  if(has(f.compensation)||has(f.confiscation)||has(f.measures)||has(f.otherOrders)) p.push({k:"meas",h:"ފިޔަވަޅު އެޅުން",d:"the ފިޔަވަޅު އެޅުން part only, from the ORDERS input"});
  if(has(f.programmes)) p.push({k:"prog",h:"ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް",d:"the ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް part only"});
  if(has(f.review)) p.push({k:"rev",h:"ފިޔަވަޅުތަކުގެ މުރާޖާ",d:"the ފިޔަވަޅުތަކުގެ މުރާޖާ part only"});
  p.push({k:"final",h:"ފަހު ނިންމުން",d:"the ފަހު ނިންމުން part only: the closing paragraph and the APPEAL paragraph (numbered), then the closing line, the date and the signature lines, as set out under FORMAT"});
  p.push({k:"annex",h:"ޝަރީއަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް",d:"the ANNEX only, as set out under FORMAT, listing every document and statement in the EVIDENCE input with its reference"});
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
  const hsF = f.format!=="sc" && !isProc(f);
  const numbering = (item.k==="header"||item.k==="hukum"||item.k==="annex"||(isProc(f)&&!(procOf(f).numbered||["req","subm","why"]).includes(item.k))) ? "" : " Number its paragraphs continuously, starting at "+start+"."+(hsF ? " Its first footnote is "+(lastFootNo(doc)+1)+"." : "");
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
  return "Translate this part of a Maldivian magistrate court criminal judgement from Dhivehi into formal British judicial English. Faithful, paragraph for paragraph, keeping paragraph and order numbers; nothing added, dropped or softened. Use: the State / the Prosecution, the Accused, the victim, the Court; 'It is noted that', 'The Court finds that', 'proved beyond reasonable doubt', 'Having regard to the foregoing', 'Accordingly'. Statutes by English short title (Law No. 9/2014 (Penal Code); Law No. 12/2016 (Criminal Procedure Act); Law No. 11/2022 (Evidence Act); Law No. 17/2011 (Drug Act); Law No. 22/2010 (Judicature Act)); grades as 'Class 2 misdemeanour', 'Class 4 felony'; sentences in words and figures; Thaana sub-section letters become (a) (b) (c); keep Arabic verses in Arabic followed by the English meaning; every [ޔަގީންކުރައްވާ: ...] becomes [VERIFY: ...]; case citations keep the neutral citation (e.g. [2026] SC 13) and transliterate party names into English. Headings: ދައުވާގެ ހުލާސާ = Summary of the Charges; ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް = The Accused's Answer to the Charges; ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން = Matters Noted from the Evidence; ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން = The Court's Answer to the Defence; ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް = Evaluation of the Evidence and the Circumstantial Evidence; ނިންމުމަށް ވާސިލްވި ސަބަބު = Reasons for the Decision; ހުކުމް = Verdict (in the Supreme Court layout: Judgment); ކަނޑައެޅި އަދަބު / އަދަބު ކަނޑައެޅުން = Sentence; ފިޔަވަޅު އެޅުން = Orders and Measures; ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް = Measures and Programmes to be Carried Out; ފިޔަވަޅުތަކުގެ މުރާޖާ = Review of the Measures; ފަހު ނިންމުން = Conclusion; ތައާރަފު = Introduction; މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް = Background of the Case; ދެފަރާތުން ހުށަހެޅި ހެކި = Evidence Produced by the Parties; question headings as plain English; މައްސަލަ ނިންމަން ފެންނަ ގޮތް = Conclusion; ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު = Case Completion Report; މައްސަލައިގެ ބާވަތް = Nature of the case; މައްސަލަ ބެލި ފަނޑިޔާރު = Judge who heard the case; ހުށަހެޅުނު / ބަލައިގަތް / ނިމުނު ތާރީހު = Date filed / accepted / decided; ދައުވާކުރާ ފަރާތް = Prosecution; ދައުވާ ލިބޭ ފަރާތް = Accused; ޝަރީއަތާ ގުޅިގެން ހުށަހެޅިފައިވާ ލިޔެކިޔުންތަކާއި ބަޔާންތައް = Documents and Statements Submitted in the Case; keep superscript footnote markers where they are and translate the footnotes under the line of underscores; keep ===== lines and the bracketed page-frame lines (translated); the closing line ހުކުމް ކުރަމެވެ. = 'Judgment delivered accordingly.'.\n"+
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
  try{ await d.save({filename:"criminal-desk-backup-"+t.getFullYear()+"-"+p(t.getMonth()+1)+"-"+p(t.getDate())+".json",data:JSON.stringify({app:"criminal-judgement-desk",exported:Date.now(),standing:G,cases})}); status("Backup of "+cases.length+" case"+(cases.length===1?"":"s")+" saved."); }
  catch(e){ status("The backup wasn't saved."); }
};
$("homeRestore").onclick=()=>$("homeFile").click();
$("homeFile").onchange=async e=>{
  const f=e.target.files[0]; e.target.value=""; if(!f) return;
  try{
    const o=JSON.parse(await f.text()); if(!o||o.app!=="criminal-judgement-desk"||!Array.isArray(o.cases)) throw 0;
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
  const KIND="crim";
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
    
    const proc=c.proc&&PROC[c.proc]?c.proc:"trial"; b.type=proc; b.p={}; if(proc==="order") b.p.sub="search";
    b.caseNo=c.no||""; b.regNo=c.regNo||""; b.filedOn=c.filedOn||""; b.offenceKind=c.offence||"";
    if(proc==="trial"){ if(c.partyA) b.prosecutor=c.partyA; if(c.partyB) b.accused=c.partyB; b.chargeFacts=c.summary||""; if(b.charges&&b.charges[0]) b.charges[0].offence=c.offence||""; b.custody=c.inCustody?"ބަންދުގައި":""; }
    else { ["suspect","accused","detainee","subject","owner"].forEach(k=>{ if(c.partyB) b.p[k]=c.partyB; }); if(c.offence) b.p.offence=c.offence; if(c.partyA) b.p.applicant=c.partyA; if(c.summary) b.p.facts=c.summary; b.caseNo=c.no||""; }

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
