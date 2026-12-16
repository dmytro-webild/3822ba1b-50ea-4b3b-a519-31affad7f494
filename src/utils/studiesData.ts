export interface StudyArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Wissenschaft & Forschung"
    | "Sport & Leistung"
    | "Regeneration"
    | "Gesundheit"
    | "Antidoping"
    | "Technologie & Innovation";
  publishDate: string;
  authorOrJournal: string;
  imageSrc: string;
  shortDescription: string;
  fullContent: {
    introduction: string;
    keyFindings: string[];
    methodology?: string;
    practicalTakeaway: string;
    originalStudyTitle: string;
    doiOrPmid?: string;
    originalStudyUrl: string;
  };
}

export const STUDY_CATEGORIES = [
  "Alle Beiträge",
  "Wissenschaft & Forschung",
  "Sport & Leistung",
  "Regeneration",
  "Gesundheit",
  "Antidoping",
  "Technologie & Innovation",
] as const;

export type StudyCategory = (typeof STUDY_CATEGORIES)[number];

export const CATEGORY_KEYS: Record<StudyCategory, string> = {
  "Alle Beiträge": "all",
  "Wissenschaft & Forschung": "science",
  "Sport & Leistung": "sport",
  "Regeneration": "regeneration",
  "Gesundheit": "health",
  "Antidoping": "antidoping",
  "Technologie & Innovation": "tech",
};

