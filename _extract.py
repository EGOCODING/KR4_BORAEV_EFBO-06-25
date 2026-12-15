# -*- coding: utf-8 -*-
import os, io, unicodedata
from docx import Document

d = r'C:\Users\MSI\Downloads'
names = os.listdir(d)

def norm(s):
    return unicodedata.normalize('NFC', s)

cands = [n for n in names if 'Текущ' in norm(n) and 'Фронтенд' in norm(n) and n.endswith('.docx')]
cands.sort(key=len, reverse=True)
out = ['CANDS: ' + repr(cands)]

if cands:
    path = os.path.join(d, cands[0])
    out.append('FILE: ' + path)
    doc = Document(path)
    for p in doc.paragraphs:
        t = p.text.strip()
        if t:
            out.append(t)
    for i, tbl in enumerate(doc.tables):
        out.append(f'--- TABLE {i} ---')
        for row in tbl.rows:
            out.append(' | '.join(c.text.strip() for c in row.cells))

with io.open(r'C:\Users\MSI\Desktop\Бораев_Борис_ЭФБО-06-25_КР4\_assignment.txt', 'w', encoding='utf-8') as fh:
    fh.write('\n'.join(out))
