#!/usr/bin/env python3
"""
Build EPrints 3.3.x EPM packages for Teliksandi Theme:
  - dist/teliksandi_theme-2.0.0.epm   (self-contained Bazaar upload XML with base64 <data>)
  - dist/teliksandi_theme.epmi        (metadata-only installed manifest)
Also generates src/static/images/epm/teliksandi_theme.png (96x96 PNG icon).
"""
import base64
import datetime
import hashlib
import mimetypes
import os
import struct
import xml.etree.ElementTree as ET
import zlib
from xml.sax.saxutils import escape

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
SRC_DIR = os.path.join(ROOT_DIR, "src")
DIST_DIR = os.path.join(ROOT_DIR, "dist")

EPMID = "teliksandi_theme"
VERSION = "2.0.5"
TITLE = "Teliksandi Theme"
CONTROLLER = "EPMC::TeliksandiTheme"
HOME_PAGE = "https://github.com/ariskurniawan-bit/teliksandi-theme"
ICON_REL = f"images/epm/{EPMID}.png"
ICON_SRC_REL = f"static/{ICON_REL}"

DESCRIPTION = (
    "Dual-surface theme for EPrints 3.3.x: preserves UNSOED Deep Navy + Gold frontend "
    "with bundled self-hosted Plus Jakarta Sans WOFF2 font (zero external requests), "
    "and transforms the backend (/cgi/users/*) into a modern Hybrid App-Shell Dashboard "
    "featuring a collapsible Deep Navy sidebar, Admin Tools card grid, semantic status pills, "
    "and bundled inline vector SVG icons replacing legacy 2005 EPrints icons. 100% reversible."
)