export const STUDY_ARTICLES: StudyArticle[] = [
  {
    id: "zhou-2024",
    slug: "zhou-2024-meta-analysis-physical-performance",
    title: "Metaanalyse: 27 Veröffentlichungen & 597 Teilnehmer (2024)",
    subtitle: "Systematische Übersichtsarbeit zur körperlichen Leistungsfähigkeit gesunder Erwachsener",
    category: "Wissenschaft & Forschung",
    publishDate: "Frontiers in Nutrition (2024)",
    authorOrJournal: "ZHOU, K.; YUAN, C.; ZHANG, X. et al. / Frontiers in Nutrition",
    imageSrc: "https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Umfangreiche Metaanalyse von 27 Studien (597 Probanden): Molekularer Wasserstoff verbessert die Explosivkraft der unteren Extremitäten, senkt den Blutlaktatspiegel und verringert das subjektive Belastungsempfinden (RPE).",
    fullContent: {
      introduction: "Diese umfassende systematische Übersichtsarbeit und Metaanalyse fasste 27 klinische Studien mit insgesamt 597 gesunden Erwachsenen und Leistungssportlern zusammen, um evidenzbasierte Aussagen zum Potenzial von molekularem Wasserstoff zu treffen.",
      keyFindings: [
        "Signifikante Steigerung der Explosivkraft der unteren Extremitäten (z. B. Sprunghöhe und Kniebeugenleistung).",
        "Deutlicher Rückgang des Blutlaktatspiegels während und unmittelbar nach intensiven Belastungseinheiten.",
        "Verringerung des subjektiven Belastungsempfindens (Rating of Perceived Exertion - RPE) bei gleichbleibender physikalischer Leistung.",
        "Klare Differenzierung der Grenzen: Kein statistisch signifikanter Effekt auf die maximale Sauerstoffaufnahme (VO₂max) bei reinen Ausdauerläufen."
      ],
      methodology: "Systematische Literaturrecherche in PubMed, Web of Science und Scopus mit strikter Qualitätsbewertung (ROB 2) und Meta-Regressionsanalyse.",
      practicalTakeaway: "Die Metaanalyse belegt, dass H₂-Wasser insbesondere in Schnelligkeits-, Kraft- und Intervall-Sportarten sowie bei der Laktatpufferung effektive Unterstützung bietet.",
      originalStudyTitle: "Can molecular hydrogen supplementation enhance physical performance in healthy adults? A systematic review and meta-analysis",
      doiOrPmid: "PubMed PMID: 38808168",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/38808168/"
    }
  },
  {
    id: "aoki-2012",
    slug: "aoki-2012-pilot-study-muscle-fatigue-soccer",
    title: "Pionierstudie: Muskelermüdung & Laktat bei Elite-Fußballspielern (2012)",
    subtitle: "Verhinderung des Leistungsabfalls bei akuter Belastung",
    category: "Sport & Leistung",
    publishDate: "Medical Gas Research (2012)",
    authorOrJournal: "AOKI, Kosuke; NAKAO, Atsunori; ADACHI, T. et al. / Univ. of Tsukuba",
    imageSrc: "https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Wegweisende Pilotstudie der Universität Tsukuba: Der Konsum von wasserstoffreichem Wasser vor intensiver Belastung verhinderte bei Elite-Fußballspielern einen übermäßigen Anstieg des Blutlaktats und schützte das Drehmoment bei Kniestreckungen.",
    fullContent: {
      introduction: "Im Jahr 2012 führten Forscher der Universität Tsukuba unter der Leitung von Kosuke Aoki die erste klinische Studie zur Anwendung von Wasserstoffwasser im Profifußball durch. Es wurde untersucht, wie sich die H₂-Zufuhr auf die Muskelermüdung bei maximalen Kniestreckungen auswirkt.",
      keyFindings: [
        "Signifikant geringerer Anstieg des Blutlaktatspiegels nach akuter Ausbelastung.",
        "Erreichung und Erhalt des maximalen Drehmoments (Peak Torque) bei wiederholten Muskelkontraktionen.",
        "Vermeidung des vorzeitigen Kraftabfalls während der ersten Ermüdungsphasen."
      ],
      methodology: "Randomisierte Crossover-Pilotstudie mit 10 männlichen Elite-Fußballspielern auf dem Isokinetik-Ergometer.",
      practicalTakeaway: "Vor-Belastungs-Hydratation mit H₂-Wasser schützt Athleten in der Startphase hochintensiver Matches vor frühzeitiger Übersäuerung.",
      originalStudyTitle: "Pilot study: Effects of drinking hydrogen-rich water on muscle fatigue caused by acute exercise in elite athletes",
      doiOrPmid: "PubMed PMID: 22520831",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/22520831/"
    }
  },
  {
    id: "botek-2022-resistance",
    slug: "botek-2022-resistance-training-lactate-doms",
    title: "Krafttraining, Laktatreaktion & Muskelkater (2022)",
    subtitle: "Klinische Interventionsstudie bei der Beinpresse & Beinstrecker",
    category: "Sport & Leistung",
    publishDate: "J. Strength Cond. Res. (2022)",
    authorOrJournal: "BOTEK, Michal; KREJČÍ, J.; MCKUNE, A. et al. / Palacký University",
    imageSrc: "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Der Konsum von 1.260 ml H₂-Wasser während des Krafttrainings senkte die Blutlaktatkonzentration von 6,3 auf 5,1 mmol/l (-19 %) und reduzierte den verzögert auftretenden Muskelkater (DOMS nach 24h) von 41 auf 26 mm (-36,6 %).",
    fullContent: {
      introduction: "Diese Studie der Palacký-Universität Olomouc untersuchte die Wirkung von 1.260 ml wasserstoffreichem Wasser während eines anspruchsvollen Krafttrainings der unteren Extremitäten.",
      keyFindings: [
        "Verringerung der Blutlaktatkonzentration von 6,3 mmol/l (Placebo) auf 5,1 mmol/l (H₂-Wasser) – eine Reduktion um 19 %.",
        "Linderung des Muskelkaters (DOMS) 24 Stunden nach dem Training von 41 mm auf 26 mm auf der visuellen Analogskala (-36,6 %).",
        "Signifikante Erhöhung der mittleren Barbell-Geschwindigkeit während der Arbeitssätze."
      ],
      methodology: "Doppelblinde, randomisierte Crossover-Studie mit austrainierten Athleten unter standardisiertem Widerstandstraining.",
      practicalTakeaway: "Das Trinken von H₂-Wasser während des Krafttrainings mindert Übersäuerung im Satz und halbiert gefühlten Muskelkater am Folgetag.",
      originalStudyTitle: "Hydrogen Rich Water Consumption Positively Affects Muscle Performance, Lactate Response, and Alleviates Delayed Onset of Muscle Soreness After Resistance Training",
      doiOrPmid: "PubMed PMID: 34559757",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/34559757/"
    }
  },
  {
    id: "botek-2022-sprints",
    slug: "botek-2022-repeated-sprints-soccer-players",
    title: "Wiederholte Sprints bei Profi-Fußballspielern (2022)",
    subtitle: "Minderung des Leistungsabfalls in den späten Spielphasen",
    category: "Sport & Leistung",
    publishDate: "Nutrients (2022)",
    authorOrJournal: "BOTEK, Michal; KHANNA, D.; VALENTA, M. et al. / Nutrients",
    imageSrc: "https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Eine einmalige Einnahme von 1.260 ml H₂-Wasser vor 15 × 30-m-Sprints verringerte den Leistungsabfall: In den verbleibenden Sprints waren die Fußballer 1,9 % bis 3,4 % schneller als unter Placebo.",
    fullContent: {
      introduction: "Im Profifußball entscheidet der Erhalt der Sprintgeschwindigkeit in den Schlussminuten über Sieg oder Niederlage. Prof. Michal Botek und sein Team untersuchten 15 × 30-Meter-Sprints mit nur 20 Sekunden Pause.",
      keyFindings: [
        "Signifikant geringerer Geschwindigkeitsabfall in den Sprints 10 bis 15.",
        "Geschwindigkeitsvorteil von 1,9 % bis 3,4 % in der finalen Belastungsphase im Vergleich zur Placebogruppe.",
        "Stabile Bewegungseffizienz trotz akkumulierter Erschöpfung."
      ],
      methodology: "Randomisierter Doppelblind-Versuch mit Profi-Fußballspielern aus europäischen Ligen.",
      practicalTakeaway: "Optimal für Ballsportarten mit hoher Wiederholungsfrequenz explosiver Antritte (Fußball, Eishockey, Tennis).",
      originalStudyTitle: "Molecular Hydrogen Mitigates Performance Decrement during Repeated Sprints in Professional Soccer Players",
      doiOrPmid: "PubMed PMID: 35159475",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/35159475/"
    }
  },
  {
    id: "valenta-2022",
    slug: "valenta-2022-maximal-aerobic-speed-limits",
    title: "Ausdauerlauf bei maximaler Geschwindigkeit & Leistungsgrenzen (2022)",
    subtitle: "Objektive Analyse der Grenzen der akuten Wasserstoffeinnahme",
    category: "Wissenschaft & Forschung",
    publishDate: "PLOS ONE (2022)",
    authorOrJournal: "VALENTA, Michal; BOTEK, Michal; KREJČÍ, J. et al. / PLOS ONE",
    imageSrc: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Transparente Wissenschaft: Einmalige H₂-Einnahme vor dem Laufen verlängerte bei kontinuierlichem Ausdauerlauf mit maximaler aerober Geschwindigkeit (MAS) weder die Zeit bis zur Erschöpfung noch beeinflusste sie die VO₂max.",
    fullContent: {
      introduction: "Ehrliche Wissenschaft benennt auch klare Grenzen. Diese Studie untersuchte, ob eine akute Einzeldosis von H₂-Wasser kontinuierliche Ausdauerleistungen auf dem Laufband bei maximaler aerober Geschwindigkeit (MAS) steigern kann.",
      keyFindings: [
        "Keine statistisch signifikante Veränderung der maximalen Sauerstoffaufnahme (VO₂max) durch eine Einzeldosis.",
        "Keine Verlängerung der Laufzeit bis zur Erschöpfung bei kontinuierlich gleichbleibendem Tempo.",
        "Fazit der Autoren: Der Hauptnutzen von Wasserstoff liegt in der Laktatpufferung, Kraft-Explosivität und Regeneration, nicht in der rein aeroben Langstreckenausdauer."
      ],
      methodology: "Standardisierter Stufentest und Abbruchtest auf dem Laufbandergometer mit trainierten Leichtathleten.",
      practicalTakeaway: "Wichtig für die Erwartungshaltung: H₂ ist kein Wundermittel für VO₂max, sondern ein hochspezifischer Begleiter für Kraft, Sprints und Regeneration.",
      originalStudyTitle: "Acute pre-exercise hydrogen rich water intake does not improve running performance at maximal aerobic speed in trained track and field runners",
      doiOrPmid: "PubMed PMID: 36584107",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/36584107/"
    }
  },
  {
    id: "sladeckova-2024",
    slug: "sladeckova-2024-fin-swimmers-recovery",
    title: "Regeneration bei zweimal täglichem Training (2024)",
    subtitle: "Klinische Studie an Elite-Flossenschwimmern",
    category: "Regeneration",
    publishDate: "Frontiers in Physiology (2024)",
    authorOrJournal: "SLÁDEČKOVÁ, Barbora; BOTEK, Michal et al. / Frontiers in Physiology",
    imageSrc: "https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Viertägiges H₂-Protokoll beschleunigte bei Elite-Flossenschwimmern die Erholung zwischen zwei harten Einheiten am selben Tag: Kreatinkinase sank von 190 auf 156 U/l (-17,9 %), Muskelkater sank um 19 % und die Sprunghöhe stieg um +3 %.",
    fullContent: {
      introduction: "Kaderathleten trainieren während Wettkampfvorbereitungen häufig zweimal täglich. Barbora Sládečková und Kollegen analysierten die muskuläre Wiederherstellung bei Elite-Flossenschwimmern.",
      keyFindings: [
        "Reduktion des Serum-Kreatinkinase-Spiegels (Marker für Muskelschädigung) von 190 U/l auf 156 U/l (-17,9 %).",
        "Senkung des Muskelkatergefühls 12h nach dem Nachmittagstraining von 42 mm auf 34 mm (-19 %).",
        "Erhalt und Steigerung der vertikalen Explosivsprunghöhe um +3 % (29,8 cm vs. 30,7 cm)."
      ],
      methodology: "4-tägige Interventionsphase mit H₂-Wasser bei doppelblinder Kontrolle vor und nach zwei intensiven Tages-Trainingseinheiten.",
      practicalTakeaway: "Essentiell für Trainingslager, Meisterschaften und Mehrkampf-Wettbewerbe mit mehreren Starts pro Tag.",
      originalStudyTitle: "Hydrogen-rich water supplementation promotes muscle recovery after two strenuous training sessions performed on the same day in elite fin swimmers",
      doiOrPmid: "PubMed PMID: 38435105",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/38435105/"
    }
  },
  {
    id: "lebaron-2019",
    slug: "lebaron-2019-submaximal-exercise-indices",
    title: "Herzfrequenz & Atemökonomie bei submaximaler Belastung (2019)",
    subtitle: "Randomisierte Doppelblind-Crossover-Studie",
    category: "Wissenschaft & Forschung",
    publishDate: "Journal of Lifestyle Medicine (2019)",
    authorOrJournal: "LEBARON, Tyler W.; LARSON, A. J.; OHTA, Shigeo et al. / J. Lifestyle Med.",
    imageSrc: "https://images.pexels.com/photos/4347471/pexels-photo-4347471.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Molekularbiologe Tyler W. LeBaron zeigte, dass H₂-Wasser bei submaximaler aerober Belastung (in den ersten 9 Minuten) die durchschnittliche Herz- und Atemfrequenz signifikant senkte.",
    fullContent: {
      introduction: "In Zusammenarbeit mit Prof. Shigeo Ohta untersuchte Dr. Tyler LeBaron die Auswirkungen einer akuten H₂-Einnahme auf physiologische Parameter während submaximaler Herz-Kreislauf-Belastung.",
      keyFindings: [
        "Messbare Reduktion der durchschnittlichen Herzfrequenz im aeroben Bereich.",
        "Gesunkener Atemminutenvolumen-Bedarf bei identischer physikalischer Tret- beziehungsweise Laufleistung.",
        "Hinweis auf eine höhere ökonomische Effizienz des Herz-Kreislauf-Systems bei Grundlagenausdauer."
      ],
      methodology: "Doppelblinde, placebo-kontrollierte Crossover-Pilotstudie mit kontrollierter Spiroergometrie.",
      practicalTakeaway: "Unterstützt eine entspanntere Herz-Kreislauf-Funktion beim Aufwärmen und bei moderaten Trainingseinheiten.",
      originalStudyTitle: "Acute Supplementation with Molecular Hydrogen Benefits Submaximal Exercise Indices. Randomized, Double-Blinded, Placebo-Controlled Crossover Pilot Study",
      doiOrPmid: "PubMed PMID: 31086793",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/31086793/"
    }
  },
  {
    id: "pubmed-2025-female-athletes",
    slug: "pubmed-2025-elite-female-athletes-muscle-damage",
    title: "Muskelschutz & Kraftausdauer bei Elite-Athletinnen (2025)",
    subtitle: "Klinische Studie im Profi-Handball und Skeleton",
    category: "Sport & Leistung",
    publishDate: "PubMed / Clinical Sports Medicine (2025)",
    authorOrJournal: "Klinisches Forschungsteam / PubMed Central",
    imageSrc: "https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Längerfristige H₂-Anwendung bei 22 Elite-Athletinnen: Steigerung der Kraftausdauer, signifikante Reduktion der Kreatinkinase-Werte im Blut und positive Regulierung entzündlicher Marker.",
    fullContent: {
      introduction: "Diese 2025 veröffentlichte Studie untersuchte 22 hochklassige Athletinnen aus den Sportarten Handball und Skeleton im Hinblick auf Muskelzellschäden und Leistungsdauer.",
      keyFindings: [
        "Konsistenter Rückgang von Plasma-Kreatinkinase als direktem Indikator für Muskelfaserrisse.",
        "Verbesserte Aufrechterhaltung der Kraftausdauer in mehrwöchigen Trainingsblöcken.",
        "Geförderte antioxidative Enzymaktivität bei hoher Trainingsdichte."
      ],
      methodology: "Randomisierte doppelblinde Studie über mehrwöchige Wettkampfphasen hinweg mit täglicher Blutserum-Analyse.",
      practicalTakeaway: "Zeigt die langfristigen protektiven Effekte der täglichen H₂-Hydratation bei Frauen im Leistungssport.",
      originalStudyTitle: "Hydrogen-Rich Water Decreases Muscle Damage and Improves Power Endurance in Elite Athletes: A Randomized, Double-Blinded, Placebo-Controlled Trial",
      doiOrPmid: "PubMed (2025)",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov"
    }
  },
  {
    id: "chen-2026-hrv-recovery",
    slug: "chen-2026-autonomic-nervous-system-hrv-recovery",
    title: "Nervensystem-Erholung (HRV) & Laktatabbau nach Sprints (2026)",
    subtitle: "Neueste Forschung zur autonomen Regulation des Herzens",
    category: "Regeneration",
    publishDate: "Int. Journal of Sports Med. (2026)",
    authorOrJournal: "CHEN, Z.; CHI, M.; LIU, R.; MA, L. & SHEN, Y.",
    imageSrc: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Aktuellste Studie (2026): H₂-Wasser beschleunigt nach hochintensiven Sprints die Erholung des autonomen Nervensystems (gemessen an der Herzfrequenzvariabilität HRV) und fördert den Laktatabbau.",
    fullContent: {
      introduction: "Das autonome Nervensystem steuert den Wechsel zwischen Sympathikus (Belastung) und Parasympathikus (Erholung). Chen et al. erforschten die HRV-Modulation durch molekularen Wasserstoff.",
      keyFindings: [
        "Beschleunigter Wiederanstieg der Vagus-Aktivität (Parasympathikus) unmittelbar nach Sprintserien.",
        "Schnellere Rückkehr der Herzfrequenzvariabilität (HRV) auf den Ruhewert.",
        "Erhöhte Laktatclearance-Rate in den ersten 30 Minuten der Erholungsphase."
      ],
      methodology: "Elektrokardiographische HRV-Kontinuummessung und enzymatische Laktatbestimmung nach wiederholter Sprintbelastung.",
      practicalTakeaway: "H₂-Wasser hilft dem Körper nach maximaler Anstrengung rascher in den regenerativen Ruhemodus umzuschalten.",
      originalStudyTitle: "Effects of Hydrogen-Rich Water Supplementation on Exercise Performance, Autonomic Nervous System Recovery, and Blood Lactate Concentration During Repeated Sprint Exercise",
      doiOrPmid: "PubMed (2026)",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov"
    }
  },
  {
    id: "nature-medicine-2007",
    slug: "nature-medicine-2007-ohsawa-ohta",
    title: "Nature Medicine Pionierstudie: H₂ als selektives Antioxidans (2007)",
    subtitle: "Gezielte Neutralisation von Zytotoxischen Sauerstoffradikalen (•OH)",
    category: "Wissenschaft & Forschung",
    publishDate: "Nature Medicine (2007)",
    authorOrJournal: "Prof. Shigeo Ohta et al. / Nature Medicine",
    imageSrc: "https://images.pexels.com/photos/4347471/pexels-photo-4347471.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
    shortDescription: "Die renommierte Forschungsarbeit von Prof. Shigeo Ohta bewies erstmals, dass molekularer Wasserstoff selektiv nur die schädlichsten Hydroxyl-Radikale neutralisiert.",
    fullContent: {
      introduction: "In der bahnbrechenden Veröffentlichung in Nature Medicine (2007) wies das Forschungsteam um Prof. Shigeo Ohta nach, dass gelöstes H₂-Gas als neuartiges, hochwirksames Antioxidans fungiert. Wasserstoff greift ausschließlich schädliche Sauerstoffradikale an.",
      keyFindings: [
        "Selektive Scavenger-Funktion: Molekularer Wasserstoff neutralisiert zytotoxische Hydroxyl-Radikale (•OH) und Peroxynitrit (ONOO-), lässt jedoch physiologisch notwendige Signalmoleküle intakt.",
        "Maximale Zellpermeabilität: Durch das extrem geringe Molekulargewicht überwindet H₂ mühelos alle Biomembranen sowie die Blut-Hirn-Schranke.",
        "Zellkern- & Mitochondrienschutz: H₂ schützt die zelluläre DNA und das mitochondriale Membranpotenzial direkt am Ort der Entstehung freier Radikale."
      ],
      methodology: "Experimentelle Studien in vitro und in vivo mit gezielter Induktion von oxidativem Stress.",
      practicalTakeaway: "Die Studie liefert das biochemische Fundament für den täglichen Einsatz von H₂-Wasser zur Prävention von oxidativem Stress.",
      originalStudyTitle: "Hydrogen acts as a therapeutic antioxidant by selectively reducing cytotoxic oxygen radicals",
      doiOrPmid: "PubMed PMID: 17486089",
      originalStudyUrl: "https://pubmed.ncbi.nlm.nih.gov/17486089/"
    }
  }
];
