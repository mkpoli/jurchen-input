"""Join data/jinshi_glossary into the JSON the glossary page reads."""
import csv
import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / 'data/jinshi_glossary'
OUT = ROOT / 'app/public/data/jinshi-glossary.json'


def table(name):
    with open(SRC / f'{name}.tsv', encoding='utf-8', newline='') as file:
        return list(csv.DictReader(file, delimiter='\t', quoting=csv.QUOTE_NONE))


jurchen = {row[0] for row in json.loads(gzip.decompress((ROOT / 'app/data/jurchen.json.gz').read_bytes()))['rows']}
entries = {}
for row in table('entries'):
    if row['head'] not in row['text']:
        raise ValueError(f"entry {row['n']}: {row['head']} is not in its text")
    entries[row['n']] = {'n': int(row['n']), 'section': row['section'], 'leaf': row['leaf'], 'head': row['head'], 'text': row['text'], **({'note': row['note']} if row['note'] else {}), 'variants': [], 'identifications': []}
for row in table('variants'):
    entry = entries[row['n']]
    if row['yuan'] not in entry['text']:
        raise ValueError(f"variant of {row['n']}: {row['yuan']} is not in the text")
    entry['variants'].append([row['yuan'], row['print_1529']])
for row in table('identifications'):
    entry = entries[row['n']]
    if row['part'] not in entry['text']:
        raise ValueError(f"identification of {row['n']}: {row['part']} is not in the text")
    if unknown := set(row['spelling']) - jurchen:
        raise ValueError(f"identification of {row['n']}: {unknown} is not in the Jurchen block")
    if row['status'] not in ('', 'uncertain'):
        raise ValueError(f"identification of {row['n']}: status {row['status']}")
    entry['identifications'].append({key: row[key] for key in ('part', 'spelling', 'reading', 'gloss', 'attested', 'source', 'page') if row[key]} | ({'uncertain': True} if row['status'] else {}))

OUT.write_text(json.dumps(list(entries.values()), ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print(len(entries), 'entries,', sum(1 for e in entries.values() if e['identifications']), 'identified,', OUT.stat().st_size, 'bytes ->', OUT.relative_to(ROOT))
