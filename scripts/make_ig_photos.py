# -*- coding: utf-8 -*-
"""Extract usable photos from @tapasbarfuego Instagram screenshots.

These are the first REAL Fuego food photos in the project (see PROJECT-SPEC
section 4 / handoff section 4: every image in assets/food/ is an Unsplash
placeholder). They come in as 828x1792 phone screenshots, so the Instagram
chrome has to come off: the top bars, the like/caption block, and the little
speaker button that sits near the bottom-right of video posts.

Not used:
  IMG_9877 - hands and a tablet in frame, reads as a stock "ordering" shot
  IMG_9883 - video with an unmute pill overlaid on the image itself

Source is only 828px wide, so these are NOT upscaled; they are sized for the
places they are used (max ~828 CSS px) and no larger.
"""
import os
from PIL import Image

SRC = r'C:\Users\samue\Downloads'
OUT = r'C:\Users\samue\source\fuego-tapasbar\site\assets\img\ig'

# (name, file, bottom edge) - top is always 305, the row under the account bar.
# Tall posts stop at 1330 rather than 1415 to cut the speaker button off.
ITEMS = [
    ('neon',     'IMG_9881.png', 1330),   # the FUEGO neon sign
    ('table',    'IMG_9880.png', 1330),   # carpaccio, gambas, corn ribs, cocktail
    ('spread',   'IMG_9882.png', 1128),   # square post: ribs, gambas, croquettes
    ('window',   'IMG_9879.png', 1330),   # banquette by the window
    ('wine',     'IMG_9878.png', 1330),   # wine on the green marble table
]

if not os.path.isdir(OUT):
    os.makedirs(OUT)

total = 0
for name, fn, bottom in ITEMS:
    im = Image.open(os.path.join(SRC, fn)).convert('RGB')
    crop = im.crop((0, 305, im.width, bottom))
    p = os.path.join(OUT, '%s.webp' % name)
    crop.save(p, 'WEBP', quality=82, method=6)
    kb = os.path.getsize(p) / 1024.0
    total += kb
    print('%-8s %sx%-5s %6.1f KB' % (name, crop.width, crop.height, kb))

print('total %.1f KB across %d photos' % (total, len(ITEMS)))
