#!/usr/bin/env python3
"""Build en/index.html from index.html. Run after every change to index.html."""
import pathlib

root = pathlib.Path(__file__).parent
s = (root / "index.html").read_text(encoding="utf-8")

swaps = [
    ('<html lang="ko">', '<html lang="en" data-default-lang="en">'),
    ("<title>정세희 ♥ 린지 결혼합니다</title>", "<title>Sehee ♥ Lindsay are getting married</title>"),
    ('<meta name="description" content="2027년 4월 10일 토요일 낮 12시, 대전 유성컨벤션웨딩홀 3층 그랜드홀">',
     '<meta name="description" content="Saturday, April 10, 2027, 12:00 PM. Yuseong Convention Wedding Hall (Grand Hall, 3F), Daejeon, Korea">'),
    ('<meta property="og:url" content="https://s2h22.github.io/Wedding/">',
     '<meta property="og:url" content="https://s2h22.github.io/Wedding/en/">'),
    ('<meta property="og:title" content="정세희 ♥ 린지 결혼합니다">',
     '<meta property="og:title" content="Sehee ♥ Lindsay are getting married">'),
    ('<meta property="og:description" content="2027년 4월 10일 토요일 낮 12시, 유성컨벤션웨딩홀 3층 그랜드홀">',
     '<meta property="og:description" content="Saturday, April 10, 2027, 12:00 PM. Yuseong Convention Wedding Hall (Grand Hall, 3F), Daejeon, Korea">'),
]
for old, new in swaps:
    if s.count(old) != 1:
        raise SystemExit("expected exactly one: " + old)
    s = s.replace(old, new)

s = s.replace('"assets/', '"../assets/').replace(", assets/", ", ../assets/")
(root / "en").mkdir(exist_ok=True)
(root / "en" / "index.html").write_text(s, encoding="utf-8")
print("en/index.html written")
