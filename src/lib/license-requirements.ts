/**
 * Static requirements data for German driving license classes.
 * Based on the Fahrerlaubnis-Verordnung (FeV) and ADAC guidelines.
 *
 * This data is used on the license class detail page to show
 * requirements, age limits, documents, and special notes.
 */

export type LicenseRequirements = {
  /** Minimum age to receive the license */
  minAge: number;
  /** Minimum age to apply (if different from minAge) */
  applyAge?: number;
  /** Short description of what vehicles this covers */
  vehicles: { de: string; en: string };
  /** Required prerequisite license classes */
  prerequisites: string[];
  /** Required documents */
  documents: {
    /** Standard eye test (Sehtest) - Group 1 */
    eyeTest: boolean;
    /** Ophthalmological report (Augenärztliches Gutachten) - Group 2 */
    eyeTestGroup2: boolean;
    /** First aid course (Erste-Hilfe-Kurs) */
    firstAid: boolean;
    /** Biometric photo */
    biometricPhoto: boolean;
    /** Medical examination (Ärztliches Gutachten) */
    medicalExam: boolean;
  };
  /** Special notes and restrictions */
  notes: { de: string; en: string }[];
  /** Validity period in years (null = unlimited) */
  validityYears: number | null;
};

const STANDARD_DOCS = {
  eyeTest: true,
  eyeTestGroup2: false,
  firstAid: true,
  biometricPhoto: true,
  medicalExam: false,
};

const GROUP2_DOCS = {
  eyeTest: false,
  eyeTestGroup2: true,
  firstAid: true,
  biometricPhoto: true,
  medicalExam: true,
};

