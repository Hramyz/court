#!/usr/bin/env python3
"""Turn the judgment pages (criminal, civil) and the inheritance calculator into parts that
Qaziyya draws inside a case, instead of separate pages in frames.

Usage: python3 -I tools/build_embed.py <app-folder>

The pages' own code, wording and rules are kept as they are. This only:
- moves each page's styles and markup into a module (app/embed/<kind>.js),
- wraps its code in a function that Qaziyya runs against the part of the case page it draws in,
- replaces the old frame link at the end (postMessage) with direct calls to Qaziyya (HOST).
Source pages: app/bench-crim.html, app/civ/bench.html, app/tharika.html (kept in app/src-pages/).
"""
import json, os, re, sys

app = sys.argv[1]
src = os.path.join(app, 'src-pages')
out = os.path.join(app, 'embed')
os.makedirs(out, exist_ok=True)


def blocks(s, tag):
    """[(start, end, attrs, body)] for each <tag ...>body</tag>"""
    r = []
    for m in re.finditer(r'<%s(\s[^>]*)?>' % tag, s):
        e = s.find('</%s>' % tag, m.end())
        r.append((m.start(), e + len(tag) + 3, m.group(1) or '', s[m.end():e]))
    return r


def scope_css(css):
    """styles written for a whole page, made to work inside the case page's own part"""
    css = re.sub(r'@font-face\s*\{[^}]*\}', '', css)            # Faruma is loaded by Qaziyya
    css = re.sub(r'@media\s*\(prefers-color-scheme:\s*dark\)\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', css)  # Qaziyya is light only
    css = re.sub(r':root\[data-theme="dark"\]\s*\{[^}]*\}', '', css)
    css = re.sub(r'url\("(?:\.\./)?fonts/[^"]*"\)', 'local("Faruma")', css)
    # page-level selectors -> the part's root
    css = re.sub(r'(^|[{},;\s])(?:html|:root)(?=[\s,{\[.:#>])', r'\1:host', css)
    css = re.sub(r'(^|[{},;\s])body(?=[\s,{\[.:#>])', r'\1.page', css)
    css = css.replace(':host .page', '.page').replace(':host,.page', ':host')
    return css


def strip_html(s):
    s = re.sub(r'<script\b.*?</script>', '', s, flags=re.S)
    s = re.sub(r'<style\b.*?</style>', '', s, flags=re.S)
    s = re.sub(r'<(title|meta|link)\b[^>]*>(?:[^<]*</title>)?', '', s)
    return s.strip()


HOST_TAIL = r'''
(function(){
  const KIND="%(kind)s";
  const waitReady=()=>new Promise(res=>{ let n=0; const t=setInterval(()=>{ if(ST.ready||++n>60){ clearInterval(t); res(); } },250); });
%(openfor)s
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
'''


def bench(kind, path, fetch_prefix=''):
    s = open(path, encoding='utf-8').read()
    body_at = s.find('<body')
    styles = [b for b in blocks(s, 'style')]
    scripts = [b for b in blocks(s, 'script') if b[3].strip()]
    main_js = max(scripts, key=lambda b: len(b[3]))
    # styles outside the code (the Word template inside the code is a string, not a page style)
    css = '\n'.join(scope_css(b[3]) for b in styles if not (main_js[0] < b[0] < main_js[1]))
    # markup: everything in the page that is not code or style
    html = strip_html(s[s.find('>', body_at) + 1: s.rfind('</body>') if '</body>' in s else len(s)])
    js = main_js[3]
    # the old frame link at the end becomes direct calls to Qaziyya
    i = js.rfind('(function(){\n  if(window.parent===window) return;')
    assert i > 0, kind
    seg = js[i:]
    m = re.search(r'(  async function openFor\(c\)\{.*?\n  \})\n  window\.addEventListener\("message"', seg, re.S)
    assert m, kind
    openfor = m.group(1).replace('status("ކޯޓު ޑެސްކުގެ "', 'status("ގަޒިއްޔާގެ "')
    end = js.rstrip().rfind('})();')  # the outer function's end
    js = js[:i] + HOST_TAIL % {'kind': kind, 'openfor': openfor} + '\n' + js[end:]
    # each change of the case file is reported to Qaziyya, which keeps one record for the case
    a = 'function save(){ saveLocal(); pcTouch(); }'
    assert js.count(a) == 1, kind
    js = js.replace(a, 'function save(){ saveLocal(); pcTouch(); try{ HOST.changed(S.form); }catch(e){} }')
    if fetch_prefix:
        js = js.replace('fetch("caselaw.json")', 'fetch("%scaselaw.json")' % fetch_prefix).replace('fetch("act.json")', 'fetch("%sact.json")' % fetch_prefix)
    return css, html, js


def tharika(path):
    s = open(path, encoding='utf-8').read()
    styles = blocks(s, 'style')
    scripts = [b for b in blocks(s, 'script') if b[3].strip()]
    css = '\n'.join(scope_css(b[3]) for b in styles)
    html = strip_html(s[s.find('<body>') + 6: s.rfind('</body>')])
    eng, ui = scripts[0][3], scripts[1][3]
    i = ui.rfind('/* Court Desk link')
    assert i > 0
    ui = ui[:i] + r'''/* Qaziyya: each inheritance case keeps its own heirs and estate */
const BASE=JSON.parse(JSON.stringify(state));
function openFor(c){ if(c&&c.tharikaState){ try{ state=Object.assign(JSON.parse(JSON.stringify(BASE)),JSON.parse(c.tharikaState)); }catch(x){} } else state=JSON.parse(JSON.stringify(BASE));
  state.lang=HOST.lang(); LANG=state.lang; aSig=''; buildShell(); buildInputs(); buildArham(); render(); }
HOST.register({open:openFor, text:()=>lastText, state:()=>JSON.stringify(state), relang:()=>{ state.lang=HOST.lang(); LANG=state.lang; aSig=''; buildShell(); buildInputs(); buildArham(); render(); }});
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#toCase'); if(!b) return; HOST.save(lastText,JSON.stringify(state)); });
'''
    # the "save to the case" button shows whenever a case is open
    ui = ui.replace("${window.parent!==window?'<button class=\"btn pri\" type=\"button\" id=\"toCase\">ކޯޓު ޑެސްކުގެ މައްސަލައަށް ފޮނުވާ</button>':''}",
                    "${HOST.inCase()?'<button class=\"btn pri\" type=\"button\" id=\"toCase\">'+t('Save to the case','މައްސަލައަށް ރައްކާކުރޭ')+'</button>':''}")
    assert 'HOST.inCase()' in ui
    ui = ui.replace("state.lang='dv';", "state.lang=HOST.lang();", 1)
    return css, html, '"use strict";\n' + eng + '\n' + ui


def write(kind, css, html, js):
    with open(os.path.join(out, kind + '.js'), 'w', encoding='utf-8') as f:
        f.write('/* built by tools/build_embed.py from src-pages: do not edit here */\n')
        f.write('window.EMBED=window.EMBED||{};\nEMBED[%s]={css:%s,html:%s,run:function(document,window,HOST){\n%s\n}};\n'
                % (json.dumps(kind), json.dumps(css, ensure_ascii=False), json.dumps(html, ensure_ascii=False), js))
    print(kind, 'css', len(css), 'html', len(html), 'js', len(js))


write('crim', *bench('crim', os.path.join(src, 'bench-crim.html')))
write('civ', *bench('civ', os.path.join(src, 'civ-bench.html'), 'civ/'))
write('tharika', *tharika(os.path.join(src, 'tharika.html')))
