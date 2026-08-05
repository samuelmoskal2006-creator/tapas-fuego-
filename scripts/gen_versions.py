# -*- coding: utf-8 -*-
"""Rebuild the three preview menu versions. All three are kept on the site.

  v1  sunny boxes, a DIFFERENT drawing for every dish (shape x colour)
  v2  same boxes, real photos only, no drawings
  v3  the live text menu + large outline drawings in the side margins

Source is scripts/cards-backup/menukaart.html -- the pristine cards layout.
It cannot read the live menukaart.html any more, because that page is now the
sunny layout and re-processing it would double up the art.

Shares menu_art.py with apply_sunny.py, so v1 and the live menu always use the
same shapes and palettes.
"""
import io, os, re, sys

try:
    from html import unescape as html_unescape
except ImportError:                                    # py2
    from HTMLParser import HTMLParser
    html_unescape = HTMLParser().unescape

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from menu_art import SKETCH, CAT_ORDER, KICKER, art_span   # noqa: E402

SITE = r'C:\Users\samue\source\fuego-tapasbar\site'
CARDS = os.path.join(HERE, 'cards-backup', 'menukaart.html')
os.chdir(SITE)

live = io.open(CARDS, encoding='utf-8').read()
# v1 uses the small per-dish illustrations; v3 uses the big per-category scenes
dishes = io.open(os.path.join('assets', 'dishes.svg'), encoding='utf-8').read()
heroes = io.open(os.path.join('assets', 'heroes.svg'), encoding='utf-8').read()


def inline(src):
    return src.replace('<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
                       '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:none">')

# extra photos (beyond the 16 already on the cards page) mapped to real dishes
EXTRA_PHOTOS = {
 'Beef carpaccio': 'charcuterie', 'Meatballs': 'meatballs', 'Nachos': 'nachos',
 'Nachos pulled chicken': 'nachos', 'Goat cheese': 'cheese', 'Dates': 'cheese',
 'Green asparagus': 'greens', 'Beetroot carpaccio': 'veg-spread', 'Cauliflower': 'veg-spread',
 'Flat iron steak': 'steak', 'Beef tenderloin': 'steak-plate', 'Beef teriyaki': 'steak-plate',
 'Steak tartare': 'steak-plate', 'Duck breast': 'salmon-plate',
 'Slow-cooked salmon': 'salmon-dish', 'Smoked salmon rolls': 'salmon-dish',
 'Salmon tartare': 'salmon-dish', 'Gamba walnut': 'prawns', 'Panko prawns': 'prawns',
 'Lobster bisque': 'soup-pot', 'Tomato-garlic bread': 'bread', 'Crostini': 'charcuterie',
 'Crostini chorizo': 'charcuterie', 'Corn ribs': 'veg-spread', 'Mushrooms': 'veg-spread',
 'Tiramisu': 'tiramisu', 'Cheesecake': 'cheesecake', 'Crema catalana': 'soup-green',
 'Coupe Fuego': 'cheesecake', 'Dame blanche': 'cheesecake', 'Pina colada': 'juice',
 'Cappuccino parfait': 'tiramisu',
 'Aperol spritz': 'spritz', 'Limoncello spritz': 'spritz', 'Hugo': 'spritz',
 'Mojito': 'mojito', 'Virgin mojito': 'mojito', 'Mango nojito': 'mojito',
 'Pornstar martini': 'martini', 'Creamy martini': 'martini', 'Flirtini': 'martini',
 'Long Island iced tea': 'cocktail-yellow', 'Whiskey sour': 'cocktail-yellow',
 'Amaretto sour': 'cocktail-yellow', 'Lemon pie': 'cocktail-yellow',
 'Ginger bomb': 'juice', 'Sparkle cranberry': 'juice', 'Minty watermelon': 'juice',
 'Green salad': 'salad-bowl', 'Tomato salad': 'salad-bowl',
 'Dutch mustard soup with bacon': 'soup-pot', 'Calamari': 'prawns',
}

SEC_RE = re.compile(r'(<section class="menu-section" id="([a-z]+)">)(.*?)(</section>)', re.S)
DISH_RE = re.compile(r'<li class="dish"([^>]*)>(.*?)</li>', re.S)


def dish_name(inner):
    m = re.search(r'class="dish-name">([^<]*)', inner)
    return html_unescape(re.sub(r'\s+', ' ', m.group(1)).strip()) if m else ''


