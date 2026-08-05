# -*- coding: utf-8 -*-
"""Shared dish-art system for the menu generators.

Both the production generator (apply_sunny.py) and the preview-version
generator (gen_versions.py) import from here, so the live menu and the
/menu-v1.html preview can never drift apart.

HOW THIS WORKS NOW (changed 2026-07-26)
---------------------------------------
It used to be 14 generic vessels x 12 palettes: one bowl recoloured per dish.
That made every dish unique-looking but unreadable -- patatas bravas, nachos
and gyoza were the same bowl in three tints.

Now each dish maps to a symbol in assets/dishes.svg that actually depicts it,
and the food keeps its own colours (salmon is salmon-coloured). The only
per-dish variable left is the backdrop disc, set per category.

Dishes that genuinely look alike share a symbol on purpose -- the three gin &
tonics really are the same drink, and both nachos really are the same plate.
Anything NOT in the map is reported by the generators rather than silently
falling back, so a new dish can never quietly get the wrong picture.
"""

# ---------------------------------------------------------------- backdrop --
# Pale, warm, on-brand: the disc sits behind the whole drawing, so it has to
# stay quiet enough for the ink linework to read on top of it.
BACKDROP = {
    'vega':      '#EAF0DC',
    'vlees':     '#FBE7E2',
    'vis':       '#FCEBDA',
    'sides':     '#FDF0CE',
    'desserts':  '#FBEBE4',
    'cocktails': '#FDF2CE',
    'mocktails': '#EDF1E0',
}

# fallback if a dish name is not in the map (generators warn when this is hit)
CATEGORY_FALLBACK = {
    'vega': 'd-salad', 'vlees': 'd-meatballs', 'vis': 'd-salmon-fillet',
    'sides': 'd-fries', 'desserts': 'd-coupe-sorbet',
    'cocktails': 'd-coupe-drink', 'mocktails': 'd-highball-fruit',
}

# ------------------------------------------------------------ dish -> art --
# English names (root site)
DISH_ART_EN = {
    # vega
    'Artisan bread': 'd-bread-alioli', 'Tomato-garlic bread': 'd-tomato-bread',
    'Corn ribs': 'd-corn-ribs', 'Mushrooms': 'd-mushrooms',
    'Green asparagus': 'd-asparagus', 'Beetroot carpaccio': 'd-beetroot',
    'Patatas bravas': 'd-bravas', 'Nachos': 'd-nachos', 'Crostini': 'd-crostini',
    'Dutch mustard soup': 'd-soup', 'Gyoza': 'd-gyoza', 'Cauliflower': 'd-cauliflower',
    'Tomato salad': 'd-caprese',
    # vlees
    'Vitello tonnato': 'd-carpaccio', 'Beef carpaccio': 'd-carpaccio',
    'Nachos pulled chicken': 'd-nachos', 'Dates': 'd-dates-bacon',
    "Baked goat's cheese": 'd-goat-cheese', 'Meatballs': 'd-meatballs',
    'Spare ribs': 'd-ribs', 'Burnt ends': 'd-burnt-ends',
    'Beef tenderloin': 'd-steak', 'Flat iron steak': 'd-steak',
    'Duck breast': 'd-duck', 'Chorizo croquettes': 'd-croquettes',
    'Crostini chorizo': 'd-crostini', 'Beef teriyaki': 'd-steak',
    'Steak tartare': 'd-tartare', 'Pork tenderloin': 'd-pork',
    'Veal bitterbal': 'd-bitterbal', 'Crispy chicken thigh': 'd-chicken',
    'Mustard soup with bacon': 'd-soup',
    # vis
    'Salmon tartare': 'd-salmon-tartare', 'Gamba pil pil': 'd-gambas',
    'Walnut prawns': 'd-prawns-panko', 'Smoked salmon rolls': 'd-salmon-rolls',
    'Slow-cooked salmon': 'd-salmon-fillet', 'Tuna tataki': 'd-tuna-tataki',
    'Panko prawns': 'd-prawns-panko', 'Tempura cracker': 'd-cracker',
    'Lobster bisque': 'd-bisque', 'Calamari': 'd-calamari',
    # sides
    'Fries': 'd-fries', 'Cajun fries': 'd-fries-cajun', 'Green salad': 'd-salad',
}

