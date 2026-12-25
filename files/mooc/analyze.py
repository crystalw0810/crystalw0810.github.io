"""Rebuild public aggregates from the Stanford SNAP act-mooc archive. Python 3.10+."""
from collections import Counter, defaultdict
from itertools import combinations
from pathlib import Path
import argparse
import csv
import json
import statistics


def read(folder, stem):
    file = next((folder / (stem + ext) for ext in ('.tsv', '.csv')
                 if (folder / (stem + ext)).exists()), None)
    if file is None:
        raise FileNotFoundError(stem)
    with file.open(encoding='utf-8-sig', newline='') as stream:
        yield from csv.DictReader(stream, delimiter='\t' if file.suffix == '.tsv' else ',')


def analyze(folder):
    events, people, seen = set(), set(), defaultdict(Counter)
    for row in read(folder, 'mooc_actions'):
        event, person, target = (int(row[k]) for k in ('ACTIONID', 'USERID', 'TARGETID'))
        if event in events:
            raise ValueError('Repeated ACTIONID in actions')
        events.add(event)
        people.add(person)
        seen[target][person] += 1
    labels = defaultdict(set)
    label_rows = 0
    for row in read(folder, 'mooc_action_labels'):
        labels[int(row['ACTIONID'])].add(int(row['LABEL']))
        label_rows += 1
    audit = dict(label_rows=label_rows, unique_label_ids=len(labels),
                 actions_missing_label_id=len(events - labels.keys()),
                 conflicting_ids=sum(len(v)>1 for v in labels.values()))
    # No labels are joined to events. Counts below use the action log alone.
    targets = []
    for key, counts in sorted(seen.items()):
        targets.append(dict(id=key, actions=sum(counts.values()), reach=len(counts),
                            repeaters=sum(n>1 for n in counts.values()),
                            median=statistics.median(counts.values())))
    for metric in ('reach','actions'):
        for r in targets:
            r[metric+'_rank'] = 1 + sum(k[metric]>r[metric] for k in targets)
    overlaps = []
    for x,y in combinations(sorted(seen),2):
        shared = len(seen[x].keys() & seen[y].keys())
        # Avoid publishing counts below 10, including zero. Do not impute.
        if shared >= 10:
            overlaps.append([x,y,shared])
    return dict(learners=len(people), actions=len(events), pairs=sum(r['reach'] for r in targets),
                audit=audit, targets=targets, overlaps=overlaps)


def save(data, folder):
    folder.mkdir(exist_ok=True,parents=True)
    with (folder/'activities.csv').open('w',newline='') as f:
        writer=csv.DictWriter(f,fieldnames=data['targets'][0].keys(),lineterminator='\n')
        writer.writeheader()
        writer.writerows(data['targets'])
    (folder/'network.json').write_text(json.dumps(data,separators=(',',':'))+'\n')


if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('source',type=Path)
    parser.add_argument('--out',type=Path,default=Path('results'))
    args=parser.parse_args()
    save(analyze(args.source),args.out)
