const LI = { fr: 0, en: 1, ar: 2 };
let lang = "fr",
  sel = [],
  F = { a: "", d: "", g: "2", n: "" };
try {
  const s = localStorage.getItem("lang");
  if (s && LI[s] !== undefined) lang = s;
} catch (e) {}
const g = (a) => a[LI[lang]];
const ST = [
  ["7", ["écodômes", "eco-domes", "قباب بيئية"]],
  ["40 m²", ["par dôme", "per dome", "لكل قبة"]],
  ["80 m²", ["de piscine", "of pool", "مسبح"]],
  ["80", ["couverts", "seats", "مقعدا"]],
];
const DAY = [
  [
    ["Matin", "Morning", "الصباح"],
    [
      "Buffet marocain : msemen, baghrir, amlou et thé à la menthe.",
      "Moroccan buffet: msemen, baghrir, amlou and mint tea.",
      "بوفيه مغربي: مسمن وبغرير وأملو وأتاي بالنعناع.",
    ],
  ],
  [
    ["Journée", "Daytime", "النهار"],
    [
      "Piscine de 10 h à 18 h, déjeuner à la carte, ou une journée avec les habitants.",
      "Pool from 10 am to 6 pm, lunch à la carte, or a day with the locals.",
      "المسبح من 10 صباحا إلى 6 مساء وغداء حسب القائمة، أو يوم مع السكان.",
    ],
  ],
  [
    ["Soir", "Evening", "المساء"],
    [
      "Dîner gastronomique avec animation culturelle ou musicale.",
      "Gourmet dinner with cultural or live music entertainment.",
      "عشاء راقٍ مع فقرات ثقافية أو موسيقية.",
    ],
  ],
];
let mt = "l";
const B = [
  [
    ["Boulangerie et viennoiseries", "Bakery & pastries", "المخبوزات والفطائر"],
    "Croissants, pains au chocolat, madeleines, cake marbré, pain complet, pain de mie, baguettes, pain aux céréales, pain sans gluten, toasts grillés.",
  ],
  [
    ["Produits marocains", "Moroccan specialties", "المنتجات المغربية"],
    "Msemen, baghrir, harsha, rghaif, baghrir au miel, amlou, huile d’olive, dattes, olives marocaines.",
  ],
  [
    ["Produits laitiers et fromages", "Dairy & cheese", "الألبان والأجبان"],
    "Gouda, emmental, cheddar, mozzarella, fromage frais, lait, yaourts nature, aux fruits et grec, fromage blanc.",
  ],
  [
    ["Charcuterie", "Cold cuts", "اللحوم الباردة"],
    "Jambon de dinde, blanc de poulet fumé, saucisses de volaille, mortadelle, viande fumée.",
  ],
  [
    ["Œufs et station de cuisson", "Eggs & cooking station", "البيض ومحطة الطهي"],
    "Œufs au plat, brouillés, durs, omelettes nature, au fromage ou aux légumes, avec champignons sautés, tomates grillées, pommes de terre sautées et haricots blancs à la tomate.",
  ],
  [
    ["Plats chauds", "Hot dishes", "الأطباق الساخنة"],
    "Mini-crêpes, pancakes, gaufres, pain perdu, pommes de terre rissolées, riz aux légumes, mini-pizzas, mini-sandwichs chauds, feuilletés salés, quiches aux légumes.",
  ],
  [
    ["Céréales et accompagnements", "Cereals & extras", "الحبوب والمرافقات"],
    "Cornflakes, muesli, granola, flocons d’avoine, graines de chia, fruits secs, amandes, noix, noisettes, dattes, raisins secs.",
  ],
  [
    ["Fruits frais", "Fresh fruit", "الفواكه الطازجة"],
    "Orange, pomme, banane, kiwi, fraise, ananas, pêche, mangue, ou en salade de fruits.",
  ],
  [
    ["Confitures et douceurs", "Jams & sweets", "المربيات والحلويات"],
    "Confitures de fraise, d’abricot, d’orange, de figue et de framboise, miel, pâte à tartiner, beurre, compote de pommes.",
  ],
  [
    ["Boissons chaudes", "Hot drinks", "المشروبات الساخنة"],
    "Espresso, américain, crème, cappuccino, latte, décaféiné, thé à la menthe, thé noir, Earl Grey, verveine, chocolat chaud.",
  ],
  [
    ["Jus et boissons froides", "Juices & cold drinks", "العصائر والمشروبات الباردة"],
    "Jus d’orange frais, jus de pomme, d’ananas, de carotte, eau minérale, lait froid.",
  ],
  [
    ["Petites gourmandises", "Sweet treats", "حلويات صغيرة"],
    "Mini-tartelettes, mini-éclairs, mini-macarons, brownies, cookies, mini-cheesecakes, verrines, mini-gâteaux marocains, crêpes sucrées.",
  ],
];
const SE = ["Entrées", "Starters", "المقبلات"],
  SP = ["Plats principaux", "Main courses", "الأطباق الرئيسية"],
  SG = ["Garnitures", "Sides", "المرافقات"],
  SS = ["Sauces", "Sauces", "الصلصات"],
  SD = ["Desserts", "Desserts", "الحلويات"];