def make_png_icon(path: str, size: int = 96) -> None:
    """Create a crisp 96x96 RGBA PNG icon showing an App-Shell sidebar + UNSOED Navy/Gold badge."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    buf = bytearray(size * size * 4)

    def blend_pixel(x: int, y: int, r: int, g: int, b: int, a: float) -> None:
        if x < 0 or y < 0 or x >= size or y >= size or a <= 0:
            return
        idx = (y * size + x) * 4
        oa = buf[idx + 3] / 255.0
        na = a + oa * (1.0 - a)
        if na <= 0:
            return
        buf[idx] = int((r * a + buf[idx] * oa * (1.0 - a)) / na)
        buf[idx + 1] = int((g * a + buf[idx + 1] * oa * (1.0 - a)) / na)
        buf[idx + 2] = int((b * a + buf[idx + 2] * oa * (1.0 - a)) / na)
        buf[idx + 3] = int(min(255, na * 255))

    def fill_rounded_rect(x1, y1, x2, y2, rad, r, g, b, a=1.0):
        for y in range(max(0, int(y1 - 2)), min(size, int(y2 + 3))):
            for x in range(max(0, int(x1 - 2)), min(size, int(x2 + 3))):
                cx = max(x1 + rad, min(x2 - rad, x))
                cy = max(y1 + rad, min(y2 - rad, y))
                d = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
                if d <= rad + 0.8:
                    aa = max(0.0, min(1.0, rad + 0.8 - d)) * a
                    blend_pixel(x, y, r, g, b, aa)

    # Outer Deep Navy (#071e3d) rounded badge
    fill_rounded_rect(2, 2, size - 3, size - 3, 20.0, 7, 30, 61, 1.0)
    # Left App-Shell sidebar accent strip (#0b2e59) & Gold active pill (#f5b800)
    fill_rounded_rect(10, 12, 31, size - 13, 8.0, 11, 46, 89, 1.0)
    fill_rounded_rect(14, 20, 27, 26, 3.0, 245, 184, 0, 1.0)
    fill_rounded_rect(14, 32, 25, 36, 2.0, 255, 255, 255, 0.55)
    fill_rounded_rect(14, 42, 25, 46, 2.0, 255, 255, 255, 0.4)
    fill_rounded_rect(14, 52, 25, 56, 2.0, 255, 255, 255, 0.4)
    # Right bright workspace canvas (#ffffff) with HyperLab-style cards
    fill_rounded_rect(35, 12, size - 11, size - 13, 10.0, 255, 255, 255, 0.98)
    fill_rounded_rect(42, 20, 76, 27, 3.0, 11, 46, 89, 0.9)
    fill_rounded_rect(42, 34, 60, 52, 5.0, 238, 244, 251, 1.0)
    fill_rounded_rect(63, 34, 80, 52, 5.0, 254, 249, 231, 1.0)
    fill_rounded_rect(42, 57, 80, 76, 5.0, 248, 250, 252, 1.0)
    fill_rounded_rect(47, 63, 66, 68, 2.5, 11, 46, 89, 0.45)

    def chunk(tag: bytes, data: bytes) -> bytes:
        return struct.pack("!I", len(data)) + tag + data + struct.pack("!I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    raw_rows = b"".join(b"\x00" + bytes(buf[y * size * 4:(y + 1) * size * 4]) for y in range(size))
    ihdr = struct.pack("!IIBBBBB", size, size, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw_rows, 9)) + chunk(b"IEND", b"")
    with open(path, "wb") as fh:
        fh.write(png)


def detect_mime(rel_path: str) -> str:
    if rel_path.endswith(".pm") or rel_path.endswith(".pl") or "/bin/" in rel_path or "/cgi/" in rel_path:
        return "text/x-perl"
    if rel_path.endswith(".xml"):
        return "application/xml"
    if rel_path.endswith(".js"):
        return "application/javascript"
    if rel_path.endswith(".css"):
        return "text/css"
    if rel_path.endswith(".woff2"):
        return "font/woff2"
    if rel_path.endswith(".png"):
        return "image/png"
    mt, _ = mimetypes.guess_type(rel_path)
    return mt or "text/plain"


def build_package(include_data: bool) -> str:
    now_str = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M:%S")
    file_entries = []
    for dirpath, _, filenames in os.walk(SRC_DIR):
        for fn in sorted(filenames):
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, SRC_DIR).replace(os.sep, "/")
            raw = open(full, "rb").read()
            md5 = hashlib.md5(raw).hexdigest()
            st = os.stat(full)
            mtime = datetime.datetime.fromtimestamp(st.st_mtime, datetime.timezone.utc).strftime("%Y-%m-%d %H:%M:%S")
            file_entries.append({
                "rel": rel,
                "mime": detect_mime(rel),
                "hash": md5,
                "size": len(raw),
                "mtime": mtime,
                "b64": base64.encodebytes(raw).decode("ascii").rstrip("\n") if include_data else None,
            })

    file_entries.sort(key=lambda x: x["rel"])

    lines = [
        "<?xml version='1.0' encoding='utf-8'?>",
        f"<epm id='http://bazaar.eprints.org/id/epm/{EPMID}' xmlns='http://eprints.org/ep2/data/2.0'>",
        f"  <epmid>{EPMID}</epmid>",
        f"  <uri>http://bazaar.eprints.org/id/epm/{EPMID}</uri>",
        "  <documents>",
        "    <document id='http://bazaar.eprints.org/id/document/1'>",
        "      <docid>1</docid>",
        "      <rev_number>1</rev_number>",
        "      <files>",
    ]

    fid = 1
    icon_entry = None
    for fe in file_entries:
        if fe["rel"] == ICON_SRC_REL:
            icon_entry = fe
        lines.extend([
            f"        <file id='http://bazaar.eprints.org/id/file/{fid}'>",
            f"          <fileid>{fid}</fileid>",
            "          <datasetid>document</datasetid>",
            "          <objectid>1</objectid>",
            f"          <filename>{escape(fe['rel'])}</filename>",
            f"          <mime_type>{escape(fe['mime'])}</mime_type>",
            f"          <hash>{fe['hash']}</hash>",
            "          <hash_type>MD5</hash_type>",
            f"          <filesize>{fe['size']}</filesize>",
            f"          <mtime>{fe['mtime']}</mtime>",
        ])
        if include_data and fe["b64"] is not None:
            lines.append(f"          <data encoding='base64'>{fe['b64']}</data>")
        lines.append("        </file>")
        fid += 1

    lines.extend([
        "      </files>",
        "      <format>other</format>",
        "      <language>en</language>",
        "      <security>public</security>",
        "      <content>install</content>",
        "    </document>",
    ])

    if icon_entry is not None:
        lines.extend([
            "    <document id='http://bazaar.eprints.org/id/document/2'>",
            "      <docid>2</docid>",
            "      <rev_number>1</rev_number>",
            "      <files>",
            f"        <file id='http://bazaar.eprints.org/id/file/{fid}'>",
            f"          <fileid>{fid}</fileid>",
            "          <datasetid>document</datasetid>",
            "          <objectid>2</objectid>",
            f"          <filename>{escape(icon_entry['rel'])}</filename>",
            f"          <mime_type>{escape(icon_entry['mime'])}</mime_type>",
            f"          <hash>{icon_entry['hash']}</hash>",
            "          <hash_type>MD5</hash_type>",
            f"          <filesize>{icon_entry['size']}</filesize>",
            f"          <mtime>{icon_entry['mtime']}</mtime>",
        ])
        if include_data and icon_entry["b64"] is not None:
            lines.append(f"          <data encoding='base64'>{icon_entry['b64']}</data>")
        lines.extend([
            "        </file>",
            "      </files>",
            "      <mime_type>image/png</mime_type>",
            "      <format>image</format>",
            "      <language>en</language>",
            "      <security>public</security>",
            f"      <main>{escape(ICON_SRC_REL)}</main>",
            "      <content>coverimage</content>",
            "    </document>",
        ])

    lines.extend([
        "  </documents>",
        f"  <version>{VERSION}</version>",
        f"  <controller>{CONTROLLER}</controller>",
        "  <creators>",
        "    <item>",
        "      <name>",
        "        <family>Kurniawan</family>",
        "        <given>Aris</given>",
        "      </name>",
        "      <id>repository@unsoed.ac.id</id>",
        "    </item>",
        "  </creators>",
        f"  <datestamp>{now_str}</datestamp>",
        f"  <title>{escape(TITLE)}</title>",
        f"  <description>{escape(DESCRIPTION)}</description>",
        f"  <home_page>{escape(HOME_PAGE)}</home_page>",
        f"  <icon>{escape(ICON_REL)}</icon>",
        "</epm>",
        "",
    ])
    return "\n".join(lines)


def main() -> None:
    os.makedirs(DIST_DIR, exist_ok=True)
    icon_path = os.path.join(SRC_DIR, ICON_SRC_REL)
    make_png_icon(icon_path, 96)

    epm_xml = build_package(include_data=True)
    epmi_xml = build_package(include_data=False)

    ET.fromstring(epm_xml)
    ET.fromstring(epmi_xml)

    epm_out = os.path.join(DIST_DIR, f"{EPMID}-{VERSION}.epm")
    epmi_out = os.path.join(DIST_DIR, f"{EPMID}.epmi")

    with open(epm_out, "w", encoding="utf-8") as fh:
        fh.write(epm_xml)
    with open(epmi_out, "w", encoding="utf-8") as fh:
        fh.write(epmi_xml)

    print(f"Built {epm_out} ({os.path.getsize(epm_out)} bytes)")
    print(f"Built {epmi_out} ({os.path.getsize(epmi_out)} bytes)")
    print(f"Icon {icon_path} ({os.path.getsize(icon_path)} bytes)")


if __name__ == "__main__":
    main()
