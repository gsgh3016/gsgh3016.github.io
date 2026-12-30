"""Build MDX author fixtures outside the checkout. Run with python3 qa/author.py."""
import argparse
import base64
import json
import re
import shutil
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CHECK = {"main", "loose", "duplicate", "wrongDate", "orphan", "noTitle"}
CHECK_REJECTS = {"loose", "duplicate", "noTitle"}
PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=")


def md(title="Title", body="본문", **values):
    fields = dict(title=title, summary="summary", date="2026-01-01T09:00:00+09:00",
                  menu="ai", tags=["qaTagA", "qaTagB"], contentLocale="ko", draft=False)
    fields.update(values)
    header = "\n".join(f"{k}: {json.dumps(v)}" for k, v in fields.items() if v is not None)
    return f"---\n{header}\n---\n\n{body}\n"


def en(title, hour, draft=False):
    return md(title, "English", contentLocale="en", draft=draft,
              date=f"2026-01-01T{hour:02}:00:00+09:00")


def file(slug="qa", stem="main"):
    return f"260101-{slug}/{stem}.mdx"


RAW = ['<img src="./images/01.png" alt="raw" />', '[받기](./files/demo.txt)',
       '<audio controls src="./audio/demo.wav" />']
FIGURE = 'import figure from "./images/01.png";\n\n## AB\n\n<img src={figure.src} alt="ok" />'
IMPORTS = ('import clip from "./audio/demo.wav";\nimport report from "./files/demo.txt?url";\n'
           + FIGURE + '\n\n<audio controls src={clip} />\n\n<a href={report}>받기</a>')
COVER = dict(heroImage="./images/01.png", heroAlt="HeroCase")
FULL = {
    file("a"): md("K-A", "\n\n".join([FIGURE, *RAW]), **COVER),
    file("a", "main-en"): en("E-A", 17),
    file("b"): md("K-B", date="2026-01-01T15:00:00+09:00"),
    file("b", "main-en"): en("E-B", 11),
    file("c"): md("K-C", draft=True),
    file("c", "main-en"): en("E-C", 16),
    file("d"): md("K-D"),
    file("d", "main-en"): en("E-D", 15, True),
    file("e"): md("K-E", "#### onlyH4", tags=[]),
    file("index"): md("K-Index", tags=None),
    file("main"): md("K-Main"),
    file("future"): md("K-Future", date="2126-01-01T13:00:00+09:00"),
}
FEB30 = {"260302-fake-day/main.mdx": md("Feb30", date="2026-02-30T15:00:00+09:00")}
LOOSE = {
    file("date"): md("date-only", date="2026-01-01"),
    file("utc"): md("utc", date="2026-01-01T03:00:00Z"),
    file("ondot"): md("no-seconds", date="2026-01-01T08:15+09:00"),
    file("empty"): md("  ", summary=" ", tags=[" "]),
    file("no-content"): md("bodyless", ""),
    file("g"): md("no tags", tags=None),
    **FEB30,
}
# Preserve the original 18 combinations, then isolate individual errors.
CASES = {
    "main": FULL, "loose": LOOSE,
    "duplicate": {file(): md("folder-content"), "260101-qa.mdx": md("flat-content")},
    "flat": {"260101-qa.mdx": md("flat-content")},
    "wrongDate": {file(): md(date="2026-01-02T09:00:00+09:00")},
    "wrongMenu": {file(): md(menu="logs")},
    "wrongLang": {file(): md(), file("qa", "main-en"): md()},
    "orphan": {file("qa", "main-en"): en("orphan", 10)},
    "unsupported": {file("qa", "main-zh"): md()},
    "wrongSlug": {file("bad_slug"): md()},
    "noTitle": {file(): md(None)},
    "emptySummary": {file(): md(summary="")},
    "noAlt": {file(): md(heroImage="bad.png")},
    "badTag": {file(): md(tags=[""])},
    "badDate": {file(): md(date="invalid")},
    "noPosts": {}, "draftOnly": {file(): md("hidden", draft=True)},
    "blankDate": {file(): md(date=None)},
    "valid": {**FULL, file("a"): md("K-A", IMPORTS, **COVER)},
    "dateOnly": {file(): LOOSE[file("date")]},
    "utc": {file(): LOOSE[file("utc")]},
    "minutes": {file(): LOOSE[file("ondot")]},
    "feb30": FEB30,
    "plainInvalid": {k: v.replace('"2026-02-30T15:00:00+09:00"', '2026-02-30T15:00:00+09:00') for k, v in FEB30.items()},
    "leap": {"240229-leap/main.mdx": md(date="2024-02-29T23:59:59+09:00").replace('"2024-02-29T23:59:59+09:00"', '2024-02-29T23:59:59+09:00')},
    "spaceTitle": {file(): md(" ")}, "spaceSummary": {file(): md(summary=" ")},
    "spaceTag": {file(): md(tags=[" "])}, "spaceBody": {file(): md(body="  ")},
    "spaceAlt": {file("a"): md(heroImage="./images/01.png", heroAlt="  ")},
    "missingImage": {file("a"): md(heroImage="./images/missing.png", heroAlt="missing")},
    "rawImage": {file("a"): md(body=RAW[0])},
    "rawLink": {file("a"): md(body=RAW[1])},
    "rawAudio": {file("a"): md(body=RAW[2])},
    "linkReference": {file("a"): md(body="[문서][id]\n\n[id]: ./files/demo.txt")},
    "code": {file("a"): md(body="## ABC\n\n[목차](#abc)\n\n![그림](./images/01.png)\n\n"
                            + chr(96)*3 + "mdx\n" + "\n".join(RAW) + "\n" + chr(96)*3)},
    "outline": {
        file("a"): md(body="# A\n\n## B\n\n### C\n\n#### D\n\n##### E\n\n###### E\n\n## B\n\n#### F"),
        file("b"): md(body="### A\n\n#### B\n\n##### C\n\n###### D\n\n### E"),
        file("c"): md(body="#### A\n\n#### B"),
        file("d"): md(body="##### A\n\n### B\n\n#### C"),
    },
}
SUCCESS = {"noPosts", "draftOnly", "valid", "leap", "code", "outline"}
MESSAGES = {
    "flat": "게시물 파일", "duplicate": "게시물 파일", "spaceBody": "게시물 본문",
    "wrongDate": "날짜 prefix", "wrongMenu": "frontmatter menu",
    "wrongLang": "contentLocale", "orphan": "번역 게시물은",
    "unsupported": "번역 게시물 locale", "wrongSlug": "게시물은 posts",
    "missingImage": "대표 이미지를|ImageNotFound|Could not resolve|does not exist",
    **{k: "첨부 파일은 import" for k in ["main", "rawImage", "rawLink", "rawAudio", "linkReference"]},
}


