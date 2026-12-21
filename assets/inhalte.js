// ============================================================
// Inhalte der Seite „Human made"
// Einen Namen hier ersetzen, dann ändert er sich überall (Hero, Team, Kontakt).
// ============================================================
window.INHALTE = {
  // Fotos: Datei in assets/fotos/ ablegen und hier eintragen, z. B. "assets/fotos/name.jpg".
  // Leer = Initialen.
  // mit und fuer: ähnlich lang halten (rund 40 bis 60 Zeichen), damit alle Karten gleich wirken.
  // Leere Felder werden auf der Karte weggelassen. phone: bisher bei allen die Zentrale.
  team: [
    { name: "Stefan Wiesig", rolle: "Consultant", mit: "Wirtschaftsingenieurwesen (TU Berlin), Luftfahrt und Energie", fuer: "Startups, die eine Förderung suchen", phone: "+49 (0)30 311 69 06 60", email: "wiesig@innolabor.de", linkedin: "https://www.linkedin.com/in/stefan-wiesig-751a6674/", foto: "assets/fotos/stefan-wiesig.jpg" },
    { name: "Dr. Pablo Berger", rolle: "Geschäftsführer & Consultant", mit: "Volkswirtschaft, Promotion (Uni Leipzig), Maschinenbau", fuer: "Investitionen: GRW, KfW und Landesbanken", phone: "+49 (0)30 311 69 06 60", email: "berger@innolabor.de", linkedin: "https://www.linkedin.com/in/dr-pablo-berger-7b8513a4/", foto: "assets/fotos/pablo-berger.jpg" },
    { name: "Atanas Pavlov", rolle: "Consultant", mit: "Volkswirtschaft (HU Berlin), Schwedisch und Bulgarisch", fuer: "Landesförderung, z. B. ProFIT Berlin und BayTOU", phone: "+49 (0)30 311 69 06 60", email: "pavlov@innolabor.de", linkedin: "https://www.linkedin.com/in/atanas-pavlov-191150b4/", foto: "assets/fotos/atanas-pavlov.jpg" },
    { name: "Lutz L. Schuppener", rolle: "Consultant", mit: "Empirische Forschung, IT- und MedTech-Projekte", fuer: "Bund: ZIM, KMU-innovativ, Forschungszulage", phone: "+49 (0)30 311 69 06 60", email: "schuppener@innolabor.de", linkedin: "https://www.linkedin.com/in/lutz-leonard-schuppener-8165a6133/", foto: "assets/fotos/lutz-schuppener.jpg" },
    { name: "Dave Boddin", rolle: "Consultant", mit: "Softwareentwicklung, Wirtschaftspsychologie (M.Sc.)", fuer: "IKT-Projekte und technische Innovationen", phone: "+49 (0)30 311 69 06 60", email: "boddin@innolabor.de", linkedin: "https://www.linkedin.com/in/dave-boddin-892215172/", foto: "assets/fotos/dave-boddin.jpg" },
    { name: "Gina Priebe", rolle: "Officemanagement", mit: "Ausbildung als Kauffrau für Büromanagement", fuer: "Organisation im Büro und Finanzcontrolling", phone: "+49 (0)30 311 69 06 60", email: "priebe@innolabor.de", linkedin: "", foto: "assets/fotos/gina-priebe.jpg" },
    { name: "Natasza Kopka", rolle: "Länderkontakt Polen", mit: "Beratung auf Polnisch, Deutsch und Englisch", fuer: "Unternehmen aus Polen, die nach Deutschland wollen", phone: "+49 (0)30 311 69 06 60", email: "kopka@innolabor.de", linkedin: "https://www.linkedin.com/in/natasza-aleksandra-kopka-a6b538263/", foto: "" },
  ],

  // „person" ist die Nummer aus dem Team oben (1 bis 7)
  hero: { person: 1, foto: "" }, // foto: eigenes großes Bild, leer = Porträt aus dem Team
  kontakt: { person: 1 },

  // Gezeigt werden sechs zufällige, höchstens eine davon ohne Betrag.
  // breite: Anzeigebreite des Logos, damit alle optisch gleich groß wirken.
  // wert: Betrag in Euro (0 = unbekannt), der höchste wird eingekreist.
  referenzen: [
    { logo: "assets/logos/cycle.png", breite: 135, firma: "CYCLE", satz: "E-Bikes, Vermietung und Flottenmanagement für Lieferdienste",
      summe: "siebenstellig", wert: 1000000, projekt: "Nachhaltige Mobilität in der Stadt", programm: "Mehrere Förderprojekte" },
    { logo: "assets/logos/saperatec.png", breite: 104, firma: "Saperatec GmbH", satz: "Trennt verklebte Schichten, damit Rohstoffe nutzbar bleiben",
      summe: "knapp 2 Mio. €", wert: 1990000, projekt: "Recycling flexibler Mehrschicht-Verpackungen", programm: "Horizon 2020, SME Instrument" },
    { logo: "assets/logos/eew-protec.png", breite: 120, firma: "EEW-PROTEC GmbH", satz: "CNC-Bearbeitungszentren, vor allem für den Leichtbau",
      summe: "ca. 2,2 Mio. €", wert: 2200000, projekt: "Additive Fertigung großer Sandwich-Bauteile", programm: "Verbundprojekt, 2016 bis 2019" },
    { logo: "assets/logos/hugo-rost.png", breite: 168, firma: "Hugo Rost & Co. GmbH", satz: "Röntgenanlagen und Computertomographen für die Industrie",
      summe: "über 460.000 €", wert: 460000, projekt: "Prüfsystem für Rotorblätter von Windrädern", programm: "KMU-innovativ, Verbundprojekt, 2012 bis 2014" },
    { logo: "assets/logos/gmc-systems.png", breite: 168, firma: "GMC Systems mbH", satz: "Informationssysteme für den Gesundheitsmarkt",
      summe: "ca. 1,2 Mio. €", wert: 1200000, projekt: "Software, die Risiken rund um Operationen erkennt", programm: "KMU-innovativ, Verbundprojekt, 2014 bis 2017" },
    { logo: "assets/logos/3s-antriebe.png", breite: 157, firma: "3S Antriebe GmbH", satz: "Elektrische Antriebe für Wasser-, Gas- und Fernwärmenetze",
      summe: "ca. 660.000 €", wert: 660000, projekt: "Intelligente Automatisierung der Wasserversorgung", programm: "KMU-innovativ, Verbundprojekt, 2016 bis 2018" },
    { logo: "assets/logos/transaction.png", breite: 168, firma: "Transaction Software GmbH", satz: "Datenbanksysteme und intelligente Suche seit 1987",
      summe: "über 500.000 €", wert: 500000, projekt: "Mehrere Innovationsprojekte", programm: "ZIM" },
    { logo: "assets/logos/tewag.png", breite: 46, firma: "tewag GmbH", satz: "Sanierung von Altlasten und Nutzung von Erdwärme",
      summe: "über 450.000 €", wert: 450000, projekt: "Messgerät für das Erdwärme-Potenzial im Boden", programm: "ZIM, Verbundprojekt" },
    { logo: "assets/logos/ferdinand-walther.png", breite: 151, firma: "Ferdinand Walther GmbH", satz: "Elektrische Komponenten, von der Trafostation bis zum Stecker",
      summe: "118.580 €", wert: 118580, projekt: "Intelligente Ladetechnik für E-Ladestationen", programm: "InnoTop Rheinland-Pfalz, 2014 bis 2015" },
    { logo: "assets/logos/atlantichem.png", breite: 113, firma: "atlantiChem GmbH", satz: "Sicherere chemische Verfahren mit Mikroreaktoren",
      summe: "111.000 €", wert: 111000, projekt: "Umweltfreundliches Bleichmittel für kaltes Waschen", programm: "Bundesstiftung Umwelt, Verbundprojekt, 2016 bis 2017" },
    { logo: "assets/logos/admeritia.png", breite: 117, firma: "admeritia GmbH", satz: "Informationssicherheit für Energie und Industrie",
      summe: "siebenstellig", wert: 1000000, projekt: "Mehrere Forschungs- und Innovationsprojekte", programm: "Forschungs- und Wirtschaftsministerium" },
    { logo: "assets/logos/sphaira.png", breite: 60, firma: "Sphaira Medical GmbH", satz: "Mobile Schutzkapsel für Besuche bei isolierten Patienten",
      summe: "sechsstellig", wert: 100000, projekt: "Innovationsprojekt in der Medizintechnik", programm: "Zusammen mit uns umgesetzt" },
    { logo: "assets/logos/bryter.png", breite: 132, firma: "Bryter GmbH", satz: "Automatisiert Prüfungen und Entscheidungen ohne Programmieren",
      summe: "gefördert", wert: 0, projekt: "Spracherkennung und maschinelles Lernen", programm: "Öffentliche Förderung" },
    { logo: "assets/logos/alcemy.png", breite: 129, firma: "alcemy GmbH", satz: "Sagt die Druckfestigkeit von Zement und Beton voraus",
      summe: "gefördert", wert: 0, projekt: "Digitalisierung und Innovation", programm: "Zuschuss von Bund und Land" },
    { logo: "assets/logos/loanlink.png", breite: 147, firma: "LoanLink GmbH", satz: "Vermittelt Bau- und Immobilienfinanzierungen digital",
      summe: "gefördert", wert: 0, projekt: "Digitalisierung und Innovation", programm: "Zuschüsse von Bund und Land" },
    { logo: "assets/logos/datakom.png", breite: 148, firma: "DATAKOM GmbH", satz: "IT-Messtechnik und IT-Sicherheitssysteme",
      summe: "gefördert", wert: 0, projekt: "Mehrere Entwicklungsprojekte", programm: "Zuschüsse vom Bund" },
  ],

  // „So arbeiten wir": Leitsätze
  leitsaetze: [
    { satz: "Wir sagen ehrlich, ob es passt.", text: "Ist Ihr Vorhaben nicht förderfähig, erfahren Sie das von uns. Auch wenn uns dadurch ein Auftrag entgeht." },
    { satz: "Sie zahlen erst bei Erfolg.", text: "Kein Vorschuss, keine Pauschale, keine versteckten Kosten. Das Risiko tragen wir mit." },
    { satz: "Wir versprechen nur, was wir halten.", text: "Sagen wir Ihnen einen Termin zu, dann gilt er." },
    { satz: "Sie wissen, wer verantwortlich ist.", text: "Zuständigkeiten sind klar verteilt und die Abläufe eingespielt." },
    { satz: "Wir verstehen, woran Sie arbeiten.", text: "Im Team treffen Volkswirtschaft, Naturwissenschaft, Ingenieurwesen und Informatik aufeinander." },
    { satz: "Wir kennen die richtigen Leute.", text: "In 18 Jahren ist ein Netzwerk aus Forschungseinrichtungen und Unternehmen gewachsen." },
  ],
};
