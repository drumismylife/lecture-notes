#!/usr/bin/env python3
"""
add_back_button.py — 강의노트 HTML 파일의 「홈 · 이전」 버튼 (버튼 코드의 단 하나의 원본)

사용법:
  전체 적용: python3 scripts/add_back_button.py          (git 에 올라 있는 output/ 페이지만)
  단일 파일: python3 scripts/add_back_button.py output/교회사/week07.html

버튼 블록(style 1개 + div·script)만 넣거나 바꾼다. 블록 밖의 글자는 건드리지 않는다.
두 번 실행해도 결과가 같다.
"""

import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path
from urllib.parse import unquote

SCRIPT_DIR = Path(__file__).parent
ROOT_DIR   = SCRIPT_DIR.parent

# 버튼을 넣지 않는 파일 (첫 화면 index.html 만)
SKIP_PATHS = {"index.html"}

# 1학기 폴더 → 과목 (data.js 에 아직 없는 새 페이지용)
LEGACY_FOLDERS = {"greek": "greek", "목회학": "min", "기독교철학": "phil",
                  "신약성서I": "nt", "교회사": "hist"}

# ── 버튼 블록 ────────────────────────────────────────────
# 페이지의 CSS 가 버튼을 흩뜨리지 않도록 all:revert 로 되돌린 뒤 다시 정한다.
NAV_CSS = """<style id="lnotes-nav-style">
#lnotes-nav,#lnotes-nav #lnotes-back-btn,#lnotes-nav #lnotes-prev-btn,#lnotes-nav svg{all:revert}
#lnotes-nav{position:fixed;top:0;left:0;right:0;z-index:9999;display:flex;align-items:center;gap:8px;box-sizing:border-box;height:57px;margin:0;padding:8px 10px;background:var(--bg,#fff);border-bottom:1px solid rgba(180,140,60,.35)}
#lnotes-nav #lnotes-back-btn,#lnotes-nav #lnotes-prev-btn{display:flex;align-items:center;gap:6px;box-sizing:border-box;height:40px;margin:0;padding:8px 14px;background:rgba(20,20,28,.82);border:1px solid rgba(180,140,60,.35);border-radius:20px;color:#c9a84c;font-family:'Noto Sans KR',sans-serif;font-size:13px;font-weight:500;line-height:1.2;letter-spacing:.02em;text-decoration:none;white-space:nowrap;cursor:pointer}
#lnotes-nav svg{width:14px;height:14px;flex-shrink:0;fill:none}
@media screen{html{padding-top:57px!important;scroll-padding-top:60px!important}@@EXTRA@@}
@media print{#lnotes-nav{display:none!important}}
</style>"""

