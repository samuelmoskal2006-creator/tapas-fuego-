# -*- coding: utf-8 -*-
"""Build V3's margin illustrations from the supplied watercolour sketchbook art.

Source: six Gemini-generated notebook spreads (Downloads). They are photographs
of a sketchbook, so each carries its own English annotations, colour swatches,
marker pens and a wooden table. Dropping a whole spread into the page would put
someone else's handwriting -- some of it AI gibberish ("ingredienti e di rum
rore") -- next to the real menu. So each category gets ONE illustration cropped
out of its spread, with the annotations cropped away.

Each crop is then feathered to transparent at the edges: the notebook paper is a
slightly different cream from the site ground, so a hard rectangle would read as
a pasted-in photo. Feathering makes the drawing sit on the page instead.

NOT USED:
  * Gemini_Generated_Image_2kcxrq... is a blue pixel "M" logo, not food.
  * There is no desserts spread, so that category gets no margin art.
"""
import io, os
from PIL import Image, ImageDraw, ImageFilter

SRC = u'C:\\Users\\samue\\Downloads\\Nov\u00fd prie\u010dinok (4)'
OUT = r'C:\Users\samue\source\fuego-tapasbar\site\assets\sketches'

F = {
    'veggie':    'Gemini_Generated_Image_k58xudk58xudk58x.png',
    'meat':      'Gemini_Generated_Image_jar7rijar7rijar7.png',
    'fish':      'Gemini_Generated_Image_v8b3scv8b3scv8b3.png',
    'sides':     'Gemini_Generated_Image_p6pl7np6pl7np6pl.png',
    'cocktails': 'Gemini_Generated_Image_9ltacy9ltacy9lta.png',
    'mocktails': 'Gemini_Generated_Image_9ltacy9ltacy9lta.png',
}

# fractional boxes, tightened until no notebook handwriting survives at any edge
BOX = {
    'veggie':    (0.518, 0.255, 0.645, 0.450),   # sauteed mushrooms bowl
    'meat':      (0.292, 0.335, 0.487, 0.565),   # vitello tonnato plate
    'fish':      (0.578, 0.470, 0.750, 0.700),   # tuna tataki plate
    'sides':     (0.443, 0.125, 0.632, 0.435),   # goat's cheese salad bowl
    'cocktails': (0.172, 0.262, 0.286, 0.600),   # dark & stormy glass
    'mocktails': (0.597, 0.572, 0.694, 0.960),   # mango nojito glass
}

if not os.path.isdir(OUT):
    os.makedirs(OUT)


def feather(img, inset=0.07, blur=0.055):
    """Fade the edges to transparent so the crop is not a visible rectangle."""
    w, h = img.size
    m = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(m)
    dx, dy = int(w * inset), int(h * inset)
    d.rectangle([dx, dy, w - dx, h - dy], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(radius=max(4, int(min(w, h) * blur))))
    out = img.convert('RGBA')
    out.putalpha(m)
    return out


total = 0
for name, fn in sorted(F.items()):
    im = Image.open(os.path.join(SRC, fn)).convert('RGB')
    w, h = im.size
    l, t, r, b = BOX[name]
    crop = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    out = feather(crop)
    p = os.path.join(OUT, '%s.webp' % name)
    out.save(p, 'WEBP', quality=88, method=6)
    kb = os.path.getsize(p) / 1024.0
    total += kb
    print('%-10s %sx%-4s -> %-14s %5.1f KB' % (name, out.size[0], out.size[1], os.path.basename(p), kb))

print('total %.1f KB across %d files' % (total, len(F)))
print('NOTE: no desserts source image supplied; that section gets no margin art.')
