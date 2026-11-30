#!/usr/bin/env python3
"""Static server for the mirrored Paramount Merchant Navy site.

Adds one route on top of plain static serving: /_next/image?url=...&w=...&q=...
which serves the original public file behind the URL (mirroring Next.js's
image optimizer closely enough for local viewing).
"""
from __future__ import annotations

import argparse
import mimetypes
import os
import sys
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))

# Extensions whose optimizer route we emulate; anything else falls through.
OPTIMIZED_EXT = {
    ".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg",
}


class MirrorHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    def _serve_file(self, path: str) -> None:
        if not os.path.isfile(path):
            self.send_error(404, "File not found")
            return
        ctype = mimetypes.guess_type(path)[0] or "application/octet-stream"
        try:
            with open(path, "rb") as fh:
                data = fh.read()
        except OSError:
            self.send_error(404, "File not found")
            return
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "public, max-age=3600")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def do_GET(self) -> None:  # noqa: N802
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/_next/image":
            qs = urllib.parse.parse_qs(parsed.query)
            target = (qs.get("url") or [""])[0]
            if not target:
                self.send_error(400, "Missing url parameter")
                return
            # Only allow same-site absolute paths.
            if not target.startswith("/") or target.startswith("//"):
                self.send_error(400, "Unsupported url parameter")
                return
            ext = os.path.splitext(target)[1].lower()
            if ext not in OPTIMIZED_EXT:
                self.send_error(400, "Unsupported image type")
                return
            local = os.path.normpath(os.path.join(ROOT, target.lstrip("/")))
            if not local.startswith(ROOT):
                self.send_error(403, "Forbidden")
                return
            self._serve_file(local)
            return
        super().do_GET()

    def do_HEAD(self) -> None:  # noqa: N802
        self.do_GET()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", 4173)))
    parser.add_argument("--host", default="0.0.0.0")
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), MirrorHandler)
    print(f"Serving {ROOT} on http://{args.host}:{args.port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
