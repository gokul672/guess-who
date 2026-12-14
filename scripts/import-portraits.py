#!/usr/bin/env python3
"""Import only identity-checked, openly licensed Wikimedia Commons portraits.
No scraping of search engines, no arbitrary external photo links, no secrets.
Missing or uncertain identities remain text/initials in the game.
"""
import html
import io
import json
import os
import re
import subprocess
import time
import unicodedata
from pathlib import Path
from urllib.parse import urlparse
import requests
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "photos"
OUT.mkdir(exist_ok=True)
MANIFEST = OUT / "manifest.json"
BASE = "https://github.com/gokul672/guess-who"
S = requests.Session()
S.headers["User-Agent"] = "GuessWhoPortraitImporter/2.0 (" + BASE + "; game portrait attribution and local caching)"
Image.MAX_IMAGE_PIXELS = 36_000_000
people = json.loads(subprocess.check_output(["node", "-e", "process.stdout.write(JSON.stringify(require('./data.js').people))"], cwd=ROOT, text=True))
records = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
records = {p["id"]: records[p["id"]] for p in people if p["id"] in records and records[p["id"]].get("name") == p["name"] and (ROOT / records[p["id"]]["file"]).is_file()}
OVERRIDES = {
    "Vijay": "Vijay (actor)", "Vikram": "Vikram (actor)", "Vivek": "Vivek (actor)",
    "Arya": "Arya (actor)", "Vishal": "Vishal (actor)", "Sasikumar": "M. Sasikumar",
    "Siddharth": "Siddharth (actor)", "Prabhu": "Prabhu (actor)", "Soori": "Soori (actor)",
    "Shankar": "S. Shankar", "Bala": "Bala (director)", "Ram": "Ram (director)",
    "Kathir": "Kathir (actor)", "Meena": "Meena (actress)", "Roja": "Roja (actress)",
    "Simran": "Simran (actress)", "Sneha": "Sneha (actress)", "Laila": "Laila (actress)",
    "Abhirami": "Abhirami (actress)", "Padmini": "Padmini (actress)", "Savitri": "Savitri (actress)",
    "Manorama": "Manorama (Tamil actress)", "J. Mahendran": "Mahendran (filmmaker)",
    "Nassar": "Nassar (actor)", "Parthiban": "R. Parthiban", "Nani": "Nani (actor)",
    "Yash": "Yash (actor)", "Upendra": "Upendra (actor)", "Dileep": "Dileep",
    "Rajkumar": "Rajkumar (actor)", "Krishna": "Krishna (Telugu actor)",
    "Vishnuvardhan": "Vishnuvardhan (actor)", "N. T. Rama Rao Jr.": "N. T. Rama Rao Jr.",
    "Govinda": "Govinda (actor)", "Tabu": "Tabu (actress)", "Rekha": "Rekha",
    "Ronaldo Nazário": "Ronaldo (Brazilian footballer)", "Rodri": "Rodri (footballer, born 1996)",
    "Xavi Hernández": "Xavi", "Luís Nani": "Nani (footballer)",
    "Pepe": "Pepe (footballer, born 1983)", "Raúl González": "Raúl (footballer)",
    "Luis Figo": "Luís Figo", "Steve Smith": "Steve Smith (cricketer)",
    "David Warner": "David Warner (cricketer)", "Abhishek Sharma": "Abhishek Sharma (cricketer)",
    "PV Sindhu": "P. V. Sindhu", "D. Gukesh": "Gukesh Dommaraju",
    "Kimi Räikkönen": "Kimi Räikkönen", "The Undertaker": "The Undertaker",
    "Yuvan Shankar Raja": "Yuvan Shankar Raja", "Velu Nachiyar": "Velu Nachiyar",
}
PATTERNS = {
    "Business figures": r"business|entrepreneur|investor|executive|industrialist|founder|philanthropist|engineer|billionaire|computer scientist",
    "Tamil cinema": r"actor|actress|director|screenwriter|film|composer|comedian|singer",
    "Bollywood": r"actor|actress|director|film|composer|comedian|singer",
    "Other Indian cinema": r"actor|actress|director|film|composer|comedian|singer",
    "Hollywood": r"actor|actress|director|film|comedian|martial artist|wrestler",
    "Football": r"football|soccer",
    "Cricket": r"cricket",
    "Other sports": r"racing|driver|athlete|basketball|tennis|boxer|boxing|wrestl|martial|fighter|badminton|javelin|chess|swimmer|gymnast|motorcycle",
    "Science and invention": r"physicist|scientist|mathematician|astronomer|chemist|inventor|engineer|biologist|naturalist|computer|polymath",
    "Historical and public figures": r"politician|statesman|president|prime minister|monarch|queen|king|emperor|general|activist|revolutionary|leader|philosopher|nurse|nun|reformer|lawyer|ruler|social reform|religious",
    "Music and entertainment": r"singer|rapper|musician|composer|record producer|songwriter|vocalist|music director|performer",
}
def plain(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]*>", " ", x or ""))).strip()

