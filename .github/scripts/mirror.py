#!/usr/bin/env python3
"""Mirror https://paramount-draft.vercel.app into this repository as a static site.

Pages are saved as <path>/index.html. Assets (css/js/images/fonts) are saved at
their original URL paths. /_next/image optimizer URLs are NOT rewritten in the
HTML -- the original public file behind each optimizer URL is downloaded instead,
and server.py implements the /_next/image route locally.
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from collections import deque
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from bs4 import BeautifulSoup

BASE = "https://paramount-draft.vercel.app"
HOST = urllib.parse.urlparse(BASE).netloc
ROOT = Path.cwd()
MAX_PAGES = 40
SEED_PAGES = [
    "/",
    "/courses",
    "/about",
    "/contact",
    "/blogs",
    "/updates",
    "/eligibility",
]
EXTRA_ASSETS = [
    "/favicon.ico",
    "/robots.txt",
    "/sitemap.xml",
    "/manifest.json",
    "/site.webmanifest",
    "/Logo.png",
]
UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)

FILE_EXTS = {
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".ico", ".avif",
    ".css", ".js", ".mjs", ".map", ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp4", ".webm", ".mp3", ".wav", ".txt", ".xml", ".json", ".pdf",
    ".webmanifest",
}

OPT_RE = re.compile(r"_next/image\?url=([^&\"'\s\\)]+)")
STATIC_RE = re.compile(r"/_next/static/[A-Za-z0-9_.\-/%]+")
PUBLIC_RE = re.compile(
    r"['\"](/[A-Za-z0-9_.\-/%]+\.(?:png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|"
    r"eot|mp4|mp3|css|js|json|xml|txt|webmanifest))['\"]"
)
CSS_URL_RE = re.compile(
    r"url\(\s*['\"]?([^'\"\s)]+\.(?:png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|"
    r"eot))['\"]?\s*\)"
)
BUILD_ID_RE = re.compile(r'"buildId"\s*:\s*"([^"]+)"')

asset_urls: dict[str, Path] = {}
visited_pages: set[str] = set()
page_queue: deque[str] = deque()
page_files: dict[str, str] = {}
html_bodies: dict[str, str] = {}
warnings: list[str] = []


def log(*args: object) -> None:
    print(*args, flush=True)


def http_get(url: str, timeout: int = 45, tries: int = 3):
    last: Exception | None = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return (
                    resp.status,
                    (resp.headers.get("Content-Type") or ""),
                    resp.read(),
                )
        except Exception as exc:  # noqa: BLE001
            last = exc
            time.sleep(1.5 * (i + 1))
    assert last is not None
    raise last


def normalize(raw: str, ref: str) -> str | None:
    """Absolute same-origin URL for raw resolved against ref, else None."""
    raw = raw.strip()
    if not raw or raw.startswith(
        ("data:", "blob:", "javascript:", "mailto:", "tel:", "#")
    ):
        return None
    absu = urllib.parse.urljoin(ref, raw)
    parsed = urllib.parse.urlparse(absu)
    if parsed.scheme not in ("http", "https"):
        return None
    netloc = parsed.netloc or HOST
    if netloc.lower() != HOST.lower():
        return None
    return urllib.parse.urlunparse(
        ("https", HOST, parsed.path, parsed.params, parsed.query, "")
    )


def local_path_for(url: str) -> Path | None:
    path = urllib.parse.unquote(urllib.parse.urlparse(url).path)
    if not path or path.endswith("/"):
        return None
    target = (ROOT / path.lstrip("/")).resolve()
    try:
        target.relative_to(ROOT.resolve())
    except ValueError:
        return None
    return target


def queue_page(path: str) -> None:
    path = path.split("#", 1)[0].split("?", 1)[0]
    if not path:
        path = "/"
    if not path.startswith("/"):
        path = "/" + path
    if path in visited_pages:
        return
    if path in page_queue:
        return
    if len(visited_pages) + len(page_queue) >= MAX_PAGES:
        return
    page_queue.append(path)


def queue_asset(raw: str, ref: str) -> bool:
    norm = normalize(raw, ref)
    if norm is None:
        return False
    parsed = urllib.parse.urlparse(norm)
    if parsed.path == "/_next/image":
        orig = urllib.parse.parse_qs(parsed.query).get("url", [""])[0]
        if not orig:
            return False
        if orig.startswith("http") and HOST not in orig:
            warnings.append(f"external optimizer image skipped: {orig}")
            return False
        return queue_asset(orig, norm)
    if norm in asset_urls:
        return False
    local = local_path_for(norm)
    if local is None:
        return False
    asset_urls[norm] = local
    return True


def looks_like_asset(path: str) -> bool:
    ext = os.path.splitext(path)[1].lower()
    return ext in FILE_EXTS


def scan_text(text: str, ref: str) -> None:
    """Queue assets referenced inside HTML/CSS/JS text."""
    decoded = text.replace("\\u002F", "/").replace("\\/", "/")
    for match in OPT_RE.finditer(decoded):
        queue_asset(urllib.parse.unquote(match.group(1)), ref)
    for match in STATIC_RE.finditer(decoded):
        queue_asset(match.group(0), ref)
    for match in PUBLIC_RE.finditer(decoded):
        queue_asset(match.group(1), ref)
    for match in CSS_URL_RE.finditer(decoded):
        queue_asset(match.group(1), ref)


def extract_page_links(html: str, page_url: str) -> None:
    soup = BeautifulSoup(html, "html.parser")
    for tag in soup.find_all(True):
        for attr in (
            "src",
            "href",
            "srcset",
            "poster",
            "content",
            "data-src",
            "data-srcset",
            "imagesrcset",
            "data-lazy-src",
        ):
            value = tag.get(attr)
            if not value or not isinstance(value, str):
                continue
            if "srcset" in attr:
                for entry in value.split(","):
                    entry = entry.strip()
                    if not entry:
                        continue
                    url_part = entry.split()[0]
                    handle_reference(
                        url_part,
                        page_url,
                        is_anchor=(tag.name in ("a", "link", "form")),
                    )
            else:
                handle_reference(
                    value,
                    page_url,
                    is_anchor=(tag.name in ("a", "link", "form")),
                )


def handle_reference(raw: str, ref: str, is_anchor: bool) -> None:
    norm = normalize(raw, ref)
    if norm is None:
        return
    parsed = urllib.parse.urlparse(norm)
    if parsed.path == "/_next/image":
        queue_asset(norm, ref)
        return
    if looks_like_asset(parsed.path):
        queue_asset(norm, ref)
        return
    # Extensionless: a page when referenced from a navigable tag
    # (anchor, canonical link, form action). Meta content values are not routes.
    if is_anchor:
        queue_page(parsed.path)


def encode_url(url: str) -> str:
    """Percent-encode path segments (spaces etc.) while keeping existing escapes."""
    parsed = urllib.parse.urlparse(url)
    path = urllib.parse.quote(urllib.parse.unquote(parsed.path), safe="/%")
    return urllib.parse.urlunparse(
        (parsed.scheme, parsed.netloc, path, parsed.params, parsed.query, "")
    )


def download_one(url: str) -> tuple[str, bool, str]:
    local = asset_urls[url]
    if local.exists() and local.stat().st_size > 0:
        return url, True, "exists"
    try:
        status, _ctype, body = http_get(encode_url(url), tries=2)
        if status != 200 or not body:
            return url, False, f"HTTP {status}"
        local.parent.mkdir(parents=True, exist_ok=True)
        local.write_bytes(body)
        return url, True, f"{len(body)} bytes"
    except Exception as exc:  # noqa: BLE001
        return url, False, str(exc)


def download_all(label: str) -> None:
    todo = [u for u, p in asset_urls.items() if not (p.exists() and p.stat().st_size)]
    if not todo:
        log(f"[assets] {label}: nothing new")
        return
    log(f"[assets] {label}: downloading {len(todo)} files")
    ok = fail = 0
    with ThreadPoolExecutor(max_workers=12) as pool:
        futures = {pool.submit(download_one, u): u for u in todo}
        for fut in as_completed(futures):
            url, success, detail = fut.result()
            if success:
                ok += 1
            else:
                fail += 1
                warnings.append(f"asset failed {url}: {detail}")
                asset_urls.pop(url, None)
    log(f"[assets] {label}: {ok} ok, {fail} failed")


def crawl() -> None:
    for path in SEED_PAGES:
        queue_page(path)
    while page_queue:
        path = page_queue.popleft()
        if path in visited_pages:
            continue
        visited_pages.add(path)
        url = BASE + path
        try:
            status, ctype, body = http_get(url)
        except Exception as exc:  # noqa: BLE001
            warnings.append(f"page failed {path}: {exc}")
            continue
        if status != 200:
            warnings.append(f"page HTTP {status}: {path}")
            continue
        if "html" not in ctype.lower():
            warnings.append(f"non-html at {path} ({ctype}); skipped")
            continue
        html = body.decode("utf-8", "replace")
        html_bodies[path] = html
        rel = "index.html" if path == "/" else path.strip("/") + "/index.html"
        page_files[path] = rel
        dest = ROOT / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(html, encoding="utf-8")
        log(f"[page] {path} -> {rel} ({len(body)} bytes)")

        scan_text(html, url)
        match = BUILD_ID_RE.search(html)
        if match:
            build_id = match.group(1)
            for suffix in ("_buildManifest.js", "_ssgManifest.js", "_ssg.txt"):
                queue_asset(f"/_next/static/{build_id}/{suffix}", url)
        extract_page_links(html, url)

    for extra in EXTRA_ASSETS:
        queue_asset(extra, BASE + "/")


def rescan_downloaded() -> None:
    """Scan downloaded CSS/JS/manifests for further asset references."""
    for _ in range(5):
        candidates = [
            (u, p)
            for u, p in asset_urls.items()
            if p.suffix.lower() in {".css", ".js", ".mjs", ".map", ".json", ".txt"}
            and p.exists()
        ]
        before = len(asset_urls)
        for url, path in candidates:
            try:
                text = path.read_text(encoding="utf-8", errors="replace")
            except Exception:  # noqa: BLE001
                continue
            scan_text(text, url)
        if len(asset_urls) == before:
            break
        download_all("rescan")


def main() -> int:
    log(f"Mirroring {BASE} into {ROOT}")
    crawl()
    log(f"[crawl] {len(page_files)} pages, {len(asset_urls)} assets queued")
    download_all("initial")
    rescan_downloaded()

    # Fail the job if the homepage or core pages are missing.
    for required in ("/", "/courses", "/about", "/contact"):
        if required not in page_files:
            log(f"FATAL: required page missing: {required}")
            return 1

    manifest = {
        "source": BASE,
        "pages": page_files,
        "asset_count": len(asset_urls),
        "warnings": warnings[:100],
    }
    (ROOT / ".mirror-manifest.json").write_text(
        json.dumps(manifest, indent=2), encoding="utf-8"
    )
    log(f"[done] pages={len(page_files)} assets={len(asset_urls)} "
        f"warnings={len(warnings)}")
    for warning in warnings[:30]:
        log("  warn:", warning)
    return 0


if __name__ == "__main__":
    sys.exit(main())