NAV_JS = """<script id="lnotes-nav-script">
(function(){
var H=57,N=document.getElementById('lnotes-nav'),home=document.getElementById('lnotes-back-btn'),b=document.getElementById('lnotes-prev-btn');
if(!N||!home||!b)return;
var sheet=document.createElement('style');sheet.id='lnotes-nav-shift';
function color(){
  var els=[document.body,document.documentElement];
  for(var i=0;i<els.length;i++){
    var c=getComputedStyle(els[i]).backgroundColor;
    if(c&&c!=='transparent'&&!/^rgba\\(.*, 0\\)$/.test(c)){N.style.backgroundColor=c;return}
  }
}
function boxed(el){
  for(var p=el.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){
    var s=getComputedStyle(p);if(s.overflowX!=='visible'||s.overflowY!=='visible')return true}
  return false;
}
/* 화면 위에 붙는 페이지의 막대(sticky·fixed)를 버튼 띠 높이만큼 내린다. 화면에서만, 인쇄는 그대로. */
function shift(){
  sheet.textContent='';
  var old=document.querySelectorAll('[data-lnotes-top]'),i;
  for(i=0;i<old.length;i++)old[i].removeAttribute('data-lnotes-top');
  var all=document.body.getElementsByTagName('*'),css='',n=0;
  for(i=0;i<all.length;i++){
    var el=all[i];if(N.contains(el)||!el.style)continue;
    var pos=getComputedStyle(el).position;
    if(pos!=='sticky'&&pos!=='-webkit-sticky'&&pos!=='fixed')continue;
    if(pos!=='fixed'&&boxed(el))continue;
    var full=el.offsetHeight>0&&el.offsetHeight>=window.innerHeight-1;
    var keep=el.getAttribute('style');
    el.style.setProperty('display','none','important');
    var top=getComputedStyle(el).top;
    if(keep===null)el.removeAttribute('style');else el.setAttribute('style',keep);
    if(!/px$/.test(top))continue;
    el.setAttribute('data-lnotes-top',++n);
    css+='[data-lnotes-top="'+n+'"]{top:'+(parseFloat(top)+H)+'px!important'+(full?';height:calc(100vh - '+H+'px)!important':'')+'}';
  }
  sheet.textContent='@media screen{'+css+'}';
}
function place(){if(!sheet.parentNode)document.head.appendChild(sheet);color();shift()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();
window.addEventListener('load',place);
var wait=0;window.addEventListener('resize',function(){clearTimeout(wait);wait=setTimeout(place,150)});
var timer=0;
function stop(){clearTimeout(timer);timer=0}
window.addEventListener('pagehide',stop);
window.addEventListener('popstate',stop);
window.addEventListener('hashchange',stop);
b.addEventListener('click',function(e){
  if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(timer){e.preventDefault();return}
  var to=b.href,from=null,root=new URL('./',home.href);
  try{if(document.referrer)from=new URL(document.referrer)}catch(err){}
  if(from&&from.origin===root.origin&&(from.pathname===root.pathname||from.pathname===root.pathname+'index.html')){
    e.preventDefault();location.replace(to);return}
  if(from&&history.length>1){
    e.preventDefault();history.back();
    timer=setTimeout(function(){location.replace(to)},4000)}
});
})();
</script>"""