def norm(s):
    return re.sub(r"[\W_]+", "", "".join(c for c in unicodedata.normalize("NFKD", s).casefold() if not unicodedata.combining(c)))

def batches(a, n=20):
    for i in range(0, len(a), n):
        yield a[i:i+n]

def request(url, params=None, image=False):
    for attempt in range(6):
        time.sleep(0.65)
        try:
            with S.get(url, params=params, timeout=(12, 45), stream=image) as r:
                if r.status_code in (429, 500, 502, 503, 504):
                    delay = r.headers.get("Retry-After", "")
                    time.sleep(min(120, max(3, int(delay) if delay.isdigit() else 3*2**attempt)))
                    continue
                r.raise_for_status()
                if image:
                    if urlparse(r.url).hostname != "upload.wikimedia.org":
                        raise ValueError("Unexpected image host")
                    result = bytearray()
                    for chunk in r.iter_content(65536):
                        result.extend(chunk)
                        if len(result) > 8_000_000:
                            raise ValueError("Image exceeds limit")
                    return bytes(result)
                obj = r.json()
                if obj.get("error", {}).get("code") in ("maxlag", "ratelimited"):
                    time.sleep(min(120, 5*2**attempt))
                    continue
                if "error" in obj:
                    raise ValueError(str(obj["error"])[:200])
                return obj
        except (requests.RequestException, ValueError) as exc:
            if attempt == 5:
                raise
            print("Retry:", str(exc)[:140], flush=True)
            time.sleep(min(60, 3*2**attempt))
    raise RuntimeError("Wikimedia unavailable or rate limited")

def api(host, **params):
    return request("https://" + host + "/w/api.php", {"format":"json", "formatversion":"2", "maxlag":"5", **params})

def resolved_pages(query):
    q = query.get("query", {})
    links = {norm(x["from"]): x["to"] for key in ("normalized", "redirects") for x in q.get(key, [])}
    pages = {norm(x["title"]): x for x in q.get("pages", []) if not x.get("missing") and "invalid" not in x}
    def resolve(title):
        current = title
        for _ in range(8):
            dest = links.get(norm(current))
            if not dest or norm(dest) == norm(current):
                break
            current = dest
        return pages.get(norm(current))
    return resolve

def save():
    tmp = MANIFEST.with_suffix(".tmp")
    tmp.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(MANIFEST)
    def md(s):
        return str(s or "").replace("\\", "\\\\").replace("[", "\\[").replace("]", "\\]").replace("|", "\\|").replace("\n", " ")
    lines = ["# Celebrity portrait credits", "", "The game stores resized WebP derivatives of Wikimedia Commons images; source and licensing information are listed below. Portraits of historical people may be artworks or statues rather than photographs.", "", f"Verified image records: {len(records)} / {len(people)}.", "", "| Celebrity | Original source / author | License | Changes |", "|---|---|---|---|"]
    for p in people:
        x = records.get(p["id"])
        if x:
            author = md(x.get("author", "")) or "See source"
            license_text = md(x["license"])
            license_url = x.get("licenseUrl", "")
            lic = f"[{license_text}]({license_url})" if license_url.startswith("https://") else license_text
            lines.append(f"| {md(p['name'])} | [{md(x.get('title') or 'Commons file')}]({x['source']}) — {author} | {lic} | Resized, converted to WebP |")
    (OUT/"CREDITS.md").write_text("\n".join(lines)+"\n", encoding="utf-8")

