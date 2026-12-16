/* Huzzo Bespoke Brand Systems, Huzzo-DNA & 3 Design-Architectuurrichtingen (15 dec 2026) */
window.HUZZO_LAYOUTS = [
  { id: "a", code: "Design A", title: "Licht & Leefstijl", subtitle: "Loftbeeld + zwevende cijfers", img: "assets/lifestyle-hero.jpg" },
  { id: "b", code: "Design B", title: "Architectuur & Rust", subtitle: "Full-bleed gevel + Klopt-balk", img: "assets/hero-architecture.jpg" },
  { id: "c", code: "Design C", title: "Modernist & Contrast", subtitle: "Split foto + inkt reality-check", img: "assets/hero-pine.jpg" },
  { id: "d", code: "Design D", title: "Product op het Podium", subtitle: "Grote belofte + 6-stappen dossier", img: "assets/lifestyle-living.jpg" },
  { id: "e", code: "Design E", title: "Woonbeleving & Terras", subtitle: "Dakterras + zwevende hoofdkaart", img: "assets/lifestyle-terrace.jpg" },
  { id: "f", code: "Design F", title: "Bento & Sleutels", subtitle: "Bento-raster met foto's + AI", img: "assets/calm-morning.jpg" }
];

window.HUZZO_SHOWCASE = [
  { num: 1, name: "Licht & Leefstijl", layout: "a", dir: "w3", icon: "I6", preset: "h1", font: "jakarta" },
  { num: 2, name: "Architectuur & Rust", layout: "b", dir: "w5", icon: "I1", preset: "h2", font: "outfit" },
  { num: 3, name: "Modernist & Contrast", layout: "c", dir: "w2", icon: "I4", preset: "h3", font: "bricolage" },
  { num: 4, name: "Product op het Podium", layout: "d", dir: "w1", icon: "I3", preset: "h4", font: "jakarta" },
  { num: 5, name: "Woonbeleving & Terras", layout: "e", dir: "w4", icon: "I2", preset: "h5", font: "dmsans" },
  { num: 6, name: "Bento & Sleutels", layout: "f", dir: "w6", icon: "I5", preset: "h6", font: "sora" }
];

