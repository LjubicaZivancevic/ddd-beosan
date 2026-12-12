// All visible copy lives here so other languages (en, ru) can be added as sibling files later.
export const company = {
  name: "Beo San D.D.D",
  city: "Beograd",
  url: "https://beosanddd.rs/",
  streetAddress: "Jovana Jovanovića Zmaja 44",
  phones: ["064/947-6677", "064/5151-532"] as const,
  email: "ddd.beosan@gmail.com",
  hours: "Dostupni smo 24/7 — svakog dana u nedelji",
  social: {
    instagram: "https://www.instagram.com/beosanddd",
    facebook: "https://www.facebook.com/share/1FPv2Ggo2G/",
  },
  whatsapp: {
    number: "381649476677",
    message: "Dobar dan! Zanima me vaša DDD usluga. Molim vas za više informacija.",
  },
};

export const tel = (p: string) => "tel:+381" + p.replace(/\D/g, "").replace(/^0/, "");
export const wa = () => `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(company.whatsapp.message)}`;

export const sr = {
  seo: {
    title: "Deratizacija Beograd | Beo San D.D.D",
    description: "Deratizacija, dezinsekcija i dezinfekcija u Beogradu i celoj Srbiji. Dostupni 24/7. Pozovite Beo San D.D.D: 064/947-6677.",
  },
  nav: [
    { id: "pocetna", label: "Početna" },
    { id: "o-nama", label: "O nama" },
    { id: "usluge", label: "Usluge" },
    { id: "kome-pruzamo-usluge", label: "Kome pružamo usluge" },
    { id: "kontakt", label: "Kontakt" },
  ],
  hero: {
    eyebrow: "DDD usluge · Beograd i cela Srbija",
    title: "Deratizacija, dezinsekcija i dezinfekcija u Beogradu",
    text: "Pouzdano rešavamo probleme sa glodarima, insektima i mikroorganizmima u domovima, poslovnim prostorima i industrijskim objektima — temeljno, diskretno i uz pažljivo odabrane tretmane.",
    call: "Pozovite nas",
    offer: "Zatražite ponudu",
    trust: "Dolazimo na teren sa opremljenim vozilom i zaštitnom opremom, uz jasan dogovor pre svakog tretmana.",
  },
  about: {
    eyebrow: "O nama",
    title: "Higijena i bezbednost prostora su naš posao",
    text: [
      "Beo San D.D.D. pruža profesionalne usluge dezinfekcije, dezinsekcije i deratizacije na teritoriji cele Srbije.",
      "Naš tim je dostupan 24 sata dnevno, 7 dana u nedelji, jer znamo da problemi sa štetočinama i uzročnicima bolesti ne mogu uvek da čekaju. Svakom pozivu pristupamo odgovorno i stručno, uz brzo reagovanje i rešenja prilagođena potrebama svakog klijenta.",
      "Potrebna vam je pomoć? Pozovite nas u bilo koje doba dana ili noći: 064 947 6677.",
    ],
    points: ["Profesionalan i odgovoran pristup", "Pažnja prema higijeni i bezbednosti", "Individualan plan za svakog klijenta", "Kvalitet i efikasnost u svakom koraku"],
  },
  services: {
    eyebrow: "Naše usluge",
    title: "Kompletne DDD usluge na jednom mestu",
    more: "Zatražite ponudu",
    items: [
      { key: "deratizacija", title: "Deratizacija", text: "Profesionalna kontrola i prevencija pojave miševa i pacova u stambenim i poslovnim objektima, uz postavljanje zaštićenih mamaka i redovan nadzor." },
      { key: "dezinsekcija", title: "Dezinsekcija", text: "Eliminacija bubašvaba, mrava, komaraca, muva, stenica i svih ostalih insekata — tretmanima prilagođenim vrsti insekta i prostoru." },
      { key: "dezinfekcija", title: "Dezinfekcija", text: "Potpuna dezinfekcija prostora stambene, poslovne i industrijske namene radi uklanjanja bakterija, virusa i gljivica." },
      { key: "fumigacija", title: "Fumigacija", text: "Fumigacija objekata, magacina i robe radi potpunog uništenja štetočina u skladišnim i proizvodnim prostorima." },
    ],
  },
  preparati: {
    eyebrow: "Preparati i dozvole",
    title: "Provereni preparati, sva potrebna rešenja",
    text: "Preparati koje primenjujemo proizvedeni su od strane najpoznatijih domaćih i svetskih proizvođača. Bezbedni su i ekološki, prilagođeni svakoj situaciji — vaše zdravlje i higijena su naš prioritet.",
    brandsTitle: "Proizvođači čije preparate koristimo",
    brands: ["Bayer", "BASF", "Pest Experts", "Syngenta", "Duochem"],
    points: [
      "Svi preparati poseduju rešenja Ministarstva poljoprivrede i zaštite životne sredine",
      "Važeći MSDS (bezbednosni listovi) za svaki preparat",
      "Rešenje Ministarstva zdravlja za obavljanje delatnosti",
      "Rešenje Ministarstva poljoprivrede — Uprave za veterinu",
    ],
  },
  gallery: {
    eyebrow: "Galerija",
    title: "Naš rad na terenu",
    text: "Pogledajte kako izgleda naš rad — od intervencija u stambenim i poslovnim objektima do pripreme preparata u laboratoriji.",
    prev: "Prethodna fotografija",
    next: "Sledeća fotografija",
    open: "Otvori fotografiju",
    close: "Zatvori",
    slides: [
      { src: "/images/beosan.webp", width: 828, height: 817, alt: "Ekipa Beo San D.D.D u zaštitnim odelima ispred stambene zgrade", caption: "Intervencija u stambenom naselju" },
      { src: "/images/beosan1.webp", width: 828, height: 1013, alt: "Saradnik u zaštitnom odelu ispred reprezentativnog objekta", caption: "Dezinfekcija reprezentativnih objekata" },
      { src: "/images/ddd.webp", width: 828, height: 989, alt: "Dezinfekcija televizijskog studija", caption: "Dezinfekcija TV studija" },
      { src: "/images/preparati.webp", width: 828, height: 1011, alt: "Priprema preparata u laboratoriji", caption: "Pažljiv odabir preparata" },
      { src: "/images/preparati2.webp", width: 828, height: 1019, alt: "Rad sa preparatima u laboratoriji", caption: "Kontrolisana priprema sredstava" },
      { src: "/images/preparati3.webp", width: 828, height: 1007, alt: "Laboratorijska priprema tretmana", caption: "Laboratorijska priprema tretmana" },
    ],
  },
  why: {
    eyebrow: "Zašto mi",
    title: "Na šta možete da računate",
    items: [
      { title: "Profesionalan pristup", text: "Jasna komunikacija, dogovor o terminu i uredan rad na terenu." },
      { title: "Stručno osoblje", text: "Ekipa koja poznaje sredstva, opremu i procedure rada." },
      { title: "Savremene metode rada", text: "Koristimo savremenu opremu i proverene tehnike primene." },
      { title: "Pažljiv odabir tretmana", text: "Tretman biramo prema vrsti problema i nameni prostora." },
      { title: "Individualan pristup", text: "Plan rada prilagođen vašem objektu i rasporedu." },
      { title: "Pouzdana i pravovremena usluga", text: "Dolazimo kada je dogovoreno i završavamo ono što započnemo." },
    ],
  },
  industries: {
    eyebrow: "Kome pružamo usluge",
    title: "Za domove, firme i ustanove",
    text: "Radimo u objektima različite namene — od stanova do proizvodnih pogona.",
    items: ["Stambeni objekti i kuće", "Restorani i hoteli", "Prehrambena industrija", "Magacini i proizvodni pogoni", "Poslovni prostori", "Zdravstvene i obrazovne ustanove"],
  },
  faq: {
    eyebrow: "Česta pitanja",
    title: "Odgovori na pitanja o DDD uslugama",
    items: [
      { question: "Gde pružate usluge deratizacije, dezinsekcije i dezinfekcije?", answer: "Beo San D.D.D pruža DDD usluge u Beogradu i na teritoriji cele Srbije, u stambenim, poslovnim i industrijskim objektima." },
      { question: "Da li ste dostupni za pozive noću i vikendom?", answer: "Da. Naš tim je dostupan 24 sata dnevno, 7 dana u nedelji. Pozovite 064/947-6677 ili 064/5151-532 da dogovorimo intervenciju." },
      { question: "Koje štetočine suzbijate?", answer: "Deratizacijom suzbijamo miševe i pacove, a dezinsekcijom bubašvabe, mrave, komarce, muve, stenice i druge insekte. Tretman prilagođavamo vrsti problema i prostoru." },
      { question: "Kako birate preparate za tretman?", answer: "Preparati i način primene biraju se prema nameni objekta i konkretnom problemu. Koristimo sredstva proizvođača Bayer, BASF, Pest Experts, Syngenta i Duochem, sa odgovarajućim rešenjima i MSDS bezbednosnim listovima." },
      { question: "Kako mogu da dobijem ponudu?", answer: "Pozovite nas, pišite na WhatsApp ili pošaljite upit putem kontakt forme. Opišite problem i prostor kako bismo predložili odgovarajući tretman i ponudu." },
    ],
  },
  cta: {
    title: "Potrebno vam je pouzdano DDD rešenje?",
    text: "Opišite nam problem i prostor — predložićemo odgovarajući tretman i poslati ponudu.",
  },
  contact: {
    eyebrow: "Kontakt",
    title: "Javite nam se",
    text: "Pozovite nas direktno ili pošaljite upit putem forme.",
    labels: { phone: "Telefon", email: "Email", hours: "Radno vreme" },
    form: {
      name: "Ime i prezime", phone: "Broj telefona", email: "Email adresa", service: "Vrsta usluge", message: "Poruka",
      servicePlaceholder: "Izaberite uslugu", serviceOther: "Kombinovano / nisam siguran",
      submit: "Pošalji upit",
      errors: { name: "Unesite ime i prezime.", phone: "Unesite ispravan broj telefona.", email: "Unesite ispravnu email adresu.", service: "Izaberite vrstu usluge.", message: "Napišite kratku poruku (najmanje 10 karaktera)." },
      successTitle: "Upit je poslat",
      successText: "Hvala! Vaša poruka je stigla — javljamo vam se u najkraćem roku.",
      errorText: "Slanje nije uspelo. Pokušajte ponovo ili nas pozovite direktno.",
      errorHelp: "Ili nam odmah pišite na",
      errorHelpPhone: "ili pozovite",
      errorWaLabel: "WhatsApp",
      sending: "Šalje se…",
      again: "Novi upit",
    },
  },
  whatsapp: { aria: "Pišite nam na WhatsApp" },
  footer: {
    text: "Deratizacija, dezinsekcija i dezinfekcija stambenih, poslovnih i industrijskih prostora u Beogradu.",
    nav: "Navigacija", services: "Usluge", contact: "Kontakt", social: "Pratite nas",
    rights: "Sva prava zadržana.",
  },
};