pending = [p for p in people if p["id"] not in records]
print(f"{len(records)} existing portraits; {len(pending)} pending", flush=True)
for group in batches(pending):
    try:
        pages = resolved_pages(api("en.wikipedia.org", action="query", prop="pageprops", redirects="1", titles="|".join(OVERRIDES.get(p["name"], p["name"]) for p in group)))
        matched = []
        for p in group:
            page = pages(OVERRIDES.get(p["name"], p["name"]))
            if not page:
                continue
            props = page.get("pageprops", {})
            qid = props.get("wikibase_item")
            if qid and "disambiguation" not in props:
                matched.append((p, qid))
        if not matched:
            continue
        entities = api("www.wikidata.org", action="wbgetentities", ids="|".join(dict.fromkeys(qid for _, qid in matched)), props="descriptions|claims", languages="en").get("entities", {})
        files = []
        for p, qid in matched:
            entity = entities.get(qid, {})
            desc = entity.get("descriptions", {}).get("en", {}).get("value", "").casefold()
            claims = entity.get("claims", {})
            def values(prop):
                return [x.get("mainsnak", {}).get("datavalue", {}).get("value") for x in claims.get(prop, []) if x.get("rank") != "deprecated"]
            if not re.search(PATTERNS[p["category"]], desc):
                continue
            if not any(isinstance(x, dict) and x.get("id") == "Q5" for x in values("P31")):
                continue
            photo = next((x for x in values("P18") if isinstance(x, str) and x.lower().endswith((".jpg",".jpeg",".png",".webp",".tif",".tiff"))), None)
            if photo:
                files.append((p, "File:"+photo))
        if not files:
            continue
        info = resolved_pages(api("commons.wikimedia.org", action="query", prop="imageinfo", redirects="1", titles="|".join(dict.fromkeys(f for _,f in files)), iiprop="url|extmetadata|mime", iiurlwidth="320", iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist|Attribution|Credit|Restrictions"))
        for p, title in files:
            try:
                page = info(title)
                if not page:
                    continue
                meta = (page.get("imageinfo") or [{}])[0]
                ext = meta.get("extmetadata", {})
                def attr(k):
                    return plain(ext.get(k, {}).get("value", ""))
                license_name = attr("LicenseShortName")
                license_url = attr("LicenseUrl")
                author = attr("Attribution") or attr("Artist")
                if not re.fullmatch(r"(?:CC BY(?:-SA)?(?: \d\.\d)?(?: [A-Za-z]{2,4})?|CC0(?: 1\.0)?|Public domain|PDM(?: 1\.0)?)", license_name, re.I):
                    continue
                if license_name.upper().startswith("CC BY") and (not author or urlparse(license_url).hostname != "creativecommons.org"):
                    continue
                if license_url.startswith("http://creativecommons.org/"):
                    license_url = "https://" + license_url[len("http://"):]
                if not license_url.startswith("https://"):
                    license_url = ""
                source = meta.get("descriptionurl", "")
                image = meta.get("thumburl") or meta.get("url", "")
                if urlparse(source).hostname != "commons.wikimedia.org" or urlparse(source).scheme != "https" or urlparse(image).hostname != "upload.wikimedia.org" or urlparse(image).scheme != "https":
                    continue
                blob = request(image, image=True)
                with Image.open(io.BytesIO(blob)) as im:
                    im = ImageOps.exif_transpose(im)
                    im.thumbnail((320, 400), Image.Resampling.LANCZOS)
                    im = im.convert("RGB")
                    target = OUT/(p["id"]+".webp")
                    im.save(target, format="WEBP", quality=84, method=4)
                records[p["id"]] = {"name":p["name"],"file":"photos/"+p["id"]+".webp","source":source,"title":page["title"],"author":author,"license":license_name,"licenseUrl":license_url,"changes":"Resized, converted to WebP"}
                print("Saved", p["name"], flush=True)
            except (requests.RequestException, RuntimeError, ValueError, OSError, Image.DecompressionBombError) as exc:
                print("Skip", p["name"], str(exc)[:160], flush=True)
        save()
    except (requests.RequestException, RuntimeError, ValueError) as exc:
        print("Stopped after a failed batch:", str(exc)[:200], flush=True)
        break
save()
print(f"Verified local assets: {len(records)} / {len(people)}", flush=True)
if not records:
    raise SystemExit("No eligible portraits downloaded; no false photo records published.")