window.HUZZO_DIRS = {
  w1: {
    id: "w1",
    num: "W1",
    family: "Zuiver woordmerk",
    name: "Soft-Tech huzzo.",
    subtitle: "Vloeiende moderne onderkast naast los Huis-h baken",
    tagline: "Strak modern woordmerk in vloeiende geometrie met de Huzzo-rode ronde punt, naast jouw Huis-h icoon in app en tabblad.",
    strategy: "Laat het woordmerk zo zuiver mogelijk ademen met zachte curven, terwijl het Huis-h icoon los alle kracht pakt als app-icoon.",
    unity: "Vloeiende Plus Jakarta Sans lettervormen met handmatig geplaatste Huzzo-rode cirkelpunt op de basislijn.",
    boipNote: "100% BOIP-zuiver: puur typografisch woordmerk (nr. 1561131 intact) naast zelfstandig Huis-h icoon.",
    appBg: "#111318",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 156 62" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <text x="4" y="48" fill="currentColor" font-family="'Plus Jakarta Sans', sans-serif" font-size="48" font-weight="800" letter-spacing="-2.4">huzzo</text>
        <circle cx="141" cy="44" r="5" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I1", size);
    }
  },

  w2: {
    id: "w2",
    num: "W2",
    family: "Karakter-woordmerk",
    name: "Bricolage huzzo. met Dak-knipoog",
    subtitle: "Eigenzinnig karakterwoordmerk met subtiel dakaccent boven de h",
    tagline: "Warmer en jonger dan een strakke fintech-font, met een eigenwijze dakboog boven de h en Huzzo-rode bakenpunt.",
    strategy: "Ontworpen om jong en vertrouwd tegelijk te zijn: karaktervolle lettervormen zonder het stijve oude bankgevoel.",
    unity: "Handgezette dak-accentlijn boven de h en iets stevigere ronde bakenstip rechts.",
    boipNote: "Eigen woordmerkbeeld rond huzzo.; past direct binnen bestaand geregistreerd woordmerk.",
    appBg: "#1E40AF",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 160 64" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 13L18 6L28 13" stroke="var(--accent, #1D4ED8)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="4" y="51" fill="currentColor" font-family="'Bricolage Grotesque', sans-serif" font-size="49" font-weight="800" letter-spacing="-1.8">huzzo</text>
        <circle cx="145" cy="47" r="5.3" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I6", size);
    }
  },

  w3: {
    id: "w3",
    num: "W3",
    family: "Icoon ervoor (in zegel)",
    name: "Inkt-Zegel + huzzo.",
    subtitle: "Huis-h icoon in een rustig inkt-zegel links van het woordmerk",
    tagline: "Compact inkt-zegel met het Huis-h icoon links naast een scherp DM Sans woordmerk.",
    strategy: "Lost de botsing voor de letter h volledig op: de compacte tegel draagt de Huis-h vooraan als herkenbaar merkzegel.",
    unity: "De rode bakenpunt in het zegel en de rode punt achter huzzo. verbinden beide delen één-op-één.",
    boipNote: "100% BOIP-zuiver: beeldtegel duidelijk gescheiden van het geregistreerde woordmerk huzzo.",
    appBg: "#111318",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32, iconId) {
      var ic = window.resolveHuzzoIcon ? window.resolveHuzzoIcon(iconId || "I1") : (iconId || "I1");
      var inner = window.getHuzzoIconInnerSvg ? window.getHuzzoIconInnerSvg(ic, true) : `<path fill="var(--bg, #FFFFFF)" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="48.5" cy="14.5" r="5.5" fill="var(--dot, #E12D39)"/>`;
      var tx = ic === "I6" ? "translate(2, 13.5) scale(0.56)" : (ic === "I2" ? "translate(3.5, 11) scale(0.58)" : "translate(5.5, 11) scale(0.63)");
      return `<svg height="${height}" viewBox="0 0 210 62" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="7" width="48" height="48" rx="14" fill="currentColor"/>
        <g transform="${tx}">${inner}</g>
        <text x="63" y="47" fill="currentColor" font-family="'DM Sans', sans-serif" font-size="46" font-weight="800" letter-spacing="-2.1">huzzo</text>
        <circle cx="193" cy="43" r="4.8" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I1", size);
    }
  },

  w4: {
    id: "w4",
    num: "W4",
    family: "Icoon ervoor (open)",
    name: "Tweelaags Huis-h + huzzo.",
    subtitle: "Open tweekleurig Huis-h icoon direct links voor het woordmerk",
    tagline: "Vrij tweekleurig Huis-h symbool (brondata + dak) direct links van vloeiende Outfit-typografie.",
    strategy: "Lichter en moderner dan een zwaar blokkader ervoor: links brondossier en dak, rechts smooth huzzo.",
    unity: "Tweelaagse poot in Huzzo-inkt en dak in Huzzo-blauw sluiten direct aan op Outfit.",
    boipNote: "Duidelijk los beeldmerk links van het zuivere woordmerk huzzo.",
    appBg: "#1D4ED8",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32, iconId) {
      var ic = window.resolveHuzzoIcon ? window.resolveHuzzoIcon(iconId || "I4") : (iconId || "I4");
      var inner = window.getHuzzoIconInnerSvg ? window.getHuzzoIconInnerSvg(ic, false) : `<rect x="8" y="10" width="11" height="44" rx="4.5" fill="currentColor"/><path fill="var(--accent, #1D4ED8)" d="M19 27L30.8 19C32.2 18 34.1 18 35.5 19L45.5 26C47 27 48 28.7 48 30.6V50C48 52.2 46.2 54 44 54H41C38.8 54 37 52.2 37 50V33.6C37 32.3 36.3 31.1 35.2 30.4L32.5 28.8L19 37.8Z"/><circle cx="44" cy="13.5" r="5" fill="var(--dot, #E12D39)"/>`;
      var tx = ic === "I6" ? "translate(-2, 10) scale(0.68)" : (ic === "I2" ? "translate(-1, 6) scale(0.70)" : "translate(2, 6) scale(0.76)");
      return `<svg height="${height}" viewBox="0 0 208 62" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <g transform="${tx}">${inner}</g>
        <text x="58" y="48" fill="currentColor" font-family="'Outfit', sans-serif" font-size="47" font-weight="800" letter-spacing="-1.6">huzzo</text>
        <circle cx="192" cy="44" r="4.8" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I4", size);
    }
  },

  w5: {
    id: "w5",
    num: "W5",
    family: "Geïntegreerde schuine h",
    name: "Schuine Huis-h + Smooth uzzo.",
    subtitle: "Geïntegreerde schuine h in één vloeiende lijn met Outfit letters",
    tagline: "Vloeiende geïntegreerde schuine Huis-h als eerste letter, direct doorgetrokken in moderne geometrie.",
    strategy: "Behoudt de herkenbare schuine Huis-h als eerste letter, zodat de merknaam en het huissymbool één slim woord worden.",
    unity: "Vloeiende dak-h leidt natuurlijk naar u-z-z-o plus de Huzzo-rode cirkelpunt.",
    boipNote: "Eén geïntegreerd beeldwoordmerk zonder dubbele h vooraan.",
    appBg: "#111318",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 166 62" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M6 12C6 10.6 7.1 9.5 8.5 9.5H13C14.4 9.5 15.5 10.6 15.5 12V25.5L25.6 18.8C26.9 17.9 28.6 17.9 29.9 18.8L38.2 24.4C39.6 25.3 40.4 26.8 40.4 28.5V48.5C40.4 49.9 39.3 51 37.9 51H33.5C32.1 51 31 49.9 31 48.5V31.6C31 30.6 30.5 29.7 29.6 29.2L27.7 28L15.5 36V48.5C15.5 49.9 14.4 51 13 51H8.5C7.1 51 6 49.9 6 48.5V12Z"/>
        <text x="45" y="49" fill="currentColor" font-family="'Outfit', sans-serif" font-size="47" font-weight="800" letter-spacing="-1.6">uzzo</text>
        <circle cx="151" cy="45" r="4.9" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I3", size);
    }
  },

  w6: {
    id: "w6",
    num: "W6",
    family: "Architecturale bovenkast",
    name: "Editorial HUZZO. met Dak-H",
    subtitle: "Zelfverzekerde bovenkast Sora + schuine architectonische H-balk",
    tagline: "Een totaal ander woordbeeld: strak, zelfverzekerd en mijlenver weg van traditionele hypotheekwinkel-logo's.",
    strategy: "Doorbreekt de lieve onderkast in de branche met brede bovenkast en één blauwe schuine dakbalk in de H.",
    unity: "Opwaartse daklijn in de H vormt samen met de rode cirkelpunt een helder architectonisch teken.",
    boipNote: "BOIP-woordmerk nr. 1561131 dekt zowel huzzo als HUZZO.",
    appBg: "#111318",
    appInk: "#FFFFFF",
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 202 62" fill="none" aria-label="HUZZO" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 17.5V45.5M34 17.5V45.5" stroke="currentColor" stroke-width="6.8" stroke-linecap="round"/>
        <path d="M11 33L21.5 24.5L32 29.5" stroke="var(--accent, #1D4ED8)" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="46" y="47" fill="currentColor" font-family="'Sora', sans-serif" font-size="41" font-weight="800" letter-spacing="1.2">UZZO</text>
        <circle cx="187" cy="43" r="4.9" fill="var(--dot, #E12D39)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return window.getHuzzoIconSvg("I5", size);
    }
  }
};