def verify_output(name, dist):
    def page(url):
        return (dist / url / "index.html").read_text()

    def verify_asset(url):
        assert (url.startswith("data:") or
                url.startswith("/") and (dist / url[1:]).is_file()), f"첨부 경로 불일치 {url}"

    if name in {"draftOnly", "noPosts"}:
        assert not list(dist.glob("**/260101-*/index.html"))
        assert "data-post-date=" not in page("posts") + page("en/posts")
    elif name == "valid":
        html = page("posts/ai/260101-a")
        for alt in ("HeroCase", "ok"):
            asset = re.search(fr'<img [^>]*src="([^"]+)"[^>]*alt="{alt}"', html)
            assert asset, f"대표·본문 이미지 없음 {alt}"
            verify_asset(asset[1])
        for pattern in (r'<audio [^>]*src="([^"]+)"', r'<a [^>]*href="([^"]+)"[^>]*>받기</a>'):
            asset = re.search(pattern, html)
            assert asset, "첨부 파일 없음"
            verify_asset(asset[1])
        assert "data-post-date=" in page("posts")
        assert "K-C" not in page("posts") and "E-D" not in page("en/posts")
        for path in ("posts/ai/260101-c", "en/posts/ai/260101-c", "en/posts/ai/260101-d"):
            assert not (dist / path).exists(), f"초안 노출 {path}"
        for listing in ("en/posts", "en/posts/ai"):
            dom = page(listing)
            assert dom.index("E-A") < dom.index("E-B"), "번역 순서"
            for attr in ("data-post-date", "datetime"):
                assert re.findall(fr'{attr}="([^"]+)"', dom) == [
                    "2026-01-01T08:00:00.000Z", "2026-01-01T02:00:00.000Z"
                ], f"번역 {attr} 불일치"
        assert 'datetime="2026-01-01T08:00:00.000Z"' in page("en/posts/ai/260101-a")
    elif name == "code":
        html = page("posts/ai/260101-a")
        assert 'href="#abc"' in html and '<img ' in html and '<pre' in html
        verify_asset(re.search(r'<img [^>]*src="([^"]+)"', html)[1])
    elif name == "outline":
        html = page("posts/ai/260101-a")
        toc = html.split('class="article-toc"', 1)[-1].split("</nav>", 1)[0]
        assert re.findall(r'href="#([^"]+)"', toc) == ["a", "b", "c", "d", "e", "e-1", "b-1", "f"]
        assert re.findall(r'<h([1-6]) id=', html) == list("23456635"), "본문 제목 단계 오류"
        for slug, levels in [("a", "01234513"), ("b", "01230"), ("c", "00"), ("d", "201")]:
            markup = page(f"posts/ai/260101-{slug}")
            assert f'--depth-span: {max(levels)}' in markup, f"{slug} 최대 깊이 오류"
            assert re.findall(r'--indent:\s*(\d+)', markup) == list(levels), f"{slug} 상대 깊이 오류"
    elif name == "leap":
        assert 'datetime="2024-02-29T14:59:59.000Z"' in page("posts")


