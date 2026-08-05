# -*- coding: utf-8 -*-
"""Cut the tapas bowls out of the supplied photos for the homepage intro ring.

Source: five 1408x768 Gemini photos of dishes on a rustic wooden table. They
cannot be used as-is: each is mostly table, window and linen, and a rectangular
photo orbiting on the crema ground would read as a pasted-in screenshot.

So each bowl is cropped to its own box and masked with a FEATHERED ELLIPSE.
An ellipse, not a circle: the bowls are shot at an angle, so their rim is an
ellipse -- a circular mask either clips the sides or leaves table above and
below. The result is a clean medallion of the dish with soft edges.
"""
import os
from PIL import Image, ImageDraw, ImageFilter

SRC = r'C:\Users\samue\Downloads'
OUT = r'C:\Users\samue\source\fuego-tapasbar\site\assets\bowls'

# fractional crop boxes (l, t, r, b) around each bowl
# The first pass boxes were too shallow: the inscribed ellipse sliced the rim
# off the top and the base off the bottom. Vertical room widened accordingly.
ITEMS = [
    ('bravas',  'Gemini_Generated_Image_jcflb1jcflb1jcfl.png', (0.415, 0.336, 0.891, 0.906)),
    ('paella',  'Gemini_Generated_Image_pdcvnspdcvnspdcv.png', (0.423, 0.313, 0.891, 0.898)),
    ('tagine',  'Gemini_Generated_Image_bwv2rmbwv2rmbwv2.png', (0.415, 0.345, 0.891, 0.901)),
    ('stew',    'Gemini_Generated_Image_6z14ky6z14ky6z14.png', (0.398, 0.331, 0.902, 0.918)),
    ('ceramic', 'Gemini_Generated_Image_mudmsbmudmsbmudm.png', (0.380, 0.430, 0.614, 0.781)),
]

MAX_W = 460          # ring shows these ~90-190px; 460 covers 2x on retina

if not os.path.isdir(OUT):
    os.makedirs(OUT)


def oval_mask(size, feather):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).ellipse([0, 0, size[0] - 1, size[1] - 1], fill=255)
    return m.filter(ImageFilter.GaussianBlur(radius=feather))


total = 0
for name, fn, box in ITEMS:
    im = Image.open(os.path.join(SRC, fn)).convert('RGB')
    w, h = im.size
    crop = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    if crop.width > MAX_W:
        crop = crop.resize((MAX_W, int(crop.height * MAX_W / float(crop.width))), Image.LANCZOS)
    out = crop.convert('RGBA')
    out.putalpha(oval_mask(out.size, max(4, int(min(out.size) * 0.045))))
    p = os.path.join(OUT, '%s.webp' % name)
    out.save(p, 'WEBP', quality=86, method=6)
    kb = os.path.getsize(p) / 1024.0
    total += kb
    print('%-9s %sx%-4s %6.1f KB' % (name, out.size[0], out.size[1], kb))

print('total %.1f KB across %d bowls' % (total, len(ITEMS)))
