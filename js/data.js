/* Product catalogue. Edit prices, names and text here. Images: images/<id>-1..4.jpg */
const CURRENCY = 'Rs';
const FREE_SHIPPING = 25000;
const SHIPPING_FEE = 500;
const GIFT_WRAP_FEE = 750;
const PROMOS = { OUDE10: 0.10 };

const p = (id, name, category, family, price, tag, line, description, top, heart, base, order) =>
  ({ id, name, category, family, price, tag, line, description, notes: { top, heart, base }, order });

const PRODUCTS = [
  p('noir-oud','Noir Oud','men','Oud & Woods',24500,'Signature','Smoked oud, black amber, leather',
    'The house signature. Dense, resinous oud warmed by black amber and a whisper of smoke, made for evenings that run long.',
    'Saffron, black pepper','Oud, leather, rose','Black amber, patchouli, smoke',1),
  p('royal-cedar','Royal Cedar','men','Oud & Woods',18500,'','Atlas cedar, bergamot, vetiver',
    'Clean, architectural woods. Bright bergamot opens onto dry Atlas cedar and a quiet base of vetiver and musk.',
    'Bergamot, pink pepper','Atlas cedar, orris','Vetiver, white musk',5),
  p('midnight-leather','Midnight Leather','men','Spice & Leather',21500,'New','Suede, saffron, dark birch',
    'Soft suede and birch tar with a thread of saffron. Confident and close to the skin.',
    'Saffron, cardamom','Suede, violet leaf','Birch tar, benzoin',11),
  p('azure-vetiver','Azure Vetiver','men','Fresh Citrus',16500,'','Sea salt, grapefruit, vetiver',
    'A cool coastal morning: sharp citrus, mineral salt and green vetiver for warm days and the office.',
    'Grapefruit, lemon','Sea salt, sage','Vetiver, ambergris accord',8),
  p('rose-imperiale','Rose Impériale','women','Floral',22500,'Bestseller','Damask rose, lychee, oud',
    'A full-bodied Damask rose lifted by lychee and grounded in a soft veil of oud. Regal without being heavy.',
    'Lychee, pink pepper','Damask rose, peony','Soft oud, musk',2),
  p('velvet-peony','Velvet Peony','women','Floral',17500,'','Peony, pear, cashmere musk',
    'Airy petals and ripe pear over cashmere musk. Gentle, luminous and easy to wear every day.',
    'Pear, mandarin','Peony, freesia','Cashmere musk, cedar',9),
  p('jasmine-dore','Jasmine Doré','women','Floral',19500,'','Jasmine sambac, neroli, honey',
    'Golden jasmine sambac with neroli and a touch of honey. Warm, radiant and unmistakably festive.',
    'Neroli, bergamot','Jasmine sambac, tuberose','Honey, sandalwood',6),
  p('pearl-blanche','Pearl Blanche','women','Amber & Vanilla',20500,'New','Iris, white musk, vanilla',
    'Powdery iris and white musk with a soft vanilla finish. A quiet, polished luxury.',
    'Aldehydes, pear','Iris, lily','White musk, vanilla',12),
  p('amber-soleil','Amber Soleil','unisex','Amber & Vanilla',19500,'Bestseller','Amber, labdanum, tonka',
    'Sunlit resin. Amber and labdanum melt into tonka bean for a warmth that lasts into the night.',
    'Orange peel, cinnamon','Amber, labdanum','Tonka, benzoin',3),
  p('santal-ivoire','Santal Ivoire','unisex','Oud & Woods',21000,'','Sandalwood, fig, iris',
    'Creamy sandalwood with green fig and iris. Calm, smooth and elegant on anyone.',
    'Fig leaf, cardamom','Iris, coconut milk','Sandalwood, musk',7),
  p('saffron-nuit','Saffron Nuit','unisex','Spice & Leather',26500,'Limited','Saffron, rose, oud wood',
    'Our most opulent blend: red saffron, night rose and oud wood. A little goes a very long way.',
    'Saffron, nutmeg','Night rose, raspberry','Oud wood, amber',4),
  p('vanille-fumee','Vanille Fumée','unisex','Amber & Vanilla',18000,'','Smoked vanilla, rum, tobacco',
    'Not a sweet vanilla. Cured pods, tobacco leaf and a dash of dark rum, smoked and dry.',
    'Rum, clove','Tobacco leaf, cacao','Smoked vanilla, guaiac',10),
];

const SIZES = [{ ml: 50, factor: 0.68 }, { ml: 100, factor: 1 }];
const priceFor = (prod, ml) => Math.round(prod.price * SIZES.find(s => s.ml === ml).factor / 100) * 100;
const FAMILIES = [...new Set(PRODUCTS.map(x => x.family))];
const byId = id => PRODUCTS.find(x => x.id === id);
const img = (id, n = 1) => `images/${id}-${n}.jpg`;