def run(folder, name):
    work = folder / name
    shutil.copytree(folder / "snapshot", work)
    deps = work / "node_modules"
    deps.mkdir()
    for module in (folder / "node_modules").iterdir():
        (deps / module.name).symlink_to(module)
    posts = work / "posts/ai"
    posts.mkdir(parents=True)
    for path, body in CASES[name].items():
        target = posts / path
        target.parent.mkdir(exist_ok=True)
        target.write_text(body)
    if file("a") in CASES[name]:
        for path, data in (("images/01.png", PNG), ("files/demo.txt", b"QA"), ("audio/demo.wav", b"fixture")):
            target = posts / "260101-a" / path
            target.parent.mkdir(exist_ok=True)
            target.write_bytes(data)

    results = {}
    for cmd in (["check", "build"] if name in CHECK else ["build"]):
        proc = subprocess.run(["npm", "run", cmd], cwd=work, capture_output=True, text=True, timeout=120)
        log = proc.stdout + proc.stderr
        (work / f"{cmd}.log").write_text(log)
        results[cmd] = proc.returncode
    try:
        if name in CHECK:
            assert bool(results["check"]) == (name in CHECK_REJECTS), "check 단계 결과가 다릅니다."
        if name in SUCCESS:
            assert results["build"] == 0, "예상하지 않은 빌드 실패"
            verify_output(name, work / "dist")
        else:
            pattern = MESSAGES.get(name, "InvalidContentEntryDataError")
            assert results["build"] and re.search(pattern, log), f"기대 오류 없음 ({pattern})"
    except (AssertionError, OSError, ValueError) as error:
        results["error"] = str(error) or "결과 불일치"
    print(name, results, flush=True)
    return results


def execute(folder, names):
    snapshot = folder / "snapshot"
    snapshot.mkdir()
    for source in ("src", "public"):
        shutil.copytree(ROOT / source, snapshot / source)
    for source in ("package.json", "package-lock.json", "postcss.config.mjs", "astro.config.mjs"):
        shutil.copy(ROOT / source, snapshot)
    shutil.copytree(ROOT / "node_modules", folder / "node_modules", symlinks=True,
                    ignore=shutil.ignore_patterns(".vite*", ".astro", ".cache"))
    with ThreadPoolExecutor(max_workers=2) as pool:
        results = dict(zip(names, pool.map(lambda name: run(folder, name), names)))
    (folder / "results.json").write_text(json.dumps(results, ensure_ascii=False, indent=2))
    failures = [k for k, v in results.items() if "error" in v]
    print(f"{len(results) - len(failures)}/{len(results)} passed", failures)
    return bool(failures)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, help="지정하면 새 디렉터리에 검사 파일을 남깁니다.")
    parser.add_argument("cases", nargs="*", help="선택할 조합 이름. 기본값은 전체입니다.")
    args = parser.parse_args()
    names = args.cases or list(CASES)
    if set(names) - CASES.keys() or len(names) != len(set(names)):
        parser.error("알 수 없거나 중복된 조합입니다.")
    if args.output:
        args.output.mkdir()
        raise SystemExit(execute(args.output.resolve(), names))
    with tempfile.TemporaryDirectory(prefix="blog-author-") as directory:
        raise SystemExit(execute(Path(directory), names))