window.resolveHuzzoLayout = function (id) {
  return (id === "a" || id === "b" || id === "c" || id === "d" || id === "e" || id === "f") ? id : "a";
};

window.resolveHuzzoDir = function (id) {
  var map = { d1: "w1", d2: "w5", d3: "w3", l1: "w1", l2: "w2", l3: "w3", l4: "w4", l5: "w5", l6: "w6" };
  var key = map[id] || id;
  return (window.HUZZO_DIRS && window.HUZZO_DIRS[key]) ? key : "w3";
};

window.getHuzzoIconInnerSvg = function (iconId, inverseSeal) {
  var key = window.resolveHuzzoIcon ? window.resolveHuzzoIcon(iconId) : (iconId || "I1");
  var fg = inverseSeal ? "var(--bg, #FFFFFF)" : "currentColor";
  var acc = inverseSeal ? "var(--bg, #FFFFFF)" : "var(--accent, #1D4ED8)";
  var dot = "var(--dot, #E12D39)";
  var cutout = inverseSeal ? "currentColor" : "var(--bg, #FFFFFF)";
  if (key === "I1") {
    return `<path fill="${fg}" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="48.5" cy="14.5" r="5.2" fill="${dot}"/>`;
  }
  if (key === "I2") {
    return `<path fill="${fg}" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="59" cy="49" r="5" fill="${dot}"/>`;
  }
  if (key === "I3") {
    return `<path fill="none" stroke="${fg}" stroke-width="8.8" stroke-linecap="round" stroke-linejoin="round" d="M15 14V50M15 36L35 20.5L50 31V50"/><circle cx="49" cy="14" r="5" fill="${dot}"/>`;
  }
  if (key === "I4") {
    return `<rect x="13" y="10" width="11" height="44" rx="4.5" fill="${fg}"/><path fill="${acc}" d="M24 27L35.8 19C37.2 18 39.1 18 40.5 19L50.5 26C52 27 53 28.7 53 30.6V50C53 52.2 51.2 54 49 54H46C43.8 54 42 52.2 42 50V33.6C42 32.3 41.3 31.1 40.2 30.4L37.5 28.8L24 37.8Z"/><circle cx="49" cy="13.5" r="5" fill="${dot}"/>`;
  }
  if (key === "I5") {
    return `<path fill="${fg}" d="M13 14.5C13 12 15 10 17.5 10H22C24.5 10 26.5 12 26.5 14.5V24L35 17.8C36.8 16.5 39.2 16.5 41 17.8L49.5 24C51.7 25.6 53 28.2 53 30.9V49.5C53 52 51 54 48.5 54H41.5V41C41.5 36.8 38.2 33.5 34 33.5C29.8 33.5 26.5 36.8 26.5 41V54H17.5C15 54 13 52 13 49.5V14.5Z"/><path fill="${cutout}" d="M27.5 54V41.5C27.5 37.9 30.4 35 34 35C37.6 35 40.5 37.9 40.5 41.5V54H27.5Z"/><circle cx="38" cy="10" r="4.8" fill="${dot}"/>`;
  }
  return `<path fill="${fg}" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><g class="hz-bounce-dot"><circle cx="0" cy="0" r="5" fill="${dot}"/></g>`;
};