export const LICENSE_REQUIREMENTS: Record<string, LicenseRequirements> = {
  // ===== PKW =====
  B: {
    minAge: 18,
    applyAge: 17,
    vehicles: {
      de: "Kraftfahrzeuge bis 3.500 kg zGM, max. 8 Sitzplätze (außer Fahrer). Anhänger bis 750 kg oder über 750 kg, wenn zGM der Kombination ≤ 3.500 kg.",
      en: "Motor vehicles up to 3,500 kg GVW, max. 8 passenger seats. Trailers up to 750 kg or over 750 kg if combined GVW ≤ 3,500 kg.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Schließt die Klassen AM und L ein.", en: "Includes classes AM and L." },
    ],
    validityYears: 15,
  },
  BA: {
    minAge: 18,
    applyAge: 17,
    vehicles: {
      de: "Wie Klasse B, jedoch nur Fahrzeuge mit Automatikgetriebe.",
      en: "Same as class B, but only vehicles with automatic transmission.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Beschränkt auf Automatikfahrzeuge. Kein manuelles Fahren erlaubt.", en: "Restricted to automatic vehicles. No manual driving allowed." },
      { de: "Schließt die Klassen AM und L ein.", en: "Includes classes AM and L." },
    ],
    validityYears: 15,
  },
  B197: {
    minAge: 18,
    applyAge: 17,
    vehicles: {
      de: "Wie Klasse B. Ausbildung auf Schalt- und Automatikfahrzeugen. Keine Schlüsselzahl 78 im Führerschein.",
      en: "Same as class B. Training on both manual and automatic vehicles. No code 78 restriction.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Mindestens 10 Schaltstunden (à 45 Min.) und eine 15-minütige Schaltkompetenzprüfung erforderlich.", en: "At least 10 manual transmission lessons (45 min. each) and a 15-minute manual competency test required." },
      { de: "Prüfung auf Automatikfahrzeug, aber Fahren auf Schaltung erlaubt.", en: "Exam on automatic vehicle, but manual driving is permitted." },
      { de: "Schließt die Klassen AM und L ein.", en: "Includes classes AM and L." },
    ],
    validityYears: 15,
  },
  BF17: {
    minAge: 17,
    applyAge: 16,
    vehicles: {
      de: "Wie Klasse B, jedoch nur in Begleitung einer eingetragenen Begleitperson.",
      en: "Same as class B, but only when accompanied by a registered accompanying person.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Begleitpersonen müssen mind. 30 Jahre alt sein, seit mind. 5 Jahren Klasse B besitzen und max. 1 Punkt im FAER haben.", en: "Accompanying persons must be at least 30 years old, held class B for at least 5 years, and have max. 1 point in the FAER." },
      { de: "Mit 18 wird der Führerschein automatisch in einen regulären Klasse-B-Führerschein umgewandelt.", en: "At 18, the license automatically converts to a regular class B license." },
      { de: "Erziehungsberechtigter muss der Ausbildung zustimmen.", en: "Legal guardian must consent to the training." },
    ],
    validityYears: 15,
  },
  BE: {
    minAge: 18,
    applyAge: 17,
    vehicles: {
      de: "Kombination aus Klasse-B-Fahrzeug und Anhänger über 750 kg bis max. 3.500 kg zGM.",
      en: "Combination of class B vehicle and trailer over 750 kg up to max. 3,500 kg GVW.",
    },
    prerequisites: ["B"],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Keine theoretische Prüfung erforderlich.", en: "No theoretical exam required." },
    ],
    validityYears: 15,
  },
  B96: {
    minAge: 18,
    applyAge: 17,
    vehicles: {
      de: "Kombination aus Klasse-B-Fahrzeug und Anhänger mit zGM über 750 kg, sofern die zGM der Kombination zwischen 3.500 kg und 4.250 kg liegt.",
      en: "Combination of class B vehicle and trailer over 750 kg GVW, where combined GVW is between 3,500 kg and 4,250 kg.",
    },
    prerequisites: ["B"],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Keine eigenständige Prüfung – Tageskurs mit praktischer Übung.", en: "No separate exam – one-day course with practical exercises." },
    ],
    validityYears: 15,
  },

  // ===== MOTORRAD =====
  A: {
    minAge: 24,
    applyAge: 23,
    vehicles: {
      de: "Krafträder ohne Leistungsbeschränkung, auch mit Beiwagen. Dreirädrige Kfz mit mehr als 15 kW.",
      en: "Motorcycles without power restriction, including sidecars. Three-wheeled vehicles over 15 kW.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Direkteinstieg ab 24 Jahren. Bei Vorbesitz A2 (mind. 2 Jahre): Aufstieg ab 20 Jahren mit praktischer Prüfung.", en: "Direct entry from age 24. With A2 (min. 2 years): upgrade from age 20 with practical exam." },
      { de: "Schließt die Klassen A1, A2 und AM ein.", en: "Includes classes A1, A2, and AM." },
    ],
    validityYears: 15,
  },
  A2: {
    minAge: 18,
    vehicles: {
      de: "Krafträder bis 35 kW Leistung und max. 0,2 kW/kg Leistungsgewicht.",
      en: "Motorcycles up to 35 kW and max. 0.2 kW/kg power-to-weight ratio.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Bei Vorbesitz A1 (mind. 2 Jahre): nur praktische Prüfung erforderlich.", en: "With A1 (min. 2 years): only practical exam required." },
      { de: "Schließt die Klassen A1 und AM ein.", en: "Includes classes A1 and AM." },
    ],
    validityYears: 15,
  },
  A1: {
    minAge: 16,
    applyAge: 15,
    vehicles: {
      de: "Krafträder bis 125 cm³, max. 11 kW und max. 0,1 kW/kg. Dreirädrige Kfz bis 15 kW.",
      en: "Motorcycles up to 125 cc, max. 11 kW, and max. 0.1 kW/kg. Three-wheeled vehicles up to 15 kW.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Schließt die Klasse AM ein.", en: "Includes class AM." },
    ],
    validityYears: 15,
  },
  AM: {
    minAge: 15,
    vehicles: {
      de: "Zweirädrige Kleinkrafträder bis 45 km/h und max. 50 cm³ (Verbrennungsmotor) bzw. max. 4 kW (Elektromotor).",
      en: "Two-wheeled mopeds up to 45 km/h and max. 50 cc (combustion) or max. 4 kW (electric).",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "In einigen Bundesländern bereits ab 15 Jahren möglich.", en: "Available from age 15 in some federal states." },
    ],
    validityYears: 15,
  },
  MO: {
    minAge: 15,
    vehicles: {
      de: "Einspurige Fahrräder mit Hilfsmotor bis 25 km/h.",
      en: "Single-track bicycles with auxiliary motor up to 25 km/h.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false },
    notes: [
      { de: "Kein Führerschein, sondern eine Prüfbescheinigung.", en: "Not a driving license, but a test certificate." },
      { de: "Keine Erste-Hilfe-Bescheinigung erforderlich.", en: "No first aid certificate required." },
    ],
    validityYears: null,
  },

  // ===== LKW =====
  C: {
    minAge: 21,
    applyAge: 20,
    vehicles: {
      de: "Kraftfahrzeuge über 3.500 kg zGM (außer Busse). Anhänger bis 750 kg.",
      en: "Motor vehicles over 3,500 kg GVW (excluding buses). Trailers up to 750 kg.",
    },
    prerequisites: ["B"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre, Verlängerung mit ärztlichem Gutachten.", en: "Valid for 5 years, renewal requires medical examination." },
      { de: "Schließt die Klasse C1 ein.", en: "Includes class C1." },
    ],
    validityYears: 5,
  },
  C1: {
    minAge: 18,
    vehicles: {
      de: "Kraftfahrzeuge über 3.500 kg bis 7.500 kg zGM (außer Busse). Anhänger bis 750 kg.",
      en: "Motor vehicles over 3,500 kg up to 7,500 kg GVW (excluding buses). Trailers up to 750 kg.",
    },
    prerequisites: ["B"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre, Verlängerung mit ärztlichem Gutachten.", en: "Valid for 5 years, renewal requires medical examination." },
    ],
    validityYears: 5,
  },
  CE: {
    minAge: 21,
    applyAge: 20,
    vehicles: {
      de: "Kombination aus Klasse-C-Fahrzeug und Anhänger über 750 kg.",
      en: "Combination of class C vehicle and trailer over 750 kg.",
    },
    prerequisites: ["C"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre. Schließt die Klassen C1E, BE und T ein.", en: "Valid for 5 years. Includes classes C1E, BE, and T." },
    ],
    validityYears: 5,
  },
  C1E: {
    minAge: 18,
    vehicles: {
      de: "Kombination aus Klasse-C1-Fahrzeug und Anhänger über 750 kg, sofern die zGM der Kombination max. 12.000 kg beträgt.",
      en: "Combination of class C1 vehicle and trailer over 750 kg, where combined GVW does not exceed 12,000 kg.",
    },
    prerequisites: ["C1"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre. Schließt die Klasse BE ein.", en: "Valid for 5 years. Includes class BE." },
    ],
    validityYears: 5,
  },

  // ===== BUS =====
  D: {
    minAge: 24,
    applyAge: 23,
    vehicles: {
      de: "Kraftfahrzeuge zur Personenbeförderung mit mehr als 8 Sitzplätzen (außer Fahrer). Anhänger bis 750 kg.",
      en: "Motor vehicles for passenger transport with more than 8 seats (excluding driver). Trailers up to 750 kg.",
    },
    prerequisites: ["B"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre, Verlängerung mit ärztlichem Gutachten.", en: "Valid for 5 years, renewal requires medical examination." },
      { de: "Führungszeugnis (polizeiliches Führungszeugnis) erforderlich.", en: "Police clearance certificate (Führungszeugnis) required." },
      { de: "Ab 21 Jahre bei Ausbildung nach Berufskraftfahrer-Qualifikationsgesetz möglich.", en: "From age 21 with professional driver qualification training." },
      { de: "Schließt die Klasse D1 ein.", en: "Includes class D1." },
    ],
    validityYears: 5,
  },
  D1: {
    minAge: 21,
    applyAge: 20,
    vehicles: {
      de: "Kraftfahrzeuge zur Personenbeförderung mit max. 16 Sitzplätzen (außer Fahrer) und max. 8 m Länge. Anhänger bis 750 kg.",
      en: "Motor vehicles for passenger transport with max. 16 seats (excluding driver) and max. 8 m length. Trailers up to 750 kg.",
    },
    prerequisites: ["B"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre, Verlängerung mit ärztlichem Gutachten.", en: "Valid for 5 years, renewal requires medical examination." },
      { de: "Führungszeugnis (polizeiliches Führungszeugnis) erforderlich.", en: "Police clearance certificate (Führungszeugnis) required." },
    ],
    validityYears: 5,
  },
  DE: {
    minAge: 24,
    applyAge: 23,
    vehicles: {
      de: "Kombination aus Klasse-D-Fahrzeug und Anhänger über 750 kg.",
      en: "Combination of class D vehicle and trailer over 750 kg.",
    },
    prerequisites: ["D"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre. Schließt die Klassen D1E und BE ein.", en: "Valid for 5 years. Includes classes D1E and BE." },
      { de: "Führungszeugnis (polizeiliches Führungszeugnis) erforderlich.", en: "Police clearance certificate (Führungszeugnis) required." },
    ],
    validityYears: 5,
  },
  D1E: {
    minAge: 21,
    applyAge: 20,
    vehicles: {
      de: "Kombination aus Klasse-D1-Fahrzeug und Anhänger über 750 kg.",
      en: "Combination of class D1 vehicle and trailer over 750 kg.",
    },
    prerequisites: ["D1"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Befristung: 5 Jahre. Schließt die Klasse BE ein.", en: "Valid for 5 years. Includes class BE." },
      { de: "Führungszeugnis (polizeiliches Führungszeugnis) erforderlich.", en: "Police clearance certificate (Führungszeugnis) required." },
    ],
    validityYears: 5,
  },

  // ===== BOOT (Boat) =====
  "SBF-B": {
    minAge: 16,
    vehicles: {
      de: "Sportboote auf Binnenschifffahrtsstraßen mit mehr als 11,03 kW (15 PS) Motorleistung.",
      en: "Recreational boats on inland waterways with more than 11.03 kW (15 HP) engine power.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: true, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Keine Erste-Hilfe-Bescheinigung erforderlich, aber ärztliches Zeugnis über die Tauglichkeit.", en: "No first aid certificate required, but a medical fitness certificate is needed." },
      { de: "Prüfung besteht aus Theorie und Praxis.", en: "Exam consists of theory and practical parts." },
    ],
    validityYears: null,
  },
  SBFS: {
    minAge: 16,
    vehicles: {
      de: "Sportboote auf Seeschifffahrtsstraßen und Küstengewässern (bis 3 Seemeilen).",
      en: "Recreational boats on sea waterways and coastal waters (up to 3 nautical miles).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: true, medicalExam: false, eyeTest: true, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Erste-Hilfe-Kurs erforderlich. Ärztliches Zeugnis über die Tauglichkeit.", en: "First aid course required. Medical fitness certificate needed." },
      { de: "Gilt auf allen Seeschifffahrtsstraßen (3 sm Küstenbereich).", en: "Valid on all sea waterways (3 nm coastal area)." },
    ],
    validityYears: null,
  },
  BSP: {
    minAge: 18,
    vehicles: {
      de: "Motorboote auf dem Bodensee. Pflicht für Boote mit mehr als 4,4 kW (6 PS).",
      en: "Motor boats on Lake Constance. Required for boats with more than 4.4 kW (6 HP).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: true, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Besondere Prüfung für den Bodensee (internationales Gewässer: DE/AT/CH).", en: "Special exam for Lake Constance (international waters: DE/AT/CH)." },
    ],
    validityYears: null,
  },
  LRC: {
    minAge: 18,
    vehicles: {
      de: "Berechtigung zum Bedienen von Seefunkanlagen im weltweiten Seefunkdienst (GMDSS).",
      en: "Authorization to operate maritime radio equipment in the global maritime distress and safety system (GMDSS).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "SRC (Short Range Certificate) ist Voraussetzung oder kann gleichzeitig erworben werden.", en: "SRC (Short Range Certificate) is a prerequisite or can be obtained simultaneously." },
      { de: "Prüfung umfasst Theorie und praktische Bedienung der Funkanlage.", en: "Exam includes theory and practical operation of radio equipment." },
    ],
    validityYears: null,
  },

  // ===== DROHNE (Drone) =====
  "D-A1/A3": {
    minAge: 16,
    vehicles: {
      de: "Drohnen in der offenen Kategorie A1 (unter 250g bzw. C0/C1) und A3 (unter 25kg, C2/C3/C4, abseits von Personen).",
      en: "Drones in the open category A1 (under 250g or C0/C1) and A3 (under 25kg, C2/C3/C4, away from people).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Online-Prüfung beim Luftfahrt-Bundesamt (LBA). 40 Multiple-Choice-Fragen.", en: "Online exam at the Federal Aviation Office (LBA). 40 multiple-choice questions." },
      { de: "Registrierung als Drohnenbetreiber beim LBA erforderlich.", en: "Registration as drone operator at LBA required." },
      { de: "Gültig in allen EU-Mitgliedstaaten.", en: "Valid in all EU member states." },
    ],
    validityYears: 5,
  },
  "D-A2": {
    minAge: 16,
    vehicles: {
      de: "Drohnen in der offenen Kategorie A2 (C2-Klasse, bis 4kg, Nähe zu Personen erlaubt mit Mindestabstand 30m).",
      en: "Drones in the open category A2 (C2 class, up to 4kg, proximity to people allowed with min. 30m distance).",
    },
    prerequisites: ["D-A1/A3"],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "EU-Fernpiloten-Zeugnis A1/A3 muss vorher erworben werden.", en: "EU remote pilot certificate A1/A3 must be obtained first." },
      { de: "Prüfung bei einer vom LBA benannten Stelle. Praxiserfahrung erforderlich.", en: "Exam at an LBA-designated body. Practical experience required." },
    ],
    validityYears: 5,
  },

  // ===== TRAKTOR (Agricultural) =====
  L: {
    minAge: 16,
    vehicles: {
      de: "Land- und forstwirtschaftliche Zugmaschinen bis 40 km/h, mit Anhänger bis 25 km/h. Selbstfahrende Arbeitsmaschinen bis 25 km/h.",
      en: "Agricultural and forestry tractors up to 40 km/h, with trailers up to 25 km/h. Self-propelled work machines up to 25 km/h.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "In Klasse B eingeschlossen — eigenständiger Erwerb nur nötig, wenn kein Klasse B vorhanden.", en: "Included in class B — separate acquisition only needed without class B." },
    ],
    validityYears: 15,
  },
  T: {
    minAge: 16,
    applyAge: 15,
    vehicles: {
      de: "Land- und forstwirtschaftliche Zugmaschinen bis 60 km/h. Ab 18 Jahren unbegrenzt, unter 18 bis 40 km/h.",
      en: "Agricultural and forestry tractors up to 60 km/h. Unlimited from age 18, under 18 up to 40 km/h.",
    },
    prerequisites: [],
    documents: STANDARD_DOCS,
    notes: [
      { de: "Nur für land- und forstwirtschaftliche Zwecke. Keine gewerbliche Nutzung.", en: "Only for agricultural and forestry purposes. No commercial use." },
      { de: "Schließt die Klassen AM und L ein.", en: "Includes classes AM and L." },
      { de: "Unter 18 Jahren: Zugmaschinen bis 40 km/h.", en: "Under 18: tractors up to 40 km/h." },
    ],
    validityYears: 15,
  },

  // ===== SEMINAR =====
  ASF: {
    minAge: 18,
    vehicles: {
      de: "Aufbauseminar für Fahranfänger — Pflichtteilnahme bei Verstößen in der Probezeit.",
      en: "Advanced seminar for novice drivers — mandatory attendance for violations during probation.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Angeordnet bei Verkehrsverstößen in der Probezeit (§ 2a StVG).", en: "Ordered for traffic violations during probation (§ 2a StVG)." },
      { de: "4 Sitzungen à 135 Minuten + 1 Beobachtungsfahrt.", en: "4 sessions of 135 minutes each + 1 observation drive." },
      { de: "Nichtteilnahme führt zum Entzug der Fahrerlaubnis.", en: "Non-attendance leads to license revocation." },
    ],
    validityYears: null,
  },
  FES: {
    minAge: 18,
    vehicles: {
      de: "Fahreignungsseminar — freiwillige oder angeordnete Teilnahme bei Punkten im FAER.",
      en: "Driver fitness seminar — voluntary or ordered attendance for points in the FAER register.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Besteht aus verkehrspädagogischem und verkehrspsychologischem Teil.", en: "Consists of traffic education and traffic psychology components." },
      { de: "Freiwillige Teilnahme: 1 Punkt Abbau bei 1-5 Punkten.", en: "Voluntary attendance: 1 point reduction with 1-5 points." },
    ],
    validityYears: null,
  },

  // ===== QUALIFIKATION =====
  ADR: {
    minAge: 18,
    vehicles: {
      de: "ADR-Bescheinigung (Gefahrgutführerschein) — Berechtigung zum Transport gefährlicher Güter.",
      en: "ADR certificate (dangerous goods license) — authorization to transport dangerous goods.",
    },
    prerequisites: ["B"],
    documents: { ...STANDARD_DOCS, firstAid: true, medicalExam: false, eyeTest: true, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Basiskurs: 24 Unterrichtseinheiten + Prüfung bei der IHK.", en: "Basic course: 24 teaching units + IHK exam." },
      { de: "Aufbaukurse für Tank, Klasse 1 (Explosivstoffe) und Klasse 7 (radioaktiv) möglich.", en: "Advanced courses for tank, class 1 (explosives) and class 7 (radioactive) available." },
    ],
    validityYears: 5,
  },
  GQC: {
    minAge: 18,
    vehicles: {
      de: "Grundqualifikation / beschleunigte Grundqualifikation für gewerblichen Güterverkehr (Klasse C/CE).",
      en: "Basic qualification / accelerated basic qualification for commercial freight transport (class C/CE).",
    },
    prerequisites: ["C"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Pflicht für gewerbliche Fahrer im Güterverkehr (BKrFQG / Schlüsselzahl 95).", en: "Mandatory for commercial freight drivers (BKrFQG / code 95)." },
      { de: "Weiterbildung: 35 Stunden alle 5 Jahre.", en: "Continuing education: 35 hours every 5 years." },
    ],
    validityYears: 5,
  },
  GQD: {
    minAge: 21,
    vehicles: {
      de: "Grundqualifikation / beschleunigte Grundqualifikation für gewerbliche Personenbeförderung (Klasse D/D1).",
      en: "Basic qualification / accelerated basic qualification for commercial passenger transport (class D/D1).",
    },
    prerequisites: ["D"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Pflicht für gewerbliche Fahrer im Personenverkehr (BKrFQG / Schlüsselzahl 95).", en: "Mandatory for commercial passenger drivers (BKrFQG / code 95)." },
      { de: "Weiterbildung: 35 Stunden alle 5 Jahre.", en: "Continuing education: 35 hours every 5 years." },
    ],
    validityYears: 5,
  },

  // ===== Additional BOOT =====
  UBI: {
    minAge: 15,
    vehicles: {
      de: "UKW-Sprechfunkzeugnis für den Binnenschifffahrtsfunk (UBI). Berechtigt zur Teilnahme am Binnenschifffahrtsfunk.",
      en: "VHF radiotelephone operator's certificate for inland waterway radio (UBI). Authorizes participation in inland waterway radio.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Pflicht auf Binnenschifffahrtsstraßen mit Funk. Prüfung bei der Fachstelle für Verkehrstechnik (FVT).", en: "Mandatory on inland waterways with radio. Exam at FVT." },
    ],
    validityYears: null,
  },

  // ===== Additional MOTORRAD =====
  B196: {
    minAge: 25,
    vehicles: {
      de: "Erweiterung der Klasse B: Berechtigung zum Führen von Leichtkrafträdern bis 125 cm³ und max. 11 kW (Schlüsselzahl 196). Nur in Deutschland gültig.",
      en: "Extension of class B: authorization to ride light motorcycles up to 125 cc and max. 11 kW (code 196). Only valid in Germany.",
    },
    prerequisites: ["B"],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Mindestens 5 Jahre Vorbesitz Klasse B. Keine Prüfung, nur Schulung (4 × 90 Min. Theorie + 5 × 90 Min. Praxis).", en: "Minimum 5 years class B possession. No exam, only training (4 × 90 min theory + 5 × 90 min practice)." },
      { de: "Keine eigenständige Fahrerlaubnisklasse — nur Schlüsselzahl 196 im Führerschein.", en: "Not a standalone license class — only code 196 on the license." },
      { de: "Nicht gültig im Ausland. Kein Aufstieg zu A1/A2/A möglich.", en: "Not valid abroad. No upgrade to A1/A2/A possible." },
    ],
    validityYears: 15,
  },

  // ===== Additional BUS =====
  GWD: {
    minAge: 21,
    vehicles: {
      de: "Grundqualifikation / beschleunigte Grundqualifikation für gewerbliche Personenbeförderung (Klasse D/D1). Schlüsselzahl 95.",
      en: "Basic qualification / accelerated basic qualification for commercial passenger transport (class D/D1). Code 95.",
    },
    prerequisites: ["D"],
    documents: GROUP2_DOCS,
    notes: [
      { de: "Beschleunigte Grundqualifikation: 140 Stunden Schulung + IHK-Prüfung (90 Min.).", en: "Accelerated basic qualification: 140 hours training + IHK exam (90 min)." },
      { de: "Weiterbildung: 35 Stunden alle 5 Jahre (5 Module à 7 Stunden).", en: "Continuing education: 35 hours every 5 years (5 modules of 7 hours)." },
      { de: "Seit Mai 2021: Fahrerqualifizierungsnachweis statt Eintrag im Führerschein.", en: "Since May 2021: driver qualification card instead of license entry." },
    ],
    validityYears: 5,
  },

  // ===== Additional SEMINAR =====
  EH: {
    minAge: 0,
    vehicles: {
      de: "Erste-Hilfe-Kurs gemäß § 19 FeV — Pflichtvoraussetzung für alle Führerscheinklassen. 9 Unterrichtseinheiten à 45 Minuten.",
      en: "First aid course according to § 19 FeV — mandatory requirement for all driving license classes. 9 teaching units of 45 minutes each.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Seit 2015 einheitlicher Kurs für alle Klassen (9 UE à 45 Min., ca. 7,5 Stunden).", en: "Since 2015 unified course for all classes (9 units of 45 min, approx. 7.5 hours)." },
      { de: "Bescheinigung hat kein Ablaufdatum für den Führerscheinantrag.", en: "Certificate has no expiration date for the license application." },
      { de: "Anerkannte Ausbildungsstelle nach § 68 FeV erforderlich.", en: "Recognized training facility per § 68 FeV required." },
    ],
    validityYears: null,
  },
  MPU: {
    minAge: 18,
    vehicles: {
      de: "MPU-Vorbereitungskurs — Unterstützung bei der Vorbereitung auf die Medizinisch-Psychologische Untersuchung (MPU).",
      en: "MPU preparation course — support in preparing for the Medical-Psychological Assessment (MPU).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "MPU wird angeordnet bei: Alkohol am Steuer (ab 1,6 ‰ oder wiederholt ab 0,5 ‰), Drogen am Steuer, 8 Punkte im FAER.", en: "MPU is ordered for: DUI (from 1.6 ‰ or repeatedly from 0.5 ‰), drug driving, 8 points in FAER." },
      { de: "Der Vorbereitungskurs ist freiwillig, erhöht aber die Bestehensquote erheblich.", en: "The preparation course is voluntary but significantly increases the pass rate." },
      { de: "MPU-Kosten: ca. 350–750 € je nach Fragestellung.", en: "MPU costs: approx. €350–750 depending on the assessment." },
    ],
    validityYears: null,
  },
  BOTE: {
    minAge: 16,
    vehicles: {
      de: "Bootstheorie-Kurs — theoretische Vorbereitung auf die Sportbootführerschein-Prüfung (Binnen und/oder See).",
      en: "Boat theory course — theoretical preparation for the recreational boat license exam (inland and/or sea).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Umfasst Schifffahrtsrecht, Navigation, Wetterkunde und Sicherheitsausrüstung.", en: "Covers maritime law, navigation, meteorology, and safety equipment." },
      { de: "Kann für SBF-Binnen und SBF-See kombiniert werden.", en: "Can be combined for SBF-Binnen and SBF-See." },
    ],
    validityYears: null,
  },

  // ===== Additional QUALIFIKATION =====
  SRC: {
    minAge: 16,
    vehicles: {
      de: "Short Range Certificate (SRC) — Beschränkt gültiges Funkbetriebszeugnis für den UKW-Seefunk (GMDSS).",
      en: "Short Range Certificate (SRC) — restricted radiotelephone operator's certificate for VHF maritime radio (GMDSS).",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: true },
    notes: [
      { de: "Pflicht auf Seeschifffahrtsstraßen mit UKW-Funkanlage. Prüfung durch DSV/DMYV.", en: "Mandatory on sea waterways with VHF radio. Exam by DSV/DMYV." },
      { de: "Prüfung: Multiple-Choice-Fragebogen + praktische Funkbedienung + englischer Seefunktext.", en: "Exam: multiple-choice questionnaire + practical radio operation + English maritime radio text." },
    ],
    validityYears: null,
  },
  "STAP.": {
    minAge: 18,
    vehicles: {
      de: "Staplerschein — Befähigungsnachweis zum Führen von Flurförderzeugen (Gabelstapler) gemäß DGUV Grundsatz 308-001.",
      en: "Forklift license — qualification certificate for operating industrial trucks (forklifts) per DGUV 308-001.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: true, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Arbeitsmedizinische Untersuchung (G25) erforderlich.", en: "Occupational medical examination (G25) required." },
      { de: "Schulung: Theorie (mind. 10 UE) + Praxis (mind. 10 UE) + Prüfung.", en: "Training: theory (min. 10 units) + practice (min. 10 units) + exam." },
      { de: "Jährliche Unterweisung durch den Arbeitgeber Pflicht.", en: "Annual instruction by the employer is mandatory." },
    ],
    validityYears: null,
  },
  "ERDB.": {
    minAge: 18,
    vehicles: {
      de: "Bedienberechtigung für Erdbaumaschinen (Bagger, Radlader, Raupen) gemäß DGUV Grundsatz 301-005.",
      en: "Operating license for earthmoving machines (excavators, wheel loaders, crawlers) per DGUV 301-005.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: true, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Arbeitsmedizinische Untersuchung (G25) erforderlich.", en: "Occupational medical examination (G25) required." },
      { de: "Schulung umfasst Theorie und praktische Bedienung verschiedener Maschinentypen.", en: "Training includes theory and practical operation of various machine types." },
    ],
    validityYears: null,
  },
  "HUBA.": {
    minAge: 18,
    vehicles: {
      de: "Bedienberechtigung für Hubarbeitsbühnen gemäß DGUV Grundsatz 308-008.",
      en: "Operating license for aerial work platforms (cherry pickers) per DGUV 308-008.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: true, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Arbeitsmedizinische Untersuchung (G25 + G41 für Höhenarbeiten) erforderlich.", en: "Occupational medical examination (G25 + G41 for working at heights) required." },
      { de: "Jährliche Unterweisung durch den Arbeitgeber Pflicht.", en: "Annual instruction by the employer is mandatory." },
    ],
    validityYears: null,
  },
  LADE: {
    minAge: 18,
    vehicles: {
      de: "Bedienberechtigung für Ladekrane gemäß DGUV Grundsatz 309-003.",
      en: "Operating license for loader cranes per DGUV 309-003.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: true, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Arbeitsmedizinische Untersuchung (G25) erforderlich.", en: "Occupational medical examination (G25) required." },
      { de: "Schulung: Theorie + Praxis + Prüfung. Jährliche Unterweisung Pflicht.", en: "Training: theory + practice + exam. Annual instruction mandatory." },
    ],
    validityYears: null,
  },
  "LASI.": {
    minAge: 18,
    vehicles: {
      de: "Sachkundenachweis Ladungssicherung gemäß VDI 2700a — Schulung für die fachgerechte Sicherung von Ladung auf Straßenfahrzeugen.",
      en: "Expert knowledge certificate for cargo securing per VDI 2700a — training for proper securing of cargo on road vehicles.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Schulung nach VDI 2700a (ca. 2–3 Tage). Empfohlen für Berufskraftfahrer und Verlader.", en: "Training per VDI 2700a (approx. 2–3 days). Recommended for professional drivers and shippers." },
      { de: "Kein amtlicher Schein, aber branchenüblicher Nachweis.", en: "Not an official license, but standard industry certification." },
    ],
    validityYears: null,
  },
  ECO: {
    minAge: 18,
    vehicles: {
      de: "Schulung für wirtschaftliches und umweltbewusstes Fahren — Weiterbildungsmodul gemäß BKrFQG (Modul 1: Eco-Training).",
      en: "Training for economical and eco-friendly driving — continuing education module per BKrFQG (Module 1: Eco-Training).",
    },
    prerequisites: ["B"],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Teil der 35-Stunden-Weiterbildung für Berufskraftfahrer (Schlüsselzahl 95).", en: "Part of the 35-hour continuing education for professional drivers (code 95)." },
      { de: "Kraftstoffeinsparung von bis zu 10–15 % durch optimierte Fahrweise.", en: "Fuel savings of up to 10–15% through optimized driving techniques." },
    ],
    validityYears: null,
  },
  PERFI: {
    minAge: 18,
    vehicles: {
      de: "Perfektionierungstraining — weiterführende Fahrsicherheits- und Fahrtechnikschulung für erfahrene Fahrer.",
      en: "Advanced driving training — further driving safety and technique training for experienced drivers.",
    },
    prerequisites: ["B"],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [
      { de: "Kann als Weiterbildungsmodul nach BKrFQG anerkannt werden.", en: "Can be recognized as a continuing education module under BKrFQG." },
      { de: "Inhalte: Gefahrenbremsung, Kurvenverhalten, Aquaplaning, Fahrdynamik.", en: "Topics: emergency braking, cornering, aquaplaning, driving dynamics." },
    ],
    validityYears: null,
  },

  // ===== SONSTIGES =====
  S: {
    minAge: 0,
    vehicles: {
      de: "Sonstige Schulung — individuell zugeschnittene Schulungsmaßnahme.",
      en: "Other training — individually tailored training measure.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [],
    validityYears: null,
  },
  SON: {
    minAge: 0,
    vehicles: {
      de: "Sonstige Schulung — individuell zugeschnittene Schulungsmaßnahme.",
      en: "Other training — individually tailored training measure.",
    },
    prerequisites: [],
    documents: { ...STANDARD_DOCS, firstAid: false, medicalExam: false, eyeTest: false, eyeTestGroup2: false, biometricPhoto: false },
    notes: [],
    validityYears: null,
  },
};

/**
 * Get requirements for a license class, returns null if not found.
 */
export function getRequirements(classId: string): LicenseRequirements | null {
  return LICENSE_REQUIREMENTS[classId] ?? null;
}