def build(version, unmapped):
    """version: 'art' | 'photo' | 'line'"""
    html = live

    def section(m):
        open_tag, sid, body, close = m.group(1), m.group(2), m.group(3), m.group(4)
        idx = CAT_ORDER.index(sid) if sid in CAT_ORDER else 0

        if version in ('art', 'photo'):
            cls = ' band' if idx % 3 == 1 else (' band--sun' if idx % 3 == 2 else '')
            open_tag = open_tag.replace('class="menu-section"', 'class="menu-section%s"' % cls)
            if sid in KICKER['en']:
                body = body.replace(
                    '<div class="menu-section-head">\n          <h2>',
                    '<div class="menu-section-head">\n          <span class="sunny-kicker">%s</span>\n          <h2>'
                    % KICKER['en'][sid], 1)

        if version == 'line':
            # one watercolour sketch per category, alternating sides. Sections
            # with no sketch supplied (desserts) simply get none.
            art = SKETCH.get(sid)
            if art:
                side = 'right' if idx % 2 else 'left'
                low = ' side-art--low' if idx % 3 == 2 else ''
                block = ('        <div class="side-art side-art--%s%s" aria-hidden="true">'
                         '<img src="/assets/sketches/%s.webp" alt="" loading="lazy" '
                         'decoding="async"></div>\n' % (side, low, art))
                body = block + body

        used_photos = set()       # a photo may appear at most once per category

        def dish(dm):
            attrs, inner = dm.group(1), dm.group(2)
            name = dish_name(inner)
            has_photo = 'data-photo' in attrs

            if version == 'line':
                return dm.group(0)               # live layout untouched

            if version == 'photo':
                if has_photo:
                    used_photos.add(re.search(r'data-photo="([^"]+)"', attrs).group(1))
                elif name in EXTRA_PHOTOS:
                    url = '/assets/food/%s.jpg' % EXTRA_PHOTOS[name]
                    # repeated tiles side by side look like a mistake
                    if url not in used_photos:
                        used_photos.add(url)
                        attrs = ' data-photo="%s" style="--dish-photo:url(%s)"' % (url, url)
                        has_photo = True
                art = '<span class="dish-photo" aria-hidden="true"></span>' if has_photo else ''
                return '<li class="dish"%s>%s%s</li>' % (attrs, art, inner)

            # version == 'art' : every dish gets the drawing of THAT dish
            art, matched = art_span(name, sid, 'en')
            if not matched:
                unmapped.append('%s / %s' % (sid, name))
            # drawings replace photos in v1 so the whole page is illustrated
            attrs = re.sub(r'\s*data-photo="[^"]*"', '', attrs)
            attrs = re.sub(r'\s*style="--dish-photo:[^"]*"', '', attrs)
            return '<li class="dish"%s>%s%s</li>' % (attrs, art, inner)

        body = DISH_RE.sub(dish, body)
        return open_tag + body + close

    html = SEC_RE.sub(section, html)

    if version in ('art', 'photo'):
        wave = ('    <div class="wave" aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none">'
                '<path d="M0,0 H1440 V40 C1140,90 900,10 720,45 C540,80 300,20 0,55 Z" fill="%s"/></svg></div>\n')
        fills = {'vlees': '#F8E7BE', 'vis': '#F7C600', 'sides': '#FDF3DC',
                 'desserts': '#F8E7BE', 'cocktails': '#F7C600', 'mocktails': '#FDF3DC'}
        for sid, colour in fills.items():
            for c in ('menu-section band--sun', 'menu-section band', 'menu-section'):
                tag = '    <section class="%s" id="%s">' % (c, sid)
                if tag in html:
                    html = html.replace(tag, wave % colour + tag, 1)
                    break
    return html


META = {
 'art':   ('menu-v1.html', 'sunny', 'css/menu-sunny.css', 'V1 &middot; Drawn'),
 'photo': ('menu-v2.html', 'sunny', 'css/menu-sunny.css', 'V2 &middot; Photos'),
 'line':  ('menu-v3.html', 'line',  'css/menu-line.css',  'V3 &middot; Line art'),
}
BAR = [('menukaart', 'Live'), ('menu-v1', 'V1 · Drawn'), ('menu-v2', 'V2 · Photos'), ('menu-v3', 'V3 · Line art')]

problems = []
for version, (fname, mode, css, title) in META.items():
    unmapped = []
    h = build(version, unmapped)
    h = h.replace('<html lang="en" data-menu="cards">', '<html lang="en" data-menu="%s">' % mode)
    h = h.replace('<link rel="stylesheet" href="/css/main.css">',
                  '<link rel="stylesheet" href="/css/main.css">\n  <link rel="stylesheet" href="/%s">'
                  '\n  <link rel="stylesheet" href="/css/menus.css">' % css)
    h = h.replace('<title>Menu · Tapasbar Fuego Harderwijk</title>',
                  '<title>%s — Fuego menu</title>' % title.replace('&middot;', '·'))
    h = h.replace('<link rel="canonical" href="https://www.fuego-tapasbar.nl/menukaart.html">',
                  '<meta name="robots" content="noindex, nofollow">')
    # v1 needs the dish drawings inlined; v3 now uses <img> sketches, no sprite
    if version == 'art':
        h = h.replace('<body>', '<body>\n' + inline(dishes), 1)
    links = []
    for slug, label in BAR:
        cur = ' aria-current="true"' if slug == fname[:-5] else ''
        links.append('    <a href="/%s.html"%s>%s</a>' % (slug, cur, label))
    h = h.replace('</body>',
                  '\n  <nav class="menu-bar" aria-label="Menu versions">\n' + '\n'.join(links) + '\n  </nav>\n</body>')
    io.open(fname, 'w', encoding='utf-8').write(h)
    print('%-14s drawings=%-3d photos=%-3d lineart=%-2d unmapped=%-2d bytes=%d'
          % (fname, h.count('class="dish-art"'), h.count('class="dish-photo"'),
             h.count('class="side-art'), len(unmapped), len(h)))
    problems.extend('%s: %s' % (fname, u) for u in unmapped)

if problems:
    print('\nUNMAPPED DISHES (fell back to a category default):')
    for p in problems:
        print('  ' + p)