window.getHuzzoAnimatedHIcon = function (size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 -14 74 78" fill="none" aria-label="Geanimeerd Huzzo Huis-h icoon" xmlns="http://www.w3.org/2000/svg">${window.getHuzzoIconInnerSvg("I6", false)}</svg>`;
};

window.HUZZO_ICON_ARCHIVE = [
  {
    id: "I1", name: "I1: Verfijnde Huis-h (basis R1)", tag: "Basis Huis-h",
    note: "Vloeiende Huis-h met de ronde bakenpunt rechtsboven.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #E12D39)"/></svg>`;
    }
  },
  {
    id: "I2", name: "I2: Rustende Huis-h met punt (h.)", tag: "Eindpose h.",
    note: "De Huis-h als zelfstandig monogram met de ronde Huzzo-punt op de basislijn rechts.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 72 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="59" cy="49" r="5" fill="var(--dot, #E12D39)"/></svg>`;
    }
  },
  {
    id: "I3", name: "I3: Vloeiend Lint-Dak (smooth)", tag: "Ultra-strak",
    note: "Één doorlopende lijn met zachte hoeken die ook als 16px favicon superscherp blijft.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="currentColor" stroke-width="8.8" stroke-linecap="round" stroke-linejoin="round" d="M15 14V50M15 36L35 20.5L50 31V50"/><circle cx="49" cy="14" r="5" fill="var(--dot, #E12D39)"/></svg>`;
    }
  },
  {
    id: "I4", name: "I4: Tweelaags Dossier & Dak (basis R2)", tag: "Tweelaags",
    note: "Stevige brondata-poot en Huzzo-blauw dakvlak met ronde punt.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="10" width="11" height="44" rx="4.5" fill="currentColor"/><path fill="var(--accent, #1D4ED8)" d="M24 27L35.8 19C37.2 18 39.1 18 40.5 19L50.5 26C52 27 53 28.7 53 30.6V50C53 52.2 51.2 54 49 54H46C43.8 54 42 52.2 42 50V33.6C42 32.3 41.3 31.1 40.2 30.4L37.5 28.8L24 37.8Z"/><circle cx="49" cy="13.5" r="5" fill="var(--dot, #E12D39)"/></svg>`;
    }
  },
  {
    id: "I5", name: "I5: Portaal / Sleutelgat Huis-h", tag: "Eigen & slim",
    note: "Uitgespaarde open boog als huisdeur met ronde Huzzo-bakenpunt erboven.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M13 14.5C13 12 15 10 17.5 10H22C24.5 10 26.5 12 26.5 14.5V24L35 17.8C36.8 16.5 39.2 16.5 41 17.8L49.5 24C51.7 25.6 53 28.2 53 30.9V49.5C53 52 51 54 48.5 54H41.5V41C41.5 36.8 38.2 33.5 34 33.5C29.8 33.5 26.5 36.8 26.5 41V54H17.5C15 54 13 52 13 49.5V14.5Z"/><circle cx="38" cy="10" r="4.8" fill="var(--dot, #E12D39)"/></svg>`;
    }
  },
  {
    id: "I6", name: "I6: Geanimeerde Huis-h (schoorsteen -> h.)", tag: "Live animatie",
    note: "De rode punt valt van boven op de schoorsteen, stuitert over het dak en landt achter de h.",
    svg(size = 40) {
      return window.getHuzzoAnimatedHIcon(size);
    }
  }
];

window.resolveHuzzoIcon = function (iconId) {
  var map = { R1: "I1", R2: "I4", R3: "I5", R4: "I3", R5: "I4", R6: "I5", R7: "I1", R8: "I6", ANIM: "I6" };
  var key = map[iconId] || iconId;
  var list = window.HUZZO_ICON_ARCHIVE || [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === key) return key;
  }
  return "I6";
};

window.getHuzzoIconSvg = function (iconId, size) {
  var key = window.resolveHuzzoIcon(iconId);
  var list = window.HUZZO_ICON_ARCHIVE || [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === key) return list[i].svg(size || 32);
  }
  return list[0] ? list[0].svg(size || 32) : "";
};

window.HUZZO_FONTS = {
  jakarta: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  outfit: '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif',
  sora: '"Sora", -apple-system, BlinkMacSystemFont, sans-serif',
  dmsans: '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  bricolage: '"Bricolage Grotesque", -apple-system, BlinkMacSystemFont, sans-serif'
};

window.HUZZO_PRESETS = [
  /* 6 Huzzo-DNA Kleurafwerkingen (#1 t/m #6, direct zichtbaar per palet) */
  {
    id: "h1", code: "H1", group: "licht", groupLabel: "Daglicht",
    name: "Spierwit & Huzzo-Blauw", note: "Spierwit, leisteen-inkt, heldere Huzzo-blauw knop en rode punt",
    glow1: "rgba(29,78,216,0.08)", glow2: "rgba(225,45,57,0.05)", bg: "#FFFFFF", soft: "#F5F7FB", card: "#FFFFFF",
    ink: "#0F172A", muted: "#475569", border: "#E2E8F0",
    accent: "#1D4ED8", cta: "#1D4ED8", ctaHover: "#1E40AF", ctaInk: "#FFFFFF", dot: "#E12D39", dark: false,
    scrimStart: "rgba(255,255,255,0.96)", scrimMid: "rgba(255,255,255,0.88)"
  },
  {
    id: "h2", code: "H2", group: "licht", groupLabel: "Daglicht",
    name: "Warm Papier & Marine", note: "Warm papier met diep marine knop en Huzzo-rode punt",
    glow1: "rgba(30,58,138,0.06)", glow2: "rgba(224,58,47,0.05)", bg: "#FAF6EE", soft: "#F1EADF", card: "#FFFFFF",
    ink: "#141824", muted: "#57534E", border: "#E5DEC9",
    accent: "#1E3A8A", cta: "#0F1F3D", ctaHover: "#1E3A8A", ctaInk: "#FFFFFF", dot: "#E03A2F", dark: false,
    scrimStart: "rgba(250,246,238,0.96)", scrimMid: "rgba(250,246,238,0.88)"
  },
  {
    id: "h3", code: "H3", group: "avond", groupLabel: "Avond",
    name: "Diep Grafiet-Inkt", note: "Diep grafiet-inkt met spierwitte tekst en rode punt",
    glow1: "rgba(96,165,250,0.16)", glow2: "rgba(240,68,56,0.10)", bg: "#12141B", soft: "#1A1D27", card: "#1F2430",
    ink: "#F8FAFC", muted: "#B4BCCB", border: "rgba(255,255,255,0.14)",
    accent: "#60A5FA", cta: "#FFFFFF", ctaHover: "#E2E8F0", ctaInk: "#12141B", dot: "#F04438", dark: true,
    scrimStart: "rgba(18,20,27,0.96)", scrimMid: "rgba(18,20,27,0.88)"
  },
  {
    id: "h4", code: "H4", group: "licht", groupLabel: "Daglicht",
    name: "Zwitsers Monochroom", note: "Zwitserse helderheid: zwart-wit met alléén de rode Huzzo-punt",
    glow1: "rgba(17,19,24,0.04)", glow2: "rgba(217,38,50,0.05)", bg: "#FFFFFF", soft: "#F4F4F5", card: "#FFFFFF",
    ink: "#111318", muted: "#52525B", border: "#E4E4E7",
    accent: "#111318", cta: "#111318", ctaHover: "#27272A", ctaInk: "#FFFFFF", dot: "#D92632", dark: false,
    scrimStart: "rgba(255,255,255,0.96)", scrimMid: "rgba(255,255,255,0.88)"
  },
  {
    id: "h5", code: "H5", group: "licht", groupLabel: "Daglicht",
    name: "Zacht Zand & Leigrijs", note: "Warm zandpapier met leigrijs en subtiel petrol accent",
    glow1: "rgba(15,118,110,0.08)", glow2: "rgba(225,45,57,0.04)", bg: "#F3EFE7", soft: "#E9E3D7", card: "#FCFBF8",
    ink: "#1E293B", muted: "#475569", border: "#DDD6C8",
    accent: "#0F766E", cta: "#1E293B", ctaHover: "#0F766E", ctaInk: "#FFFFFF", dot: "#E12D39", dark: false,
    scrimStart: "rgba(243,239,231,0.96)", scrimMid: "rgba(243,239,231,0.88)"
  },
  {
    id: "h6", code: "H6", group: "licht", groupLabel: "Daglicht",
    name: "Helder IJsblauw & Koningsblauw", note: "Frisse ijsblauwe basis met helderblauwe knop en rode punt",
    glow1: "rgba(2,132,199,0.12)", glow2: "rgba(225,45,57,0.04)", bg: "#F1F7FE", soft: "#E3EFFC", card: "#FFFFFF",
    ink: "#0B1B3D", muted: "#475E82", border: "#D1E2F6",
    accent: "#0284C7", cta: "#0284C7", ctaHover: "#0369A1", ctaInk: "#FFFFFF", dot: "#E12D39", dark: false,
    scrimStart: "rgba(241,247,254,0.96)", scrimMid: "rgba(241,247,254,0.88)"
  }
];

window.resolveHuzzoPreset = function (presetId) {
  var alias = {
    p01: "h1", p02: "h2", p03: "h4", p04: "h6", p05: "h1", p06: "h2", p07: "h3", p08: "h3",
    k01: "h1", k05: "h2", k08: "h6", k09: "h3",
    v01: "h6", v06: "h2", v16: "h3"
  };
  var key = alias[presetId] || presetId;
  var list = window.HUZZO_PRESETS || [];
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === key) return key;
  }
  return "h1";
};

window.applyHuzzoPreset = function (presetId) {
  var key = window.resolveHuzzoPreset(presetId);
  var list = window.HUZZO_PRESETS || [];
  var pr = null;
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === key) { pr = list[i]; break; }
  }
  if (!pr) return null;
  var root = document.documentElement;
  var st = root.style;
  root.setAttribute("data-surface", pr.dark ? "schemer" : "light");
  root.setAttribute("data-preset", pr.id);

  st.setProperty("--bg", pr.bg);
  st.setProperty("--bg-soft", pr.soft);
  st.setProperty("--surface", pr.soft);
  st.setProperty("--card", pr.card);
  st.setProperty("--card-alt", pr.soft);
  st.setProperty("--ink", pr.ink);
  st.setProperty("--ink-2", pr.ink);
  st.setProperty("--ink-muted", pr.muted);
  st.setProperty("--ink-subtle", pr.muted);
  st.setProperty("--muted", pr.muted);
  st.setProperty("--border", pr.border);
  st.setProperty("--accent", pr.accent);
  st.setProperty("--accent-strong", pr.accent);
  st.setProperty("--accent-soft", pr.dark ? "rgba(255,255,255,0.12)" : "rgba(17,19,24,0.06)");
  st.setProperty("--cta", pr.cta);
  st.setProperty("--cta-bg", pr.cta);
  st.setProperty("--cta-hover", pr.ctaHover || pr.cta);
  st.setProperty("--cta-ink", pr.ctaInk);
  st.setProperty("--dot", pr.dot);
  st.setProperty("--glow-2", "transparent");
  st.setProperty("--hero-fade", "radial-gradient(660px 420px at 8% 12%, " + pr.glow1 + ", transparent 72%), radial-gradient(520px 360px at 90% 18%, " + pr.glow2 + ", transparent 70%), " + pr.bg);
  st.setProperty("--nav-bg", pr.dark ? "rgba(18, 20, 27, 0.90)" : pr.scrimStart);
  st.setProperty("--glass-bg", pr.dark ? "rgba(18, 20, 27, 0.92)" : "rgba(255, 255, 255, 0.94)");
  st.setProperty("--arch-scrim-start", pr.scrimStart || (pr.dark ? "rgba(18,20,27,0.96)" : "rgba(255,255,255,0.96)"));
  st.setProperty("--arch-scrim-mid", pr.scrimMid || (pr.dark ? "rgba(18,20,27,0.88)" : "rgba(255,255,255,0.88)"));
  st.setProperty("--cta-sec-bg", pr.dark ? "rgba(255,255,255,0.10)" : pr.card);
  st.setProperty("--cta-sec-ink", pr.ink);
  st.setProperty("--footer-bg", pr.dark ? "#0A0C10" : pr.ink);
  st.setProperty("--ok", pr.dark ? "#34D399" : "#0F9D68");
  st.setProperty("--ok-soft", pr.dark ? "rgba(52,211,153,0.16)" : "rgba(15,157,104,0.12)");
  return pr;
};