const M = {
  l: [
    [
      ["Entrées chaudes et froides", "Hot & cold starters", "مقبلات ساخنة وباردة"],
      [
        ["Avocat & Crevettes", 154],
        ["Soupe de poisson", 160],
        ["Velouté de légumes", 85],
        ["Poké Bowl Saumon", 198],
        ["Crevettes Pil-Pil", 170],
        ["Golden César", 148],
        ["Océan Gourmand", 200],
        ["Maroc Délices", 100],
      ],
    ],
    [
      ["Sandwichs", "Sandwiches", "السندويتشات"],
      [
        ["Royal Steak", 160],
        ["Club Sandwich", 138],
        ["Sandwich Fruits de Mer", 180],
        ["Croque-Monsieur", 128],
      ],
    ],
    [
      SP,
      [
        ["Bar Impérial", 240],
        ["Saint-Pierre Royal", 264],
        ["Suprême de Volaille Doré", 180],
        ["Filet de Bœuf Signature", 315],
        ["Pavé de Saumon Prestige", 230],
        ["Tangia Marrakech Impériale", 215],
        ["Plat du jour du chef", 200],
      ],
    ],
    [
      ["Pizzas", "Pizzas", "البيتزا"],
      [
        ["Mexican Royale", 150],
        ["Golden BBQ Chicken", 138],
        ["Garden Prestige", 120],
        ["Ocean Pearl", 170],
      ],
    ],
    [
      ["Burgers", "Burgers", "البرغر"],
      [
        ["Burger Classique au bœuf", 150],
        ["Crispy Chicken Burger", 130],
      ],
    ],
    [
      ["Pâtes", "Pasta", "المعكرونة"],
      [
        ["Penne Arrabbiata", 120],
        ["Linguine Frutti di Mare", 200],
        ["Spaghetti Bolognese", 140],
        ["Risotto aux crevettes", 250],
      ],
    ],
    [
      SG,
      [
        ["Purée de pommes de terre", 60],
        ["Légumes sautés", 60],
        ["Pâtes à la sauce tomate", 70],
        ["Riz pilaf aux herbes", 60],
        ["Frites", 60],
        ["Poêlée d’haricots verts au beurre et à l’ail", 60],
      ],
    ],
    [
      SS,
      [
        ["Sauce aux herbes fraîches", 30],
        ["Sauce au poivre vert", 40],
        ["Sauce aux champignons", 40],
        ["Sauce beurre citronné", 30],
        ["Sauce beurre blanc", 45],
      ],
    ],
    [
      SD,
      [
        ["Crème brûlée à la vanille", 95],
        ["Fruits frais de saison découpés", 80],
        ["Fondant au chocolat", 105],
        ["Cheesecake framboise", 105],
        ["Glaces et sorbets (2 / 3 boules)", "55 / 75"],
      ],
    ],
  ],
  d: [
    [
      SE,
      [
        ["Salade Niçoise", 180],
        ["Salade Avocat Crevettes Royal", 220],
        ["Carpaccio de Saint-Pierre", 240],
        ["Velouté de Potiron & Saint-Jacques", 210],
        ["Foie Gras Mi-Cuit Maison", 280],
        ["Burrata & Tomates Anciennes", 190],
        ["Salade César", 180],
      ],
    ],
    [
      SP,
      [
        ["Saint-Pierre Royal", 300],
        ["Filet de Bœuf Rossini", 430],
        ["Magret de Canard Laqué", 320],
        ["Homard Grillé au Beurre", 490],
        ["Pavé de Saumon Rôti", 260],
        ["Tartare de Bœuf", 250],
        ["Tagine d’Agneau", 320],
        ["Brochette de Poulet Mariné", 230],
        ["Brochette Mixte Golden Souss, signature", 290],
        ["Brochette de Légumes", 190],
      ],
    ],
    [
      ["Pâtes et risotto", "Pasta & risotto", "معكرونة وريزوتو"],
      [
        ["Linguine Frutti di Mare", 260],
        ["Tagliatelles aux Champignons Truffés", 210],
        ["Penne Arrabbiata", 170],
        ["Spaghetti Bolognese", 190],
        ["Risotto aux Crevettes", 350],
      ],
    ],
    [
      SG,
      [
        ["Purée Fine", 60],
        ["Riz Pilaf", 60],
        ["Semoule Fine", 60],
        ["Pommes Grenaille Confites", 70],
        ["Salade Verte Citronnée", 60],
      ],
    ],
    [
      SS,
      [
        ["Beurre Blanc au Jus de Raisin Blanc", 45],
        ["Jus Corsé au Jus de Raisin Rouge", 45],
        ["Beurre à l’Ail & Persil", 35],
        ["Sauce Chimichurri", 40],
        ["Sauce Vierge", 40],
      ],
    ],
    [
      SD,
      [
        ["Tarte de Pomme Fine", 140],
        ["Panna Cotta aux Fruits Rouges", 140],
        ["Profiteroles à la Vanille", 150],
        ["Fondant au Chocolat", 105],
        ["Glaces et Sorbets (2 / 3 boules)", "55 / 75"],
        ["Fruits Frais de Saison Découpés", 80],
      ],
    ],
  ],
  k: [
    [
      ["Signatures de la maison", "House signatures", "توقيعات الفندق"],
      [
        ["Golden Souss, rhum ambré, miel de thym, safran de Taliouine", 110],
        ["Argan Old Fashioned", 120],
        ["Figue de Barbarie Spritz", 95],
        ["Imi Sunset", 100],
        ["Souss Negroni", 105],
        ["Dattes & Cannelle", 110],
        ["Atlas Mule", 90],
        ["Médina Mojito", 85],
      ],
    ],
    [
      ["Grands classiques", "Classics", "الكلاسيكيات"],
      [
        ["Margarita", 90],
        ["Piña Colada", 90],
        ["Aperol Spritz", 95],
        ["Cosmopolitan", 90],
        ["Espresso Martini", 100],
        ["Gin Tonic", 85],
      ],
    ],
    [
      ["Sans alcool", "Alcohol-free", "بدون كحول"],
      [
        ["Verger du Souss, orange, carotte, gingembre, miel", 55],
        ["Thé glacé menthe-verveine", 50],
        ["Citronnade fleur d’oranger", 50],
        ["Virgin Mojito", 55],
      ],
    ],
    [
      [
        "Vins blancs et gris (verre / bouteille)",
        "White & grey wines (glass / bottle)",
        "نبيذ أبيض ورمادي (كأس / زجاجة)",
      ],
      [
        ["Médaillon Sauvignon Blanc", "65 / 320"],
        ["Gris de Boulaouane", "60 / 290"],
        ["Val d’Argan Blanc", "75 / 380"],
        ["Chablis 1er Cru", "850"],
      ],
    ],
    [
      ["Vins rouges (verre / bouteille)", "Red wines (glass / bottle)", "نبيذ أحمر (كأس / زجاجة)"],
      [
        ["Château Roslane Cuvée Prestige", "85 / 420"],
        ["Domaine de la Zouina", "75 / 360"],
        ["Volubilia Grande Cuvée", "80 / 390"],
        ["Cuvée du Président", "70 / 340"],
        ["Château Lamothe-Bergeron", "950"],
      ],
    ],
    [
      ["Effervescents et champagnes", "Sparkling & champagne", "فوار وشمبانيا"],
      [
        ["Prosecco DOC", "80 / 480"],
        ["Champagne Moët & Chandon Impérial", "1900"],
        ["Champagne Veuve Clicquot Brut", "2300"],
      ],
    ],
    [
      ["Spiritueux (4 cl)", "Spirits (4 cl)", "مشروبات روحية (4 سل)"],
      [
        ["Chivas Regal 12 ans", 120],
        ["Jack Daniel’s", 100],
        ["Johnnie Walker Black", 110],
        ["Hennessy VS", 140],
      ],
    ],
  ],
};
function mapView() {
  return `<h2>${g(U.locT)}</h2><div class='pair'>${fig(4)}${fig(5)}</div><p>${g(U.loc)}</p><p class='note'>${g(U.shop)}</p><a class='btn on' href='${C.map}' target='_blank' rel='noopener'>${g(U.mapB)}</a><ul class='list' style='margin-top:1.5rem'><li><b>${g(U.tel)}</b><a href='tel:${C.phone.replace(/ /g, "")}'>${C.phone}</a></li><li><b>E-mail</b><a href='mailto:${C.email}'>${C.email}</a></li><li><b>Instagram</b><a href='https://www.instagram.com/${C.insta}/'>@${C.insta}</a></li></ul>`;
}
function menuView() {
  const tabs = `<div class='tabs'>${["b", "l", "d", "k"].map((k) => `<button data-mt='${k}' class='${mt === k ? "on" : ""}'>${g(U["t" + k])}</button>`).join("")}</div>`;
  const body =
    mt === "b"
      ? `<ul class='list'>${B.map((x) => `<li><b>${g(x[0])}</b>${x[1]}</li>`).join("")}</ul>`
      : M[mt]
          .map(
            (s) =>
              `<h3 class='ms'>${g(s[0])}</h3><ul class='menu'>${s[1].map((x) => `<li><span>${x[0]}</span><i></i><b>${x[1]}</b></li>`).join("")}</ul>`,
          )
          .join("");
  return `<h2>${g(U.menu)}</h2>${tabs}<p class='note'>${g(U["n" + mt])}</p>${body}`;
}
const IMG = "images/vue-ensemble.jpg";
const G = [
  {
    s: "images/galerie-jardin-domes.jpg",
    a: [
      "Les écodômes et le jardin, à la tombée de la nuit",
      "The eco-domes and garden at dusk",
      "القباب والحديقة عند الغروب",
    ],
  },
  {
    s: "images/galerie-interieur-dome.jpg",
    a: [
      "Intérieur d’un écodôme : lit king size, salon, vue sur la piscine",
      "Inside an eco-dome: king bed, lounge, view of the pool",
      "داخل قبة بيئية: سرير كبير وصالون وإطلالة على المسبح",
    ],
  },
  { s: "images/galerie-piscine.jpg", a: ["La piscine et le day pass", "The pool and day pass", "المسبح وتذكرة اليوم"] },
  {
    s: "images/galerie-restaurant.jpg",
    a: ["Le restaurant, au dîner", "The restaurant at dinner", "المطعم وقت العشاء"],
  },
  {
    s: "images/galerie-stand-surf.jpg",
    a: [
      "Le stand de surf : planches, combinaisons, accessoires",
      "The surf stand: boards, wetsuits, accessories",
      "محل ركوب الأمواج: ألواح وبدلات وإكسسوارات",
    ],
  },
  { s: "images/galerie-shop-24h.jpg", a: ["Le shop ouvert 24 h/24", "The shop, open 24/7", "المتجر المفتوح 24/24"] },
];
let lb = -1;
const PIC = { dp1: 2, dp2: 3, dp3: 2, j4: 4 };
const XP = {
  j3: "images/experience-cuisine.jpg",
  j2: "images/experience-miel-pain.jpg",
  j1: "images/experience-amlou-argan.jpg",
};
const ART = {
  j1: `<svg class="art" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient></defs><rect width="400" height="150" fill="url(#g1)"/><rect y="126" width="400" height="24" fill="#cdbf9a" opacity=".22"/><ellipse cx="120" cy="118" rx="22" ry="14" fill="#a9743a"/><ellipse cx="120" cy="118" rx="12" ry="6" fill="#7b4f22"/><ellipse cx="152" cy="126" rx="20" ry="12" fill="#b9823f"/><ellipse cx="152" cy="126" rx="10" ry="5" fill="#7b4f22"/><ellipse cx="140" cy="102" rx="18" ry="11" fill="#9a6a30"/><ellipse cx="140" cy="102" rx="9" ry="4" fill="#7b4f22"/><rect x="190" y="52" width="44" height="76" rx="10" fill="#d99a1e"/><rect x="204" y="30" width="16" height="26" rx="3" fill="#8a5a12"/><rect x="201" y="24" width="22" height="9" rx="3" fill="#e8c25a"/><rect x="198" y="74" width="28" height="30" rx="4" fill="#f3ead3" opacity=".9"/><rect x="250" y="82" width="62" height="46" rx="9" fill="#7a4a22"/><rect x="246" y="72" width="70" height="14" rx="5" fill="#d9b450"/><rect x="258" y="96" width="46" height="16" rx="3" fill="#f3ead3" opacity=".85"/></svg>`,
  j2: `<svg class="art" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient></defs><rect width="400" height="150" fill="url(#g2)"/><rect y="126" width="400" height="24" fill="#cdbf9a" opacity=".22"/><polygon points="122.0,80.0 135.9,88.0 135.9,104.0 122.0,112.0 108.1,104.0 108.1,88.0" fill="#e0a526" stroke="#b8780f" stroke-width="2"/><polygon points="149.8,80.0 163.7,88.0 163.7,104.0 149.8,112.0 135.9,104.0 135.9,88.0" fill="#e0a526" stroke="#b8780f" stroke-width="2"/><polygon points="136.0,104.0 149.9,112.0 149.9,128.0 136.0,136.0 122.1,128.0 122.1,112.0" fill="#e0a526" stroke="#b8780f" stroke-width="2"/><rect x="190" y="58" width="58" height="70" rx="14" fill="#e0a526"/><rect x="194" y="46" width="50" height="16" rx="5" fill="#8a5a12"/><rect x="200" y="82" width="38" height="26" rx="4" fill="#f3ead3" opacity=".85"/><ellipse cx="300" cy="116" rx="52" ry="22" fill="#c88f52"/><path d="M270 110q14-8 28 0M296 104q14-8 28 0M320 114q8-6 18 0" stroke="#8a5a2a" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  j3: `<svg class="art" viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient></defs><rect width="400" height="150" fill="url(#g3)"/><rect y="126" width="400" height="24" fill="#cdbf9a" opacity=".22"/><ellipse cx="200" cy="126" rx="76" ry="10" fill="#a8562c"/><path d="M138 118h124l-10 12H148z" fill="#c4683a"/><path d="M150 118Q200 48 250 118z" fill="#d98250"/><circle cx="200" cy="80" r="8" fill="#d9b450"/><path d="M184 62q-8-10 0-20t0-18M216 62q8-10 0-20t0-18" stroke="#f3ead3" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/></svg>`,
};
const fig = (i) =>
  `<figure class="shot" data-lb="${i}" role="button" tabindex="0"><img src="${G[i].s}" alt="${g(G[i].a)}" loading="lazy"></figure>`;
const U = {
  galT: ["Galerie", "Gallery", "معرض الصور"],
  imgAlt: [
    "Vue d’ensemble de Golden Souss : sept dômes, piscine, restaurant, réception et parking",
    "Overview of Golden Souss: seven domes, pool, restaurant, reception and parking",
    "منظر عام لـ Golden Souss: سبع قباب ومسبح ومطعم واستقبال وموقف سيارات",
  ],
  map: ["Localisation", "Location", "الموقع"],
  tel: ["Téléphone", "Phone", "الهاتف"],
  mapB: ["Voir sur Google Maps", "Open in Google Maps", "افتح في خرائط جوجل"],
  subj: ["Demande de réservation, Golden Souss", "Booking request, Golden Souss", "طلب حجز، Golden Souss"],
  menu: ["Carte", "Menu", "القائمة"],
  tb: ["Petit-déjeuner", "Breakfast", "الفطور"],
  tl: ["Déjeuner", "Lunch", "الغداء"],
  td: ["Dîner", "Dinner", "العشاء"],
  tk: ["Boissons", "Drinks", "المشروبات"],
  nb: [
    "Buffet marocain. Inclus pour les clients des dômes, 110 DH par personne pour les visiteurs.",
    "Moroccan buffet. Included for dome guests, 110 MAD per person for visitors.",
    "بوفيه مغربي. مشمول لنزلاء القباب و110 درهم للشخص للزوار.",
  ],
  nl: [
    "Prix en DH TTC. Déjeuner servi sans alcool.",
    "Prices in MAD incl. tax. Lunch is served without alcohol.",
    "الأثمنة بالدرهم مع الضريبة. الغداء يقدم بدون كحول.",
  ],
  nd: [
    "Prix en DH TTC. Dîner à la carte avec animation culturelle ou musicale.",
    "Prices in MAD incl. tax. À la carte dinner with cultural or live music entertainment.",
    "الأثمنة بالدرهم مع الضريبة. عشاء حسب القائمة مع فقرات ثقافية أو موسيقية.",
  ],
  nk: [
    "Prix en DH TTC. Boissons alcoolisées servies au dîner, sous réserve d’autorisation. L’abus d’alcool est dangereux pour la santé. Réservé aux personnes majeures.",
    "Prices in MAD incl. tax. Alcoholic drinks are served at dinner, subject to authorisation. Alcohol abuse is dangerous for your health. For adults only.",
    "الأثمنة بالدرهم مع الضريبة. تقدم المشروبات الكحولية في العشاء بعد الحصول على الترخيص. الإفراط في الكحول مضر بالصحة. للبالغين فقط.",
  ],
  cta1: ["Réserver mon séjour", "Book my stay", "احجز إقامتي"],
  dayT: ["Une journée à Golden Souss", "A day at Golden Souss", "يوم في Golden Souss"],
  locT: ["Où nous trouver", "Find us", "أين نجدنا"],
  loc: [
    "À Imi Ouaddar, sur la côte atlantique du Souss-Massa, près de la route côtière entre Agadir, Taghazout et Essaouira. Parking sur place.",
    "In Imi Ouaddar, on the Atlantic coast of Souss-Massa, near the coastal road linking Agadir, Taghazout and Essaouira. On-site parking.",
    "في إيمي وادار على الساحل الأطلسي لسوس ماسة، قرب الطريق الساحلي بين أكادير وتغازوت والصويرة. موقف سيارات داخل الفندق.",
  ],
  stay: ["Dômes", "Domes", "القباب"],
  eat: ["Restaurant", "Restaurant", "المطعم"],
  exp: ["Expériences", "Experiences", "التجارب"],
  res: ["Réserver", "Book", "احجز"],
  h1: [
    "Dormez dans un dôme, entre Agadir et Taghazout.",
    "Sleep in a dome, between Agadir and Taghazout.",
    "نم في قبة بين أكادير وتغازوت.",
  ],
  sub: [
    "Sept écodômes, une piscine, un restaurant et des journées avec les habitants d’Imi Ouaddar.",
    "Seven eco-domes, a pool, a restaurant and days spent with the people of Imi Ouaddar.",
    "سبع قباب بيئية ومسبح ومطعم وأيام مع سكان إيمي وادار.",
  ],
  arr: ["Arrivée", "Check-in", "الوصول"],
  dep: ["Départ", "Check-out", "المغادرة"],
  gu: ["Voyageurs", "Guests", "الضيوف"],
  see: ["Voir les dômes", "See the domes", "شاهد القباب"],
  why: ["Un séjour à Imi Ouaddar", "A stay in Imi Ouaddar", "إقامة في إيمي وادار"],
  stayT: ["Nos écodômes", "Our eco-domes", "قبابنا البيئية"],
  eatT: ["Restaurant", "Restaurant", "المطعم"],
  sigT: ["Quelques plats du dîner", "From the dinner menu", "من قائمة العشاء"],
  dpT: ["Day pass piscine", "Pool day pass", "يوم في المسبح"],
  jT: ["Journées avec les habitants", "Days with the locals", "أيام مع السكان"],
  shop: [
    "Au parking : un stand de matériel de surf et un shop ouvert 24 h/24.",
    "In the car park: a surf gear stand and a shop open 24/7.",
    "عند موقف السيارات: محل لمعدات ركوب الأمواج ومتجر مفتوح 24/24.",
  ],
  sevenD: [
    "7 écodômes disponibles, petit-déjeuner inclus.",
    "7 eco-domes available, breakfast included.",
    "7 قباب متاحة والفطور مشمول.",
  ],
  night: ["par nuit", "per night", "لليلة"],
  pp: ["par personne", "per person", "للشخص"],
  fl: ["forfait", "package", "للباقة"],
  add: ["Ajouter", "Add", "أضف"],
  del: ["Retirer", "Remove", "احذف"],
  cur: ["DH", "MAD", "درهم"],
  rst: ["Préparer votre réservation", "Prepare your booking", "جهز حجزك"],
  nm: ["Nom complet", "Full name", "الاسم الكامل"],
  none: [
    "Rien de choisi. Ajoutez un dôme ou une expérience.",
    "Nothing selected. Add a dome or an experience.",
    "لم تختر شيئا. أضف قبة أو تجربة.",
  ],
  nights: ["nuits", "nights", "ليالٍ"],
  tot: ["Total estimé", "Estimated total", "المجموع التقريبي"],
  send: ["Envoyer par e-mail", "Send by email", "أرسل عبر البريد"],
  wn: [
    "L’établissement confirmera votre demande par e-mail.",
    "The team will confirm your request by email.",
    "سيؤكد لك الفريق الطلب عبر البريد.",
  ],
  msg: [
    "Bonjour, je souhaite réserver à Golden Souss : ",
    "Hello, I would like to book at Golden Souss: ",
    "السلام عليكم، أريد الحجز في Golden Souss: ",
  ],
  ci: ["du", "from", "من"],
  co: ["au", "to", "إلى"],
  pers: ["voyageur(s)", "guest(s)", "ضيف"],
};
const H = [
  [
    ["Écodômes de 40 m²", "Eco-domes of 40 m²", "قباب بيئية بمساحة 40 م²"],
    [
      "Lit king size, petit salon, kitchenette, terrasse et climatisation.",
      "King bed, small lounge, kitchenette, terrace and air conditioning.",
      "سرير كبير وصالون صغير ومطبخ صغير وتراس وتكييف.",
    ],
  ],
  [
    ["Piscine de 80 m²", "80 m² pool", "مسبح بمساحة 80 م²"],
    [
      "Ouverte aux clients et aux visiteurs avec le day pass.",
      "Open to guests and to visitors with a day pass.",
      "مفتوح للنزلاء والزوار عبر تذكرة اليوم.",
    ],
  ],
  [
    ["Restaurant de 80 couverts", "Restaurant seating 80", "مطعم بـ 80 مقعدا"],
    [
      "Buffet marocain le matin, carte à midi, dîner avec animation.",
      "Moroccan buffet in the morning, à la carte at noon, dinner with entertainment.",
      "بوفيه مغربي صباحا وقائمة ظهرا وعشاء بفقرات ترفيهية.",
    ],
  ],
  [
    ["Zéro plastique", "Zero plastic", "بلا بلاستيك"],
    [
      "Matériaux d’anciennes maisons berbères réemployés, verres et carafes réutilisables.",
      "Materials reclaimed from old Berber houses, reusable glasses and carafes.",
      "مواد معاد استعمالها من بيوت أمازيغية قديمة وكؤوس وأباريق قابلة لإعادة الاستعمال.",
    ],
  ],
];
const IT = {
  dome: { t: "n", p: 1100 },
  dp1: { t: "p", p: 200 },
  dp2: { t: "p", p: 290 },
  dp3: { t: "f", p: 600 },
  j1: { t: "p", p: 250 },
  j2: { t: "p", p: 250 },
  j3: { t: "p", p: 350 },
  j4: { t: "p", p: 450 },
};
const N = {
  dome: [
    ["Écodôme", "Eco-dome", "قبة بيئية"],
    [
      "40 m², lit king size, petit salon, kitchenette, salle de bain, Wi-Fi. 2 à 3 personnes.",
      "40 m², king bed, lounge, kitchenette, bathroom, Wi-Fi. 2 to 3 guests.",
      "40 م²، سرير كبير وصالون ومطبخ صغير وحمام وواي فاي. من 2 إلى 3 أشخاص.",
    ],
  ],
  dp1: [
    ["Day pass Classique", "Classic day pass", "تذكرة المسبح الكلاسيكية"],
    [
      "Piscine de 10 h à 18 h, transat, serviette et boisson de bienvenue.",
      "Pool 10 am to 6 pm, sunbed, towel and welcome drink.",
      "المسبح من 10 صباحا إلى 6 مساء مع كرسي ومنشفة ومشروب ترحيب.",
    ],
  ],
  dp2: [
    ["Day pass Gourmand", "Gourmet day pass", "تذكرة المسبح مع الغداء"],
    [
      "Day pass Classique avec déjeuner : plat du jour et boisson.",
      "Classic day pass with lunch: dish of the day and a drink.",
      "التذكرة الكلاسيكية مع الغداء: طبق اليوم ومشروب.",
    ],
  ],
  dp3: [
    ["Day pass Famille", "Family day pass", "تذكرة المسبح للعائلة"],
    [
      "2 adultes et 2 enfants, accès à la piscine et transats.",
      "2 adults and 2 children, pool access and sunbeds.",
      "بالغان وطفلان مع المسبح والكراسي.",
    ],
  ],
  j1: [
    ["Argan et amlou", "Argan and amlou", "الأركان وأملو"],
    [
      "Cassage des noix, pressage de l’huile, amlou et déjeuner marocain avec une coopérative féminine.",
      "Cracking nuts, pressing the oil, making amlou and a Moroccan lunch with a women’s cooperative.",
      "كسر حبات الأركان وعصر الزيت وصنع أملو وغداء مغربي مع تعاونية نسائية.",
    ],
  ],
  j2: [
    ["Miel et pain berbère", "Honey and Berber bread", "العسل والخبز الأمازيغي"],
    [
      "Visite chez un apiculteur, dégustation et cuisson du pain au four traditionnel.",
      "Visit a beekeeper, tasting and bread baked in a traditional oven.",
      "زيارة لمربي نحل وتذوق وخبز في الفرن التقليدي.",
    ],
  ],
  j3: [
    ["Cuisine avec les habitantes", "Cooking with local women", "الطبخ مع نساء القرية"],
    [
      "Préparation d’un tajine et de msemen, puis repas partagé.",
      "Make a tagine and msemen, then share the meal.",
      "إعداد طاجين ومسمن ثم وجبة مشتركة.",
    ],
  ],
  j4: [
    ["Surf et village", "Surf and village", "ركوب الأمواج والقرية"],
    [
      "Initiation au surf, balade dans le village et dîner à Golden Souss.",
      "Surf lesson, a walk through the village and dinner at Golden Souss.",
      "حصة ركوب الأمواج وجولة في القرية وعشاء في Golden Souss.",
    ],
  ],
};
const E = [
  [
    ["Petit-déjeuner buffet", "Breakfast buffet", "بوفيه الفطور"],
    [
      "Msemen, baghrir, amlou, pains, fromages, œufs à la demande, fruits. Inclus pour les clients des dômes, 110 DH pour les visiteurs.",
      "Msemen, baghrir, amlou, breads, cheeses, eggs to order, fruit. Included for dome guests, 110 MAD for visitors.",
      "مسمن وبغرير وأملو وخبز وأجبان وبيض حسب الطلب وفواكه. مشمول لنزلاء القباب و110 درهم للزوار.",
    ],
    "110",
  ],
  [
    ["Déjeuner à la carte", "Lunch à la carte", "غداء حسب القائمة"],
    [
      "Salades, burgers, pâtes et plats marocains. Sans alcool.",
      "Salads, burgers, pasta and Moroccan dishes. Alcohol-free.",
      "سلطات وبرغر ومعكرونة وأطباق مغربية. بدون كحول.",
    ],
    "≈ 190",
  ],
  [
    ["Dîner gastronomique", "Gourmet dinner", "عشاء راقٍ"],
    [
      "Carte gastronomique avec animation culturelle ou musicale. Réservation conseillée.",
      "Gourmet menu with cultural or live music entertainment. Booking recommended.",
      "قائمة راقية مع فقرات ثقافية أو موسيقية. يفضل الحجز.",
    ],
    "≈ 500",
  ],
];
const D = [
  [["Tajine d’agneau", "Lamb tagine", "طاجين لحم الخروف"], 320],
  [["Saint-Pierre royal", "Royal John Dory", "سان بيير ملكي"], 300],
  [["Brochette mixte Golden Souss", "Golden Souss mixed skewers", "مشاوي Golden Souss المشكلة"], 290],
  [["Fondant au chocolat", "Chocolate fondant", "فوندان الشوكولاتة"], 105],
];
