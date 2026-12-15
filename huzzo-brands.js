/* Huzzo Bespoke Vector Brand Systems, Ronde 1 versie 3 (15 dec 2026) */
window.HUZZO_DIRS = {
  d1: {
    id: "d1",
    num: "01",
    name: "Zuiver + Los Huis-h",
    subtitle: "Revolut x KLM rolverdeling",
    tagline: "Strak zuiver woordmerk huzzo. op de site, jouw Huis-h als krachtig app-icoon en favicon.",
    strategy: "Houdt het woordmerk op de website superrustig en professioneel, terwijl jouw favoriete Huis-h volledig straalt op het telefoonscherm, het browsertabblad en in de Slack-avatar.",
    unity: "Beide komen uit precies hetzelfde 10 px vectorraster met gelijke hoekradius (2.5 px) en één warme ronde punt.",
    boipNote: "100% BOIP-zuiver: woordmerk huzzo. blijft puur typografisch (nr. 1561131 intact) en wringt nergens met een tweede h.",
    fontLabel: "Custom vector + Plus Jakarta Sans & Inter",
    competitorNote: "Helder daglichtwit en hemelsblauw staan ver af van De Hypotheker-rood (#C61118), bordeaux (#ad1f23) en Funda-oranje.",
    appBg: "#0EA5E9",
    appInk: "#FFFFFF",
    palette: [
      { role: "Grondtoon", name: "Spierwit", hex: "#FFFFFF", dark: false },
      { role: "Zacht vlak", name: "Luchtblauw", hex: "#F2F8FE", dark: false },
      { role: "Tekst & koppen", name: "KLM Marine", hex: "#0B1B3D", dark: true },
      { role: "Merk & baken", name: "Hemel & Zon", hex: "#0EA5E9", hex2: "#FF5C1A", dark: true }
    ],
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 226 64" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M8 12.5C8 11.1 9.1 10 10.5 10H15.5C16.9 10 18 11.1 18 12.5V27.2C20.9 23.2 25.1 21.5 29.9 21.5C37.5 21.5 42 26.8 42 35.2V51.5C42 52.9 40.9 54 39.5 54H34.5C33.1 54 32 52.9 32 51.5V36.4C32 32.3 29.6 29.8 25.8 29.8C21.3 29.8 18 33.1 18 38V51.5C18 52.9 16.9 54 15.5 54H10.5C9.1 54 8 52.9 8 51.5V12.5Z"/>
          <path d="M50 24.5C50 23.1 51.1 22 52.5 22H57.5C58.9 22 60 23.1 60 24.5V38.5C60 42.6 62.9 45.2 67 45.2C71.1 45.2 74 42.6 74 38.5V24.5C74 23.1 75.1 22 76.5 22H81.5C82.9 22 84 23.1 84 24.5V51.5C84 52.9 82.9 54 81.5 54H76.5C75.1 54 74 52.9 74 51.5V49.6C71.6 52.6 68.1 54.5 63.5 54.5C55.6 54.5 50 48.8 50 39.8V24.5Z"/>
          <path d="M92 22H120C121.1 22 122 22.9 122 24V28.4C122 29.4 121.5 30.3 120.8 31L103.2 45.5H120C121.1 45.5 122 46.4 122 47.5V52C122 53.1 121.1 54 120 54H92C90.9 54 90 53.1 90 52V47.6C90 46.6 90.5 45.7 91.2 45L108.8 30.5H92C90.9 30.5 90 29.6 90 28.5V24C90 22.9 90.9 22 92 22Z"/>
          <path d="M130 22H158C159.1 22 160 22.9 160 24V28.4C160 29.4 159.5 30.3 158.8 31L141.2 45.5H158C159.1 45.5 160 46.4 160 47.5V52C160 53.1 159.1 54 158 54H130C128.9 54 128 53.1 128 52V47.6C128 46.6 128.5 45.7 129.2 45L146.8 30.5H130C128.9 30.5 128 29.6 128 28.5V24C128 22.9 128.9 22 130 22Z"/>
          <path fill-rule="evenodd" d="M184 21.5A17.5 16.5 0 1 0 184 54.5A17.5 16.5 0 1 0 184 21.5ZM184 30.2A8.2 7.8 0 1 1 184 45.8A8.2 7.8 0 1 1 184 30.2Z"/>
        </g>
        <circle cx="212" cy="49" r="5" fill="var(--dot, #FF5C1A)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-label="Huzzo icoon" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/>
        <circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #FF5C1A)"/>
      </svg>`;
    }
  },

  d2: {
    id: "d2",
    num: "02",
    name: "Geïntegreerde Huis-h",
    subtitle: "Één doorlopend woordmerk",
    tagline: "De zachte dak-h vormt zelf de eerste letter van huzzo. met dezelfde stambreedte en ronde eindpunt.",
    strategy: "Verbindt jouw favoriete Huis-h rechtstreeks in de naam zodat er geen los icoon voor hoeft te staan. Rustig ijswit en diep marine brengen directe autoriteit bij een hypotheekbesluit.",
    unity: "Stambreedte 10 px, gelijke hoekradius en een vloeiende dakboog in de h die naadloos doorloopt in u-z-z-o plus een zuivere ronde punt rechtsonder.",
    boipNote: "Woordmerk en Huis-h versmolten tot een teken zonder dubbele h; korte BOIP-toets voor het beeldmerk aanbevolen.",
    fontLabel: "Custom vector + Sora & Inter",
    competitorNote: "Breekt radicaal met speels of bordeauxrood en zet Huzzo op institutioneel bankniveau naast Revolut en Mollie.",
    appBg: "#0B1B3D",
    appInk: "#FFFFFF",
    palette: [
      { role: "Grondtoon", name: "IJswit", hex: "#F7FAFF", dark: false },
      { role: "Zacht vlak", name: "Koel Linnen", hex: "#EEF4FC", dark: false },
      { role: "Tekst & actie", name: "Diep Marine", hex: "#09132B", dark: true },
      { role: "Accent & punt", name: "Kobalt & Hemel", hex: "#1D4ED8", hex2: "#0EA5E9", dark: true }
    ],
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 232 64" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <g fill="currentColor">
          <path d="M8 12.5C8 11.1 9.1 10 10.5 10H15.5C16.9 10 18 11.1 18 12.5V27.5L28.5 20.5C29.8 19.6 31.5 19.6 32.8 20.5L41.8 26.5C43.2 27.4 44 29 44 30.7V51.5C44 52.9 42.9 54 41.5 54H36.5C35.1 54 34 52.9 34 51.5V33.6C34 32.6 33.5 31.7 32.6 31.2L30.6 30L18 38.2V51.5C18 52.9 16.9 54 15.5 54H10.5C9.1 54 8 52.9 8 51.5V12.5Z"/>
          <path d="M52 24.5C52 23.1 53.1 22 54.5 22H59.5C60.9 22 62 23.1 62 24.5V38.5C62 42.6 64.9 45.2 69 45.2C73.1 45.2 76 42.6 76 38.5V24.5C76 23.1 77.1 22 78.5 22H83.5C84.9 22 86 23.1 86 24.5V51.5C86 52.9 84.9 54 83.5 54H78.5C77.1 54 76 52.9 76 51.5V49.6C73.6 52.6 70.1 54.5 65.5 54.5C57.6 54.5 52 48.8 52 39.8V24.5Z"/>
          <path d="M96 22H124C125.1 22 126 22.9 126 24V28.4C126 29.4 125.5 30.3 124.8 31L107.2 45.5H124C125.1 45.5 126 46.4 126 47.5V52C126 53.1 125.1 54 124 54H96C94.9 54 94 53.1 94 52V47.6C94 46.6 94.5 45.7 95.2 45L112.8 30.5H96C94.9 30.5 94 29.6 94 28.5V24C94 22.9 94.9 22 96 22Z"/>
          <path d="M134 22H162C163.1 22 164 22.9 164 24V28.4C164 29.4 163.5 30.3 162.8 31L145.2 45.5H162C163.1 45.5 164 46.4 164 47.5V52C164 53.1 163.1 54 162 54H134C132.9 54 132 53.1 132 52V47.6C132 46.6 132.5 45.7 133.2 45L150.8 30.5H134C132.9 30.5 132 29.6 132 28.5V24C132 22.9 132.9 22 134 22Z"/>
          <path fill-rule="evenodd" d="M189 21.5A17.5 16.5 0 1 0 189 54.5A17.5 16.5 0 1 0 189 21.5ZM189 30.2A8.2 7.8 0 1 1 189 45.8A8.2 7.8 0 1 1 189 30.2Z"/>
        </g>
        <circle cx="217" cy="49" r="5" fill="var(--dot, #0EA5E9)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-label="Huzzo icoon" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/>
        <circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #0EA5E9)"/>
      </svg>`;
    }
  },

  d3: {
    id: "d3",
    num: "03",
    name: "Huis-h Zegel + huzzo.",
    subtitle: "Notion x Linear badge-koppeling",
    tagline: "Huis-h in een eigen app-zegel naast zuiver huzzo., zodat het nooit als dubbele h leest.",
    strategy: "Lost de botsing op wanneer een H-icoon direct voor 'huzzo.' staat: door het Huis-h icoon in een rustig afgerond app-zegel te zetten, leest het oog eerst [app-zegel] en daarna zuiver [huzzo.].",
    unity: "Zelfde 10 px woordmerk-architectuur en zuivere ronde punt rechtsonder; het app-zegel kadert de Huis-h helder in licht en schemer.",
    boipNote: "100% BOIP-zuiver: de tegel scheidt het beeldmerk duidelijk van het geregistreerde woordmerk huzzo.",
    fontLabel: "Custom Lockup + Outfit & Inter",
    competitorNote: "Unieke badge-koppeling zoals Linear en Notion, ver weg van elk traditioneel Nederlands hypotheekmerk.",
    appBg: "#0891B2",
    appInk: "#FFFFFF",
    palette: [
      { role: "Grondtoon", name: "Zuiver Wit", hex: "#FFFFFF", dark: false },
      { role: "Zacht vlak", name: "Kustnevel", hex: "#F1F9F8", dark: false },
      { role: "Tekst & ink", name: "Noordzeeblauw", hex: "#0D2235", dark: true },
      { role: "Accent & baken", name: "Petrol & Oranje", hex: "#0891B2", hex2: "#FF5C1A", dark: true }
    ],
    wordmarkSvg(height = 32) {
      return `<svg height="${height}" viewBox="0 0 288 64" fill="none" aria-label="huzzo" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="52" height="52" rx="14" fill="currentColor"/>
        <g transform="translate(5.5, 10.2) scale(0.68)">
          <path fill="var(--bg, #FFFFFF)" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/>
          <circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #FF5C1A)"/>
        </g>
        <g fill="currentColor">
          <path d="M72 12.5C72 11.1 73.1 10 74.5 10H79.5C80.9 10 82 11.1 82 12.5V27.2C84.9 23.2 89.1 21.5 93.9 21.5C101.5 21.5 106 26.8 106 35.2V51.5C106 52.9 104.9 54 103.5 54H98.5C97.1 54 96 52.9 96 51.5V36.4C96 32.3 93.6 29.8 89.8 29.8C85.3 29.8 82 33.1 82 38V51.5C82 52.9 80.9 54 79.5 54H74.5C73.1 54 72 52.9 72 51.5V12.5Z"/>
          <path d="M114 24.5C114 23.1 115.1 22 116.5 22H121.5C122.9 22 124 23.1 124 24.5V38.5C124 42.6 126.9 45.2 131 45.2C135.1 45.2 138 42.6 138 38.5V24.5C138 23.1 139.1 22 140.5 22H145.5C146.9 22 148 23.1 148 24.5V51.5C148 52.9 146.9 54 145.5 54H140.5C139.1 54 138 52.9 138 51.5V49.6C135.6 52.6 132.1 54.5 127.5 54.5C119.6 54.5 114 48.8 114 39.8V24.5Z"/>
          <path d="M156 22H184C185.1 22 186 22.9 186 24V28.4C186 29.4 185.5 30.3 184.8 31L167.2 45.5H184C185.1 45.5 186 46.4 186 47.5V52C186 53.1 185.1 54 184 54H156C154.9 54 154 53.1 154 52V47.6C154 46.6 154.5 45.7 155.2 45L172.8 30.5H156C154.9 30.5 154 29.6 154 28.5V24C154 22.9 154.9 22 156 22Z"/>
          <path d="M194 22H222C223.1 22 224 22.9 224 24V28.4C224 29.4 223.5 30.3 222.8 31L205.2 45.5H222C223.1 45.5 224 46.4 224 47.5V52C224 53.1 223.1 54 222 54H194C192.9 54 192 53.1 192 52V47.6C192 46.6 192.5 45.7 193.2 45L210.8 30.5H194C192.9 30.5 192 29.6 192 28.5V24C192 22.9 192.9 22 194 22Z"/>
          <path fill-rule="evenodd" d="M248 21.5A17.5 16.5 0 1 0 248 54.5A17.5 16.5 0 1 0 248 21.5ZM248 30.2A8.2 7.8 0 1 1 248 45.8A8.2 7.8 0 1 1 248 30.2Z"/>
        </g>
        <circle cx="276" cy="49" r="5" fill="var(--dot, #FF5C1A)"/>
      </svg>`;
    },
    iconSvg(size = 44) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-label="Huzzo icoon" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/>
        <circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #FF5C1A)"/>
      </svg>`;
    }
  }
};


window.HUZZO_PRESETS = [
  /* Groep A: Fris Daglicht & Hemels (v01-v05) */
  {
    id: "v01", code: "V01", group: "daglicht", groupLabel: "Fris Daglicht",
    name: "Wit & Hemel (KLM-gloed)", note: "Subtiele hemelsblauwe hoekgloed op spierwit",
    glow1: "rgba(14,165,233,0.14)", glow2: "rgba(255,92,26,0.06)", bg: "#FFFFFF", soft: "#F7FAFD", card: "#FFFFFF",
    ink: "#0B1B3D", muted: "#4A6080", border: "#DCE8F5",
    accent: "#0EA5E9", cta: "#FF5C1A", ctaInk: "#FFFFFF", dot: "#FF5C1A", dark: false
  },
  {
    id: "v02", code: "V02", group: "daglicht", groupLabel: "Fris Daglicht",
    name: "Hemels & Koraal", note: "Zachte azuur-adem op spierwit met koraalstip",
    glow1: "rgba(0,153,247,0.13)", glow2: "rgba(255,107,74,0.07)", bg: "#FFFFFF", soft: "#F7FAFE", card: "#FFFFFF",
    ink: "#0B1B3D", muted: "#475F80", border: "#DCE8F6",
    accent: "#0099F7", cta: "#FF6B4A", ctaInk: "#FFFFFF", dot: "#FF6B4A", dark: false
  },
  {
    id: "v03", code: "V03", group: "daglicht", groupLabel: "Fris Daglicht",
    name: "Helder IJsblauw", note: "Koele subtiele ijsgloed op helder wit",
    glow1: "rgba(2,132,199,0.14)", glow2: "rgba(56,189,248,0.08)", bg: "#FFFFFF", soft: "#F5F9FE", card: "#FFFFFF",
    ink: "#0A224E", muted: "#445D82", border: "#D6E6F7",
    accent: "#0284C7", cta: "#0A224E", ctaInk: "#FFFFFF", dot: "#0284C7", dark: false
  },
  {
    id: "v04", code: "V04", group: "daglicht", groupLabel: "Fris Daglicht",
    name: "Ochtendmist & Kobalt", note: "Zwitserse fintech precisie met kobaltblauw",
    glow1: "rgba(29,78,216,0.10)", glow2: "rgba(14,165,233,0.07)", bg: "#FFFFFF", soft: "#F6F9FD", card: "#FFFFFF",
    ink: "#09132B", muted: "#435574", border: "#DCE4F2",
    accent: "#1D4ED8", cta: "#09132B", ctaInk: "#FFFFFF", dot: "#0EA5E9", dark: false
  },
  {
    id: "v05", code: "V05", group: "daglicht", groupLabel: "Fris Daglicht",
    name: "Zomerlucht & Zonlicht", note: "Wit met subtiel helderblauw en gouden knop",
    glow1: "rgba(14,165,233,0.11)", glow2: "rgba(245,158,11,0.08)", bg: "#FFFFFF", soft: "#F8FAFC", card: "#FFFFFF",
    ink: "#0F294A", muted: "#4B6280", border: "#DDE7F3",
    accent: "#0284C7", cta: "#D97706", ctaInk: "#FFFFFF", dot: "#F59E0B", dark: false
  },

  /* Groep B: Warm Licht & Menselijk (v06-v10) */
  {
    id: "v06", code: "V06", group: "warm", groupLabel: "Warm Licht",
    name: "Zonnig Wit & Oranje Gloed", note: "Spierwit met heel lichte warme zon-aura",
    glow1: "rgba(255,92,26,0.09)", glow2: "rgba(14,165,233,0.07)", bg: "#FFFFFF", soft: "#FAF8F7", card: "#FFFFFF",
    ink: "#0B1B3D", muted: "#585250", border: "#EBE3DF",
    accent: "#EA580C", cta: "#FF5C1A", ctaInk: "#FFFFFF", dot: "#FF5C1A", dark: false
  },
  {
    id: "v07", code: "V07", group: "warm", groupLabel: "Warm Licht",
    name: "Abrikoos & Marine", note: "Helder wit met zacht warme toets en teal-accent",
    glow1: "rgba(249,115,22,0.09)", glow2: "rgba(13,148,136,0.07)", bg: "#FFFFFF", soft: "#FAF9F8", card: "#FFFFFF",
    ink: "#102242", muted: "#555A6B", border: "#EAE4DF",
    accent: "#0D9488", cta: "#F97316", ctaInk: "#FFFFFF", dot: "#F97316", dark: false
  },
  {
    id: "v08", code: "V08", group: "warm", groupLabel: "Warm Licht",
    name: "Zacht Linnen & Salie", note: "Subtiel saliegroen baken op zuiver wit",
    glow1: "rgba(5,150,105,0.09)", glow2: "rgba(234,88,12,0.05)", bg: "#FFFFFF", soft: "#F7FAF8", card: "#FFFFFF",
    ink: "#0F2C27", muted: "#49635D", border: "#DCEBE4",
    accent: "#059669", cta: "#0F2C27", ctaInk: "#FFFFFF", dot: "#EA580C", dark: false
  },
  {
    id: "v09", code: "V09", group: "warm", groupLabel: "Warm Licht",
    name: "Krijtwit & Huidig Rood", note: "Huidig Huzzo-rood als subtiele nulmeting",
    glow1: "rgba(173,31,35,0.08)", glow2: "rgba(173,31,35,0.03)", bg: "#FFFFFF", soft: "#FAF8F8", card: "#FFFFFF",
    ink: "#1B1918", muted: "#5C5352", border: "#EAE2E2",
    accent: "#AD1F23", cta: "#AD1F23", ctaInk: "#FFFFFF", dot: "#AD1F23", dark: false
  },
  {
    id: "v10", code: "V10", group: "warm", groupLabel: "Warm Licht",
    name: "Gouden Ochtendlicht", note: "Heel licht goud accent met diep marine contrast",
    glow1: "rgba(217,119,6,0.09)", glow2: "rgba(14,165,233,0.05)", bg: "#FFFFFF", soft: "#FAF9F6", card: "#FFFFFF",
    ink: "#14213D", muted: "#5B5850", border: "#ECE6D9",
    accent: "#B45309", cta: "#14213D", ctaInk: "#FFFFFF", dot: "#D97706", dark: false
  },

  /* Groep C: Modern Fintech & Eigenzinnig (v11-v15) */
  {
    id: "v11", code: "V11", group: "fintech", groupLabel: "Modern Fintech",
    name: "Wit & Mintblauw", note: "Helder wit met zachte aquamarijn hoekgloed",
    glow1: "rgba(8,145,178,0.12)", glow2: "rgba(255,92,26,0.06)", bg: "#FFFFFF", soft: "#F6FAFA", card: "#FFFFFF",
    ink: "#0D2235", muted: "#4A6274", border: "#DCECEE",
    accent: "#0891B2", cta: "#FF5C1A", ctaInk: "#FFFFFF", dot: "#FF5C1A", dark: false
  },
  {
    id: "v12", code: "V12", group: "fintech", groupLabel: "Modern Fintech",
    name: "Noordzee Petrol & Wit", note: "Rustig Nederlands petrol met warme stip op wit",
    glow1: "rgba(14,116,144,0.11)", glow2: "rgba(240,90,40,0.06)", bg: "#FFFFFF", soft: "#F6FAFA", card: "#FFFFFF",
    ink: "#0C3344", muted: "#496775", border: "#DAE9EC",
    accent: "#0E7490", cta: "#F05A28", ctaInk: "#FFFFFF", dot: "#F05A28", dark: false
  },
  {
    id: "v13", code: "V13", group: "fintech", groupLabel: "Modern Fintech",
    name: "Indigo Mist & Wit", note: "Fijn indigo-accent op wit met cyaan bakenstip",
    glow1: "rgba(79,70,229,0.09)", glow2: "rgba(6,182,212,0.07)", bg: "#FFFFFF", soft: "#F7F8FC", card: "#FFFFFF",
    ink: "#161B4D", muted: "#50557E", border: "#E1E4F4",
    accent: "#4F46E5", cta: "#4F46E5", ctaInk: "#FFFFFF", dot: "#06B6D4", dark: false
  },
  {
    id: "v14", code: "V14", group: "fintech", groupLabel: "Modern Fintech",
    name: "Lavendel Daglicht", note: "Minimale lila hoekgloed op wit, diep indigo",
    glow1: "rgba(109,40,217,0.08)", glow2: "rgba(249,115,22,0.06)", bg: "#FFFFFF", soft: "#F8F7FC", card: "#FFFFFF",
    ink: "#1E1B4B", muted: "#55527A", border: "#E5E0F5",
    accent: "#6D28D9", cta: "#1E1B4B", ctaInk: "#FFFFFF", dot: "#F97316", dark: false
  },
  {
    id: "v15", code: "V15", group: "fintech", groupLabel: "Modern Fintech",
    name: "Smaragd & IJs", note: "Spierwit met subtiel groen voor duurzaam wonen",
    glow1: "rgba(16,185,129,0.10)", glow2: "rgba(14,165,233,0.06)", bg: "#FFFFFF", soft: "#F6FBF8", card: "#FFFFFF",
    ink: "#0B2E26", muted: "#45635C", border: "#D7EDE2",
    accent: "#059669", cta: "#0B2E26", ctaInk: "#FFFFFF", dot: "#10B981", dark: false
  },

  /* Groep D: Zacht Avondlicht & Schemer (v16-v20, nul pikzwart) */
  {
    id: "v16", code: "V16", group: "schemer", groupLabel: "Zacht Schemer",
    name: "Schemerblauw (KLM Avond)", note: "Kalme avondhemel zonder zwart gevoel",
    glow1: "rgba(86,204,242,0.14)", glow2: "rgba(255,107,43,0.08)", bg: "#192742", soft: "#203152", card: "#223457",
    ink: "#F8FAFC", muted: "#B8CAE0", border: "rgba(255,255,255,0.14)",
    accent: "#56CCF2", cta: "#FF6B2B", ctaInk: "#FFFFFF", dot: "#FF6B2B", dark: true
  },
  {
    id: "v17", code: "V17", group: "schemer", groupLabel: "Zacht Schemer",
    name: "Kobalt Nacht (Revolut Avond)", note: "Koninklijk blauw met helder lichtblauw",
    glow1: "rgba(56,189,248,0.14)", glow2: "rgba(29,78,216,0.14)", bg: "#14203B", soft: "#1B2B4E", card: "#1D2E52",
    ink: "#F8FAFC", muted: "#B5C6E0", border: "rgba(255,255,255,0.14)",
    accent: "#38BDF8", cta: "#38BDF8", ctaInk: "#09132B", dot: "#38BDF8", dark: true
  },
  {
    id: "v18", code: "V18", group: "schemer", groupLabel: "Zacht Schemer",
    name: "Noordzee Schemer (Petrol)", note: "Diep zeegroen-blauw met warm oranje baken",
    glow1: "rgba(34,211,238,0.13)", glow2: "rgba(255,107,43,0.08)", bg: "#162B3A", soft: "#1D384B", card: "#1F3B4F",
    ink: "#F8FAFC", muted: "#B6CDD9", border: "rgba(255,255,255,0.14)",
    accent: "#22D3EE", cta: "#FF6B2B", ctaInk: "#FFFFFF", dot: "#FF6B2B", dark: true
  },
  {
    id: "v19", code: "V19", group: "schemer", groupLabel: "Zacht Schemer",
    name: "Diep Indigo & Koraal", note: "Moderne schemer met zacht koraalroze accent",
    glow1: "rgba(129,140,248,0.14)", glow2: "rgba(251,113,133,0.08)", bg: "#1B1E42", soft: "#232754", card: "#262B5C",
    ink: "#F8FAFC", muted: "#C3C7E8", border: "rgba(255,255,255,0.14)",
    accent: "#818CF8", cta: "#FB7185", ctaInk: "#FFFFFF", dot: "#FB7185", dark: true
  },
  {
    id: "v20", code: "V20", group: "schemer", groupLabel: "Zacht Schemer",
    name: "Zacht Slate & Goudlicht", note: "Rustig leiblauw met warm goudaccent",
    glow1: "rgba(251,191,36,0.10)", glow2: "rgba(56,189,248,0.08)", bg: "#1B2736", soft: "#223042", card: "#26364A",
    ink: "#F8FAFC", muted: "#BCCAD8", border: "rgba(255,255,255,0.14)",
    accent: "#FBBF24", cta: "#FBBF24", ctaInk: "#142030", dot: "#FBBF24", dark: true
  }
];

window.applyHuzzoPreset = function (presetId) {
  var list = window.HUZZO_PRESETS || [];
  var pr = null;
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === presetId) { pr = list[i]; break; }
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
  st.setProperty("--accent-soft", pr.dark ? "rgba(255,255,255,0.12)" : "rgba(11,27,61,0.06)");
  st.setProperty("--cta", pr.cta);
  st.setProperty("--cta-bg", pr.cta);
  st.setProperty("--cta-hover", pr.cta);
  st.setProperty("--cta-ink", pr.ctaInk);
  st.setProperty("--dot", pr.dot);
  st.setProperty("--glow-2", "transparent");
  st.setProperty("--hero-fade", "radial-gradient(660px 420px at 8% 12%, " + pr.glow1 + ", transparent 72%), radial-gradient(520px 360px at 90% 18%, " + pr.glow2 + ", transparent 70%), " + pr.bg);
  st.setProperty("--nav-bg", pr.dark ? "rgba(20, 32, 59, 0.88)" : "rgba(255, 255, 255, 0.88)");
  st.setProperty("--cta-sec-bg", pr.dark ? "rgba(255,255,255,0.10)" : "#FFFFFF");
  st.setProperty("--cta-sec-ink", pr.ink);
  st.setProperty("--footer-bg", pr.dark ? "#101B2E" : pr.ink);
  st.setProperty("--ok", pr.dark ? "#34D399" : "#0F9D68");
  st.setProperty("--ok-soft", pr.dark ? "rgba(52,211,153,0.16)" : "rgba(15,157,104,0.12)");
  return pr;
};


window.HUZZO_ICON_ARCHIVE = [
  {
    id: "R1", name: "R1: Verfijnde Huis-h", tag: "Rogers favoriet",
    note: "Zachte huiscontour met warme ronde zonstip rechtsboven.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M14 12.5C14 11.1 15.1 10 16.5 10H21.5C22.9 10 24 11.1 24 12.5V27.5L34.5 20.5C35.8 19.6 37.5 19.6 38.8 20.5L47.8 26.5C49.2 27.4 50 29 50 30.7V51.5C50 52.9 48.9 54 47.5 54H42.5C41.1 54 40 52.9 40 51.5V33.6C40 32.6 39.5 31.7 38.6 31.2L36.6 30L24 38.2V51.5C24 52.9 22.9 54 21.5 54H16.5C15.1 54 14 52.9 14 51.5V12.5Z"/><circle cx="48.5" cy="14.5" r="5.2" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R2", name: "R2: Tweelaags Dossier & Huis", tag: "Twee tinten",
    note: "Stevige poot (dossier) en lichtblauw dakvlak met ronde punt.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="10" width="11" height="44" rx="4" fill="currentColor"/><path fill="var(--accent, #0EA5E9)" d="M24 27L35.8 19C37.2 18 39.1 18 40.5 19L50.5 26C52 27 53 28.7 53 30.6V50C53 52.2 51.2 54 49 54H46C43.8 54 42 52.2 42 50V33.6C42 32.3 41.3 31.1 40.2 30.4L37.5 28.8L24 37.8Z"/><circle cx="49" cy="13.5" r="5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R3", name: "R3: Negatieve Ruimte Tegel", tag: "App-icoon",
    note: "Huis-h uitgespaard in afgeronde tegel als zelfstandig zegel.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" fill-rule="evenodd" d="M20 8H44C51.7 8 56 12.3 56 20V44C56 51.7 51.7 56 44 56H20C12.3 56 8 51.7 8 44V20C8 12.3 12.3 8 20 8ZM18 16C18 14.9 18.9 14 20 14H24C25.1 14 26 14.9 26 16V29L35.5 22.5C36.7 21.7 38.3 21.7 39.5 22.5L47 27.6C48.2 28.4 49 29.8 49 31.3V47C49 48.1 48.1 49 47 49H43C41.9 49 41 48.1 41 47V34.2L37.2 31.7L26 39.3V47C26 48.1 25.1 49 24 49H20C18.9 49 18 48.1 18 47V16Z"/><circle cx="45" cy="19" r="4.5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R4", name: "R4: Doorlopend Lint-Dak", tag: "Monoline",
    note: "Eén vloeiende architectonische lijn, strak op klein formaat.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="currentColor" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" d="M15 14V50M15 36L35 21L50 31V50"/><circle cx="49" cy="13.5" r="5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R5", name: "R5: Dak & Controle-vink", tag: "Klopt-teken",
    note: "Schacht met lichtblauw vink-dak voor brondata die klopt.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="13" y="10" width="10" height="44" rx="4" fill="currentColor"/><path fill="none" stroke="var(--accent, #0EA5E9)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" d="M24 36L37 23L50 32V49"/><circle cx="50" cy="14" r="5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R6", name: "R6: Architecturale Knik h.", tag: "Fintech strak",
    note: "Strakke dak-afsnijding bovenop de h en ronde punt rechts.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M11 15.5L21.5 10V27.2C24.8 23.2 29.3 21.5 34.4 21.5C42.4 21.5 47 27 47 35.5V54H36.5V36.8C36.5 32.6 34.2 30.2 30.4 30.2C25.5 30.2 21.5 33.6 21.5 38.5V54H11V15.5Z"/><circle cx="53.5" cy="49" r="5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R7", name: "R7: Open Dakportaal", tag: "Zonder letter h",
    note: "Open baken-embleem zodat het nooit botst naast het woordmerk.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="currentColor" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round" d="M12 31L32 13L52 31V49C52 51.2 50.2 53 48 53H40M12 31V49C12 51.2 13.8 53 16 53H24"/><circle cx="32" cy="37" r="5.5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  },
  {
    id: "R8", name: "R8: Schoorsteen-stip", tag: "Puntje op de i",
    note: "Huis-h variant waarbij de ronde stip boven de schoorsteen zweeft.",
    svg(size = 40) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 68" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M14 18.5C14 17.1 15.1 16 16.5 16H21.5C22.9 16 24 17.1 24 18.5V33.5L34.5 26.5C35.8 25.6 37.5 25.6 38.8 26.5L47.8 32.5C49.2 33.4 50 35 50 36.7V57.5C50 58.9 48.9 60 47.5 60H42.5C41.1 60 40 58.9 40 57.5V39.6C40 38.6 39.5 37.7 38.6 37.2L36.6 36L24 44.2V57.5C24 58.9 22.9 60 21.5 60H16.5C15.1 60 14 58.9 14 57.5V18.5Z"/><circle cx="19" cy="8.5" r="5" fill="var(--dot, #FF5C1A)"/></svg>`;
    }
  }
];