# Dutch names (/nl/) -- same dishes, different labels
DISH_ART_NL = {
    # vega
    'Ambachtelijk broodje': 'd-bread-alioli', 'Tomatenknoflookbroodje': 'd-tomato-bread',
    u'Ma\xefsribs': 'd-corn-ribs', 'Champignons': 'd-mushrooms',
    'Groene asperges': 'd-asparagus', 'Carpaccio van rode biet': 'd-beetroot',
    'Patatas bravas': 'd-bravas', "Nacho's": 'd-nachos', "Crostini's": 'd-crostini',
    'Mosterdsoep': 'd-soup', 'Gyoza': 'd-gyoza', 'Bloemkool': 'd-cauliflower',
    'Tomatensalade': 'd-caprese',
    # vlees
    'Vitello tonnato': 'd-carpaccio', 'Rundercarpaccio': 'd-carpaccio',
    "Nacho's pulled chicken": 'd-nachos', 'Dadels': 'd-dates-bacon',
    'Geitenkaasje': 'd-goat-cheese', 'Gehaktballetjes': 'd-meatballs',
    'Spare ribs': 'd-ribs', 'Burnt ends': 'd-burnt-ends',
    'Ossenhaas': 'd-steak', 'Diamanthaas': 'd-steak',
    'Eendenborst': 'd-duck', 'Chorizokroketjes': 'd-croquettes',
    'Crostini chorizo': 'd-crostini', 'Beef teriyaki': 'd-steak',
    'Steak tartare': 'd-tartare', 'Varkenshaas': 'd-pork',
    'Kalfsbitterbal': 'd-bitterbal', 'Krokante kippendij': 'd-chicken',
    'Mosterdsoep met spek': 'd-soup',
    # vis
    'Zalmtartaar': 'd-salmon-tartare', 'Gamba pil pil': 'd-gambas',
    'Gamba walnoot': 'd-prawns-panko', 'Rolletjes gerookte zalm': 'd-salmon-rolls',
    'Zachtgegaarde zalm': 'd-salmon-fillet', 'Tonijntataki': 'd-tuna-tataki',
    u"Gamba's in panko": 'd-prawns-panko', 'Tempuracracker': 'd-cracker',
    'Kreeftenbisque': 'd-bisque', 'Calamaris': 'd-calamari',
    # sides
    'Friet': 'd-fries', 'Cajunfriet': 'd-fries-cajun', 'Groene salade': 'd-salad',
}

