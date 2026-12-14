"""Siteyi tek bir HTML dosyasına paketler: indir/robotum.html

Bu dosya internetsiz de açılır (çift tıkla, Chrome/Edge ile).
Dersleri değiştirdikten sonra yeniden çalıştırın:  python3 araclar/tek-dosya.py
"""
import base64, pathlib, re

KOK = pathlib.Path(__file__).resolve().parent.parent
# Bağımlılık sırası: önce kullanılan modüller
SIRA = ['ortak', 'ev3', 'sim', 'dersler', 'olcer', 'kumanda', 'derleyici', 'program', 'resimler', 'uygulama']

js = []
for ad in SIRA:
    kod = (KOK / 'js' / f'{ad}.js').read_text(encoding='utf-8')
    kod = re.sub(r'^import .*?;\s*$', '', kod, flags=re.M)
    # Dışa açılan adları bul; her modül kendi kapsamında çalışsın, sadece bunları dışarı versin
    adlar = re.findall(r'^export\s+(?:async\s+)?(?:const|let|function|class)\s+([A-Za-z_$][\w$]*)', kod, flags=re.M)
    kod = re.sub(r'^export ', '', kod, flags=re.M)
    if adlar:
        js.append(f'/* ---- js/{ad}.js ---- */\nconst {{ {", ".join(adlar)} }} = (() => {{\n{kod}\nreturn {{ {", ".join(adlar)} }};\n}})();')
    else:
        js.append(f'/* ---- js/{ad}.js ---- */\n(() => {{\n{kod}\n}})();')
betik = '(() => {\n' + '\n'.join(js) + '\n})();'

css = (KOK / 'css' / 'stil.css').read_text(encoding='utf-8')
ikon = 'data:image/svg+xml;base64,' + base64.b64encode((KOK / 'ikon.svg').read_bytes()).decode()

html = (KOK / 'index.html').read_text(encoding='utf-8')
html = html.replace('<link rel="manifest" href="manifest.json">\n', '').replace('<link rel="apple-touch-icon" href="ikonlar/ikon-192.png">\n', '')
html = html.replace('<link rel="stylesheet" href="css/stil.css">', f'<style>\n{css}</style>')
html = html.replace('ikon.svg', ikon)
betik = betik.replace('</script', '<\\/script')
html = html.replace('<script type="module" src="js/uygulama.js"></script>', '<script>\n' + betik + '\n</script>')

cikti = KOK / 'indir' / 'robotum.html'
cikti.parent.mkdir(exist_ok=True)
cikti.write_text(html, encoding='utf-8')
print('Yazıldı:', cikti, f'({len(html) // 1024} KB)')
