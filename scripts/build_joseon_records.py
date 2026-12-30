"""Join data/joseon_records into the JSON the Joseon records page reads."""
import csv
import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'data/joseon_records'
OUT = ROOT / 'app/public/data/joseon-records.json'
SOURCES = ('yongbieocheonga', 'sillok')
CATEGORIES = ('lexical', 'toponym', 'title_clan', 'person')


def table(name):
    with open(SRC / f'{name}.tsv', encoding='utf-8', newline='') as file:
        return list(csv.DictReader(file, delimiter='\t', quoting=csv.QUOTE_NONE))


jurchen = {row[0] for row in json.loads(gzip.decompress((ROOT / 'app/data/jurchen.json.gz').read_bytes()))['rows']}
entries = {}
for row in table('entries'):
    if row['n'] in entries:
        raise ValueError(f"entry {row['n']}: duplicate entry id")
    if row['source'] not in SOURCES:
        raise ValueError(f"entry {row['n']}: unknown source {row['source']}")
    if row['category'] not in CATEGORIES:
        raise ValueError(f"entry {row['n']}: unknown category {row['category']}")
    if row['head'] not in row['text']:
        raise ValueError(f"entry {row['n']}: {row['head']} is not in its text")
    entries[row['n']] = {
        'n': int(row['n']),
        'source': row['source'],
        'citation': row['citation'],
        'category': row['category'],
        'head': row['head'],
        **({'hangul': row['hangul']} if row['hangul'] else {}),
        **({'zhAlt': row['zh_alt']} if row.get('zh_alt') else {}),
        'text': row['text'],
        **({'note': row['note']} if row['note'] else {}),
        'identifications': [],
    }

for row in table('identifications'):
    entry = entries[row['n']]
    if row['part'] not in entry['text']:
        raise ValueError(f"identification of {row['n']}: {row['part']} is not in the text")
    if unknown := set(row['spelling']) - jurchen:
        raise ValueError(f"identification of {row['n']}: {unknown} is not in the Jurchen block")
    if row['status'] not in ('', 'uncertain'):
        raise ValueError(f"identification of {row['n']}: status {row['status']}")
    if not row['source'] or not row['page']:
        raise ValueError(f"identification of {row['n']}: missing source or page")
    entry['identifications'].append(
        {key: row[key] for key in ('part', 'spelling', 'reading', 'gloss', 'attested', 'source', 'page') if row[key]}
        | ({'uncertain': True} if row['status'] else {})
    )

OUT.write_text(json.dumps(list(entries.values()), ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print(
    len(entries),
    'entries,',
    sum(1 for e in entries.values() if e['identifications']),
    'identified,',
    OUT.stat().st_size,
    'bytes ->',
    OUT.relative_to(ROOT),
)
