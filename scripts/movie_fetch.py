#!/usr/bin/env python3
"""Скачивает с IMDb постер и кадры фильма для /movies/ и печатает запись для movies.js.

  pip install pillow
  python3 scripts/movie_fetch.py tt0158983 [tt... ...] [--stills 5]

Картинки: movies/img/posters/<id>-{200,400}.webp, movies/img/stills/<id>-<n>-{320,640,1280}.webp
"""
import argparse
import io
import json
import os
import sys
import urllib.parse
import urllib.request

from PIL import Image, ImageFile

ImageFile.LOAD_TRUNCATED_IMAGES = True

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "movies", "img")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"
POSTER_W = (200, 400)
STILL_W = (320, 640, 1280)
QUERY = """query($id: ID!) { title(id: $id) {
  titleText { text } originalTitleText { text } releaseYear { year endYear } titleType { id }
  genres { genres { text } } primaryImage { url }
  images(first: 40, filter: { types: ["still_frame"] }) { edges { node { url width height } } }
} }"""


def get(url, data=None, headers=None):
    req = urllib.request.Request(url, data=data, headers={"User-Agent": UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def imdb(tt):
    body = json.dumps({"query": QUERY, "variables": {"id": tt}}).encode()
    res = json.loads(get("https://caching.graphql.imdb.com/", body, {
        "content-type": "application/json",
        "x-imdb-client-name": "imdb-web-next",
        "origin": "https://www.imdb.com",
    }))
    return res["data"]["title"]


def ru_title(tt):
    q = 'SELECT ?l WHERE { ?f wdt:P345 "%s"; rdfs:label ?l. FILTER(lang(?l)="ru") }' % tt
    url = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": q, "format": "json"})
    try:
        rows = json.loads(get(url, headers={"User-Agent": "kuleshovms-site/1.0 (https://kuleshovms.site)"}))
    except OSError as e:
        print("wikidata: %s — русское название впиши руками" % e, file=sys.stderr)
        return None
    rows = rows["results"]["bindings"]
    return rows[0]["l"]["value"] if rows else None


def save(url, path_tpl, widths, ratio=None):
    im = Image.open(io.BytesIO(get(url))).convert("RGB")
    if ratio:
        w, h = im.size
        if w / h > ratio:
            nw = round(h * ratio)
            im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
        else:
            nh = round(w / ratio)
            im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    if "%tiny" in path_tpl:
        tw = 24
        im.resize((tw, round(tw * im.height / im.width)), Image.LANCZOS).save(path_tpl % "tiny", "WEBP", quality=60, method=6)
    for w in widths:
        h = round(w * im.height / im.width)
        im.resize((w, h), Image.LANCZOS).save(path_tpl % w, "WEBP", quality=72, method=6)


def fetch(tt, n_stills):
    t = imdb(tt)
    os.makedirs(os.path.join(ROOT, "posters"), exist_ok=True)
    os.makedirs(os.path.join(ROOT, "stills"), exist_ok=True)
    save(t["primaryImage"]["url"], os.path.join(ROOT, "posters", tt + "-%s.webp"), POSTER_W, 2 / 3)
    have = set()
    d = os.path.join(ROOT, "stills")
    if os.path.isdir(d):
        have = {f for f in os.listdir(d) if f.startswith(tt + "-") and f.endswith("-640.webp")}
    stills = [e["node"] for e in t["images"]["edges"] if 1.3 <= e["node"]["width"] / e["node"]["height"] <= 2.6]
    stills = stills[len(have):]
    n = 0
    for s in stills:
        if n == n_stills:
            break
        try:
            save(s["url"], os.path.join(ROOT, "stills", "%s-%d-%%s.webp" % (tt, n + 1)), STILL_W, 16 / 9)
            n += 1
        except OSError as e:
            print("%s: кадр пропущен (%s)" % (tt, e), file=sys.stderr)
    en = t["originalTitleText"]["text"] or t["titleText"]["text"]
    ry = t.get("releaseYear") or {}
    extra = {}
    if t["titleType"]["id"] in ("tvSeries", "tvMiniSeries"):
        extra = {"type": "series", "yearEnd": ry.get("endYear")}
    return {
        "imdb": tt,
        "title": {"en": en, "ru": ru_title(tt) or en},
        "year": ry.get("year"),
        **{k: v for k, v in extra.items() if v},
        "genres": [g["text"] for g in t["genres"]["genres"]][:3],
        "stills": n,
    }


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("ids", nargs="+")
    ap.add_argument("--stills", type=int, default=5)
    a = ap.parse_args()
    for tt in a.ids:
        print(json.dumps(fetch(tt, a.stills), ensure_ascii=False) + ",", flush=True)