# desserts, cocktails and mocktails carry the same names in both languages.
# Drinks are grouped by glass + colour, which is what actually distinguishes
# them on a menu: three gin & tonics are one picture, and that is correct.
DISH_ART_SHARED = {
    # desserts
    'Crema catalana': 'd-catalana', 'Coupe Fuego': 'd-coupe-sorbet',
    u'Pi\xf1a colada': 'd-pina', 'Cheesecake': 'd-cheesecake',
    'Dame blanche': 'd-dame-blanche', 'Cappuccino parfait': 'd-parfait',
    'Chocolate brownie': 'd-brownie', 'Chocoladebrownie': 'd-brownie',
    'Tiramisu': 'd-tiramisu',
    # cocktails
    'Sex on the beach': 'd-highball-fruit', 'Mojito': 'd-mojito',
    'Long Island iced tea': 'd-cola-long', 'Espresso martini': 'd-martini',
    'Moscow mule': 'd-mule', 'Mai tai': 'd-tiki',
    'Pornstar martini': 'd-coupe-drink', 'Lemon pie': 'd-sour',
    'Strawberry daiquiri': 'd-coupe-drink', 'Liquid split': 'd-creamy',
    'Hugo': 'd-spritz', 'Aperol spritz': 'd-spritz', 'Ginger fall': 'd-tiki',
    'Dark & stormy': 'd-cola-long', 'Amaretto sour': 'd-sour',
    'Whiskey sour': 'd-sour', 'Flirtini': 'd-coupe-drink',
    'Creamy martini': 'd-creamy', 'Lazy red cheeks': 'd-highball-fruit',
    'Limoncello spritz': 'd-spritz', 'Sailor spice': 'd-tiki',
    'Watermelon mule': 'd-mule', 'Desperinha': 'd-tiki', 'Apple pie': 'd-creamy',
    "Hendrick's gin & tonic": 'd-gintonic', 'Bombay Sapphire gin & tonic': 'd-gintonic',
    'Sir Edmond gin & tonic': 'd-gintonic',
    "Hendrick's gin-tonic": 'd-gintonic', 'Bombay Sapphire gin-tonic': 'd-gintonic',
    'Sir Edmond gin-tonic': 'd-gintonic',
    # mocktails
    'Minty watermelon': 'd-mojito', 'Ginger bomb': 'd-highball-fruit',
    'Sparkle cranberry': 'd-highball-fruit', 'Virgin mojito': 'd-mojito',
    'Mango nojito': 'd-mojito', 'Strawberry mule': 'd-mule',
    'Like a virgin': 'd-tiki', 'Lazy red cheeks 0.0': 'd-highball-fruit',
}

CAT_ORDER = ['vega', 'vlees', 'vis', 'sides', 'desserts', 'cocktails', 'mocktails']

KICKER = {
    'en': {'vega': 'from the garden', 'vlees': 'off the grill', 'vis': 'straight from the sea',
           'sides': 'on the side', 'desserts': 'save some room', 'cocktails': 'from the bar',
           'mocktails': 'zero proof'},
    'nl': {'vega': 'uit de tuin', 'vlees': 'van de grill', 'vis': 'zo uit zee',
           'sides': 'lekker erbij', 'desserts': 'hou nog wat ruimte', 'cocktails': 'van de bar',
           'mocktails': 'zonder alcohol'},
}

# V3's margin art: the supplied watercolour sketchbook illustrations, cropped
# by scripts/make_sketches.py. One per category.
#
# 'desserts' is deliberately absent -- no desserts spread was supplied. A
# section with no entry here simply gets no margin art, which is better than
# dropping the old vector scene in among the watercolours and looking mismatched.
SKETCH = {
    'vega': 'veggie', 'vlees': 'meat', 'vis': 'fish', 'sides': 'sides',
    'cocktails': 'cocktails', 'mocktails': 'mocktails',
}

# Previous vector scenes (heroes.svg) -- kept for reference/rollback, unused now.
HERO_ART = {
    'vega': 'hero-veggie', 'vlees': 'hero-meat', 'vis': 'hero-fish',
    'sides': 'hero-sides', 'desserts': 'hero-desserts',
    'cocktails': 'hero-cocktails', 'mocktails': 'hero-mocktails',
}


def symbol_for(name, category, lang='en'):
    """Return (symbol_id, matched) for a dish. matched=False means the name
    was not in the map and a category fallback was used."""
    table = DISH_ART_NL if lang == 'nl' else DISH_ART_EN
    for src in (table, DISH_ART_SHARED):
        if name in src:
            return src[name], True
    return CATEGORY_FALLBACK.get(category, 'd-salad'), False


def art_span(name, category, lang='en'):
    """The <span class="dish-art"> for one dish. Food colours are intrinsic to
    the symbol; only the backdrop disc is set here."""
    sym, matched = symbol_for(name, category, lang)
    disc = BACKDROP.get(category, '#FBEFD2')
    return ('<span class="dish-art" style="--a5:%s" aria-hidden="true">'
            '<svg viewBox="0 0 200 170"><use href="#%s"/></svg></span>' % (disc, sym)), matched
