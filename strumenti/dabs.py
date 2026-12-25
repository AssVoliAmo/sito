#!/usr/bin/env python3
"""Legge il DABS di skyguide (PDF di oggi e di domani) e scrive dabs.json per la mappa.

Regola: meglio "non disponibile" che una zona persa. Se la tabella non torna, il giorno
viene scritto con "errore" e la mappa lo segnala, senza mostrare dati a metà.
L'idea della lettura con pdftotext viene da github.com/fly-to-gecko/dabs-to-xcsoar (MIT).

Uso: dabs.py uscita.json [oggi.pdf domani.pdf]
"""
import json, re, subprocess, sys, time, urllib.request
from datetime import datetime, timezone

URL = 'https://www.skybriefing.com/o/dabs?'
MESI = {m: i + 1 for i, m in enumerate('JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split())}
COORD = re.compile(r'(\d{6})([NS])\s+(\d{7})([EW])\s+([\d.]+)\s*KM\s*/\s*([\d.]+)\s*NM')
ORA = re.compile(r'\b(\d{4})\s*-\s*(\d{4})\b')
NOTAM = re.compile(r'\b[A-Z]\d{4}/\d{2}\b')


class NonAncora(Exception):
    pass


def gradi(s, emisfero):
    n = len(s) - 4
    v = int(s[:n]) + int(s[n:n + 2]) / 60 + int(s[n + 2:]) / 3600
    return round(-v if emisfero in 'SW' else v, 5)


def leggi_sezione(testo):
    zone, cur = [], None
    for riga in testo.splitlines():
        riga = riga.replace('\f', '')
        nuda = riga.strip().strip('!').strip()
        c = COORD.search(riga)
        if c:
            prima = riga[:c.start()].strip().lstrip('!').strip()
            orari = ORA.findall(prima)
            if not orari:
                raise ValueError('riga senza orario: ' + nuda[:80])
            prime = list(ORA.finditer(prima))
            sigla = prima[:prime[0].start()].strip()
            limiti = [x for x in re.split(r'\s{2,}', prima[prime[-1].end():].strip()) if x]
            if not sigla or len(limiti) < 2:
                raise ValueError('riga incompleta: ' + nuda[:80])
            cur = {'id': sigla, 'notam': sigla if NOTAM.fullmatch(sigla) else None, 'orari': [list(o) for o in orari],
                   'basso': limiti[0], 'alto': limiti[1], 'lat': gradi(c[1], c[2]), 'lon': gradi(c[3], c[4]),
                   'km': float(c[5]), 'testo': ' '.join(limiti[2:] + [riga[c.end():].strip().strip('!').strip()]).strip(),
                   '_col': len(riga) - len(riga[c.end():].lstrip())}
            zone.append(cur)
            continue
        if not nuda or re.match(r'(Page \d|For detailed|DABS Date|Firings /)', nuda):
            continue
        if re.match(r'(Firing-Nr|NOTAM-Nr|AIP-Area|D-/R-Area|Validity|UTC|\(m/ft|or FL)', nuda):
            continue
        if cur is None:
            if nuda != 'None' and ORA.search(nuda):
                raise ValueError('riga non capita: ' + nuda[:80])
            continue
        # righe di seguito: altri orari, numero del NOTAM, resto del testo
        sin, des = riga[:cur['_col'] - 3], riga[cur['_col'] - 3:]
        altri = ORA.findall(sin)
        resto = ORA.sub(' ', sin).strip().lstrip('!').strip()
        if altri:
            cur['orari'] += [list(o) for o in altri]
        n = NOTAM.search(resto)
        if n and not cur['notam']:
            cur['notam'] = n[0]; resto = resto.replace(n[0], ' ').strip()
        if altri and resto:
            raise ValueError('riga non capita: ' + nuda[:80])
        cur['testo'] = (cur['testo'] + ' ' + des.strip().strip('!').strip()).strip()
    for z in zone:
        del z['_col']
        for a, b in z['orari']:
            if int(a[:2]) > 24 or int(b[:2]) > 24 or int(a[2:]) > 59 or int(b[2:]) > 59:
                raise ValueError('orario strano: %s-%s' % (a, b))
    return zone


def leggi(testo):
    if 'not available yet' in testo:
        raise NonAncora()
    d = re.search(r'DABS Date\s*:\s*(\d{4})\s+([A-Z]{3})\s+(\d{2})', testo)
    v = re.search(r'Version\s+(\d+)\s*-\s*generated:\s*(\d{2})\.(\d{2})\.(\d{4})\s+(\d{2}):(\d{2})\s*UTC', testo)
    if not d or not v:
        raise ValueError('data o versione non trovate nel PDF')
    g = {'data': '%s-%02d-%s' % (d[1], MESI[d[2]], d[3]), 'versione': int(v[1]),
         'generato': '%s-%s-%sT%s:%sZ' % (v[4], v[3], v[2], v[5], v[6])}
    try:
        i, j = testo.find('Firings / AIP-Areas'), testo.find('Activities not shown')
        if i < 0 or j < i:
            raise ValueError('tabella non trovata')
        a, b = testo[i:j], testo[j:]
        zone, avvisi = leggi_sezione(a), leggi_sezione(b)
        if not zone and not re.search(r'^\s*None\s*$', a, re.M):
            raise ValueError('tabella vuota ma senza "None"')
        if len(re.findall(r'\d{6}[NS]\s+\d{7}[EW]', a)) < len(zone) or \
           len(re.findall(r'\b\d{6}[NS]\s+\d{7}[EW]\s+[\d.]+\s*KM', a + b)) != len(zone) + len(avvisi):
            raise ValueError('numero di righe che non torna')
        g['zone'], g['avvisi'] = zone, avvisi
    except Exception as e:
        g['errore'] = str(e)[:200]
    return g


def pdf_testo(dati):
    return subprocess.run(['pdftotext', '-layout', '-', '-'], input=dati, capture_output=True, check=True).stdout.decode('utf-8', 'replace')


def main():
    uscita, locali = sys.argv[1], sys.argv[2:]
    out = {'controllato': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), 'giorni': [], 'errori': []}
    for k, quando in enumerate(('today', 'tomorrow')):
        try:
            if locali:
                if k >= len(locali): continue
                dati = open(locali[k], 'rb').read()
            else:
                for prova in range(3):   # il server di skyguide ogni tanto non risponde: riprova prima di arrendersi
                    try:
                        dati = urllib.request.urlopen(urllib.request.Request(URL + quando, headers={'User-Agent': 'voliamo.ch DABS (www.voliamo.ch)'}), timeout=40).read(); break
                    except Exception:
                        if prova == 2: raise
                        time.sleep(20)
            g = leggi(pdf_testo(dati))
            if all(x['data'] != g['data'] for x in out['giorni']): out['giorni'].append(g)
        except NonAncora:
            pass
        except Exception as e:
            out['errori'].append('%s: %s' % (quando, str(e)[:200]))
    json.dump(out, open(uscita, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps(out, ensure_ascii=False)[:6000])
    if not out['giorni']:
        sys.exit('DABS non letto: resta pubblicato l\'ultimo buono')


if __name__ == '__main__':
    main()