def _svg(d: str) -> str:
    return ('<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">'
            f'<path d="{d}" stroke="#c9a84c" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def _rel(html_path: Path) -> str:
    try:
        rel = html_path.resolve().relative_to(ROOT_DIR.resolve()).as_posix()
    except ValueError:
        rel = "output/_/" + html_path.name  # ROOT 밖이면 기본 깊이
    return unicodedata.normalize("NFC", rel)


# ── 페이지 → 과목 ────────────────────────────────────────
_DATA_CACHE = {}


def _site_data() -> dict:
    """data.js 를 node 로 읽는다. 실행마다 파일이 바뀌면 다시 읽는다."""
    path = ROOT_DIR / "data.js"
    stamp = path.stat().st_mtime_ns
    if stamp not in _DATA_CACHE:
        js = ("const s=require('fs').readFileSync(process.argv[1],'utf8');"
              "process.stdout.write(JSON.stringify(new Function(s+';return SITE_DATA')()))")
        out = subprocess.run(["node", "-e", js, str(path)], capture_output=True,
                             encoding="utf-8", check=True, timeout=30).stdout
        _DATA_CACHE[stamp] = json.loads(out)
    return _DATA_CACHE[stamp]


def _strings(node):
    if isinstance(node, str):
        yield node
    elif isinstance(node, dict):
        for v in node.values():
            yield from _strings(v)
    elif isinstance(node, list):
        for v in node:
            yield from _strings(v)


def course_of(rel: str) -> str:
    """이 페이지의 과목 목록 주소 조각 ('2026-1/greek' 등). 과목이 없으면 'resources' 또는 ''."""
    if rel.startswith("output/bible-exam/"):
        return "resources"
    data = _site_data()
    for sem in data["semesters"]:
        for key, course in (sem.get("courses") or {}).items():
            for s in _strings(course):
                href = unicodedata.normalize("NFC", unquote(s.split("#")[0].split("?")[0]))
                if href == rel:
                    return f"{sem['id']}/{key}"
    parts = rel.split("/")
    if len(parts) >= 4:
        sem_id, key = parts[1], parts[2]
        for sem in data["semesters"]:
            if sem["id"] == sem_id and key in (sem.get("courses") or {}):
                return f"{sem_id}/{key}"
    elif len(parts) == 3 and parts[1] in LEGACY_FOLDERS:
        return f"2026-1/{LEGACY_FOLDERS[parts[1]]}"
    return ""


def block_for(html_path: Path) -> tuple:
    rel = _rel(html_path)
    prefix = "../" * max(len(rel.split("/")) - 1, 1)
    target = course_of(rel)
    # 히브리어 페이지는 처음 배치(본문 위 여백 합계 64px)를 그대로 유지한다
    extra = "html body{padding-top:7px!important}" if rel.startswith("output/2026-winter/") else ""
    css = NAV_CSS.replace("@@EXTRA@@", extra)
    body = ('<div id="lnotes-nav" role="navigation" aria-label="페이지 이동">'
            f'<a id="lnotes-back-btn" href="{prefix}index.html" aria-label="홈">'
            + _svg("M2 6.5L7 2L12 6.5M3.5 5.8V12H10.5V5.8") + '홈</a>'
            f'<a id="lnotes-prev-btn" href="{prefix}index.html{"#" + target if target else ""}" aria-label="이전">'
            + _svg("M9 2L4 7L9 12") + '이전</a></div>' + NAV_JS)
    return css, body


# ── 넣기 / 바꾸기 ────────────────────────────────────────
STYLE_RE = re.compile(r'<style id="lnotes-(?:nav|back-btn)-style">.*?</style>', re.S)
BODY_RES = (
    re.compile(r'<(div|nav) id="lnotes-nav".*?</script>', re.S),     # 지금 블록 · 히브리어 첫 블록
    re.compile(r'<a\b[^>]*\bid="lnotes-back-btn"[^>]*>.*?</a>', re.S),  # 옛 「강의 목록」 버튼
)


def apply_block(text: str, css: str, body: str):
    """새 본문을 돌려준다. head/body 가 없으면 None."""
    old = next((m for r in BODY_RES for m in [r.search(text)] if m), None)
    if old:
        text = text[:old.start()] + body + text[old.end():]
    else:
        m = re.search(r'<body\b[^>]*>', text)
        if not m:
            return None
        text = text[:m.end()] + body + text[m.end():]
    style = STYLE_RE.search(text)
    if style:  # 첫 자리에 새 style, 남은 옛 style 은 지운다 (히브리어 페이지는 2개였음)
        return text[:style.start()] + css + STYLE_RE.sub("", text[style.end():])
    head = text.find("</head>")
    if head < 0:
        return None
    return text[:head] + css + text[head:]


def inject(html_path: Path) -> bool:
    """버튼 블록을 넣거나 최신으로 바꾼다. 바뀐 것이 없으면 False."""
    raw = html_path.read_bytes()
    text = raw.decode("utf-8")  # 읽지 못하는 글자가 있으면 멈춘다 (조용히 버리지 않음)
    new = apply_block(text, *block_for(html_path))
    if new is None:
        print(f"  ⚠️  head/body 없음, 건너뜀: {html_path}")
        return False
    data = new.encode("utf-8")
    if data == raw:
        return False
    html_path.write_bytes(data)
    return True


def tracked_pages() -> list:
    out = subprocess.run(["git", "-C", str(ROOT_DIR), "ls-files", "-z", "--", "*.html"],
                         capture_output=True, check=True, timeout=30).stdout.decode("utf-8")
    return [ROOT_DIR / p for p in out.split("\0")
            if p.startswith("output/") and p not in SKIP_PATHS and "_draft" not in p.split("/")]


def run_all():
    changed, same = 0, 0
    for f in tracked_pages():
        if inject(f):
            print(f"  ✅ {f.relative_to(ROOT_DIR)}")
            changed += 1
        else:
            same += 1
    print(f"\n완료: {changed}개 적용, {same}개 그대로")


def run_single(path_str: str):
    p = Path(path_str)
    if not p.is_absolute():
        p = ROOT_DIR / p
    if not p.exists():
        print(f"❌ 파일 없음: {p}")
        sys.exit(1)
    if inject(p):
        print(f"✅ 적용 완료: {p.relative_to(ROOT_DIR)}")
    else:
        print(f"ℹ️  이미 최신: {p.relative_to(ROOT_DIR)}")


if __name__ == "__main__":
    if len(sys.argv) == 1:
        run_all()
    else:
        run_single(sys.argv[1])
