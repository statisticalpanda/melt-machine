"""Publish a new version while keeping the old one openable.

  python3 release.py "Short name" path/to/new/index.html

The page that is live now moves to v/<number>/ with a link back to the latest, the new page becomes
index.html, and the Versions menu is updated. Commit and push afterwards. The 12 newest are kept.
"""
import datetime, pathlib, re, shutil, sys, zoneinfo

ROOT = pathlib.Path(__file__).parent
MARK = re.compile(r'/\*VERS\*/\n.*?\n/\*END\*/', re.S)
BACK = '''<style>#latest{position:fixed;top:8px;left:8px;z-index:99;background:#ffd23f;color:#250a3d;border:2px solid #250a3d;border-radius:99px;padding:8px 14px;font:500 14px/1.2 system-ui,sans-serif;text-decoration:none}body.screen #latest{display:none}</style><a id="latest" href="../../">Version %d. Back to latest</a>
</body>'''


def parse(text):
    block = MARK.search(text)
    rows = re.findall(r"\[(\d+),'((?:[^'\\]|\\.)*)','([^']*)'\]", block.group(0)) if block else []
    return [(int(n), name.replace("\\'", "'"), when) for n, name, when in rows if int(n)]


def quote(row):
    return "[%d,'%s','%s']" % (row[0], row[1].replace("\\", "").replace("'", "\\'"), row[2])


def archive(text, row):
    folder = ROOT / 'v' / str(row[0])
    folder.mkdir(parents=True, exist_ok=True)
    (folder / 'index.html').write_text(text.replace('</body>', BACK % row[0], 1))


def write(text, rows):
    block = '/*VERS*/\nconst BUILD=%s,VERS=[%s];\n/*END*/' % (quote(rows[0]), ','.join(map(quote, rows[1:])))
    return MARK.sub(lambda _: block, text, count=1)


def now():
    return datetime.datetime.now(zoneinfo.ZoneInfo('America/New_York')).strftime('%b %-d, %-I:%M %p')


if __name__ == '__main__':
    name, source = sys.argv[1], pathlib.Path(sys.argv[2])
    live = (ROOT / 'index.html').read_text()
    rows = parse(live)
    archive(live, rows[0])
    rows = [(rows[0][0] + 1, name, now())] + rows
    for old in rows[13:]:
        shutil.rmtree(ROOT / 'v' / str(old[0]), ignore_errors=True)
    page = write(source.read_text(), rows[:13])
    (ROOT / 'index.html').write_text(page)
    source.write_text(page)
    print('Version', rows[0][0], 'is ready;', len(rows[:13]) - 1, 'earlier ones kept')
