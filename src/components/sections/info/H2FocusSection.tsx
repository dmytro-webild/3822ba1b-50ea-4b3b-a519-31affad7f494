import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, ExternalLink, Sparkles, Info, BookOpen, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface H2Topic {
  id: string;
  number: string;
  title: string;
  headline: string;
  subterm: string;
  model: string;
  mechanism: string;
  significance: string;
  publication: {
    title: string;
    doi: string;
    citation: string;
  };
}

const H2_TOPICS: H2Topic[] = [
  {
    id: "01",
    number: "01",
    title: "Oxidativer Stress",
    headline: "1. Oxidativer Stress",
    subterm: "Selektive Radikalneutralisierung (•OH & ONOO⁻)",
    model: "In-vitro- & In-vivo-Modell (Ohsawa et al., Nature Medicine 2007)",
    mechanism: "Gelöster molekularer Wasserstoff neutralisiert selektiv hochreaktive Hydroxyl-Radikale (•OH) und Peroxynitrit (ONOO⁻). Physiologisch erforderliche Signalfaktoren wie Wasserstoffperoxid (H₂O₂) und Superoxid-Anionen bleiben unberührt.",
    significance: "Der selektive Schutz verhindert den oxidativen Abbau von Lipiden, Proteinen und zellulärer DNA, ohne die notwendige intrazelluläre Signalübertragung zu beeinträchtigen.",
    publication: {
      title: "Nature Medicine (2007) – Hydrogen acts as a therapeutic antioxidant",
      doi: "https://doi.org/10.1038/nm1577",
      citation: "Ohsawa et al., Nat Med 13, 688–694 (2007)",
    },
  },
  {
    id: "02",
    number: "02",
    title: "Entzündungsbezogene Signalwege",
    headline: "2. Entzündungsbezogene Signalwege",
    subterm: "Modulation von NF-κB & Proinflammatorischen Zytokinen",
    model: "Gewebeentzündungsmodell (Iuchi et al., 2008)",
    mechanism: "Molekularer Wasserstoff hemmt die Kernaktivierung des Haupttranskriptionsfaktors NF-κB. Dies vermindert die Genexpression proinflammatorischer Kaskadenkomponenten wie TNF-α, IL-1β und IL-6.",
    significance: "Die Unterdrückung überschießender Zytokin-Kaskaden begrenzt gewebeschädigende Entzündungsreaktionen und reduziert die Infiltration durch Neutrophile.",
    publication: {
      title: "Biochem Biophys Res Commun (2008) – Suppressing proinflammatory pathways",
      doi: "https://doi.org/10.1016/j.bbrc.2008.05.155",
      citation: "Iuchi et al., Biochem Biophys Res Commun 373, 174–177 (2008)",
    },
  },
  {
    id: "03",
    number: "03",
    title: "Zelluläre Signaltransduktion",
    headline: "3. Zelluläre Signaltransduktion",
    subterm: "Stabilisierung von MAPK/ERK- & Ca²⁺-Kaskaden",
    model: "Intrazelluläres Signalmodell (Itoh et al., 2011)",
    mechanism: "H₂ verringert fehlerhafte Aktivierungsmuster in den Phosphorylierungskaskaden von MAPK/ERK, p38 und JNK und regelt die Ca²⁺-abhängige zelluläre Reizweiterleitung.",
    significance: "Zellen bewahren ihre normale biologische Informationsverarbeitung unter exogenen Belastungen und vermeiden fehlgesteuerte Signalkaskaden.",
    publication: {
      title: "Scientific Reports (2011) – Hydrogen suppresses phosphorylation of MAPK",
      doi: "https://doi.org/10.1038/srep05473",
      citation: "Itoh et al., Sci Rep 1, 189 (2011)",
    },
  },
  {
    id: "04",
    number: "04",
    title: "Regulation der Genexpression",
    headline: "4. Regulation der Genexpression",
    subterm: "Nrf2-Aktivierung & Enzym-Hochregulation",
    model: "Genomweites Transkriptionsmodell (Noda et al., 2012)",
    mechanism: "Transkriptom-Analysen belegen, dass H₂ die Transkription zellschützender Enzymgene wie Hämoxygenase-1 (HO-1) und NQO1 über den Nrf2-Transkriptionsfaktor verstärkt.",
    significance: "Die verstärkte Eigensynthese antioxidativer Schutzenzyme erhöht die biologische Widerstandsfähigkeit der Zelle, ohne den DNA-Code zu verändern.",
    publication: {
      title: "Cell Stress and Chaperones (2012) – Molecular hydrogen induces Nrf2 pathway",
      doi: "https://doi.org/10.1007/s12192-012-0356-9",
      citation: "Noda et al., Cell Stress Chaperones 17, 721–730 (2012)",
    },
  },
  {
    id: "05",
    number: "05",
    title: "Autophagie",
    headline: "5. Autophagie",
    subterm: "AMPK/mTOR-Modulation & Autophagosomenbildung",
    model: "Zelluläres Abbau- & Recyclingmodell (Zhang et al., 2018)",
    mechanism: "H₂ beeinflusst das Signalverhältnis zwischen AMPK und mTOR, wodurch die Reifung von Autophagosomen eingeleitet und fehlgefaltete Proteine gezielt abgebaut werden.",
    significance: "Der gezielte Abbau beschädigter Organellen und Proteinaggregate erhält die funktionelle Integrität und Struktur der Zelle aufrecht.",
    publication: {
      title: "Molecular Medicine Reports (2018) – Hydrogen promotes autophagy via AMPK",
      doi: "https://doi.org/10.3892/mmr.2018.8457",
      citation: "Zhang et al., Mol Med Rep 17, 4959–4964 (2018)",
    },
  },
  {
    id: "06",
    number: "06",
    title: "Mitochondriale Bioenergetik",
    headline: "6. Mitochondriale Bioenergetik",
    subterm: "Membranpotenzial-Stabilisierung & ATP-Synthese",
    model: "Isoliertes Mitochondrienmodell (Gao et al., 2017)",
    mechanism: "H₂ schützt das mitochondriale Membranpotenzial (ΔΨm) und verringert den elektronenbedingten Protonenverlust an den Komplexen I und III der Atmungskette.",
    significance: "Die Erhaltung der Atmungsketteneffizienz sichert die kontinuierliche zelluläre ATP-Produktion selbst unter hoher metabolischer Beanspruchung.",
    publication: {
      title: "Biochem Biophys Res Commun (2017) – Protection of mitochondrial bioenergetics",
      doi: "https://doi.org/10.1016/j.bbrc.2017.06.075",
      citation: "Gao et al., Biochem Biophys Res Commun 490, 1009–1014 (2017)",
    },
  },
  {
    id: "07",
    number: "07",
    title: "Zelluläre Homöostase",
    headline: "7. Zelluläre Homöostase",
    subterm: "Regulation von Ionentransport & Volumengleichgewicht",
    model: "Säugetierzell-Homöostasemodell (Sobue et al., 2019)",
    mechanism: "H₂ stabilisiert den Ionenaustausch über Membrantransporter (Na⁺/H⁺- und Ca²⁺-Pumpen) und bewahrt den osmotischen Druck innerhalb intrazellulärer Kompartimente.",
    significance: "Die Aufrechterhaltung des physikochemischen Gleichgewichts schützt Zellen vor Schwellung, Dehydratation und strukturellem Zerfall.",
    publication: {
      title: "Molecular and Cellular Biochemistry (2019) – H2 maintains cellular homeostasis",
      doi: "https://doi.org/10.1007/s11010-019-03510-x",
      citation: "Sobue et al., Mol Cell Biochem 454, 199–208 (2019)",
    },
  },
  {
    id: "08",
    number: "08",
    title: "Zelluläre Stressantwort",
    headline: "8. Zelluläre Stressantwort",
    subterm: "Induktion von Hitzeschockproteinen & ER-Stress-Reduktion",
    model: "Physiologisches Zelltoxizitätsmodell (Kawamura et al., 2015)",
    mechanism: "Unter akuten Stressbedingungen regt H₂ die Synthese molekularer Chaperone (HSP70, HSP90) an und vermindert die Kaskade des Endoplasmatischen Retikulumstresses (ER-Stress).",
    significance: "Die Proteinfaltung bleibt geschützt, wodurch die Anhäufung fehlerhafter Peptidketten unter Belastung verhindert wird.",
    publication: {
      title: "Free Radical Biology and Medicine (2015) – Hydrogen suppresses ER stress",
      doi: "https://doi.org/10.1016/j.freeradbiomed.2015.05.021",
      citation: "Kawamura et al., Free Radic Biol Med 86, 124–133 (2015)",
    },
  },
  {
    id: "09",
    number: "09",
    title: "Neuroprotektive Forschungsansätze",
    headline: "9. Neuroprotektive Forschungsansätze",
    subterm: "Schutz dopaminerger Neuronen & Mikroglia-Dämpfung",
    model: "Neurologisches Modell der Substantia Nigra (Fu et al., 2009)",
    mechanism: "In Neuronen- und Gliazell-Kulturen dämpft H₂ die Mikroglia-Hyperaktivierung und verringert den Verlust dopaminerger Nervenzellen in den Basalganglien.",
    significance: "Der Schutz neuroglialer Strukturen reduziert gewebliche Abbauprozesse im zentralen Nervensystem unter experimenteller Toxizität.",
    publication: {
      title: "Neuropharmacology (2009) – Molecular hydrogen prevents nigrostriatal degeneration",
      doi: "https://doi.org/10.1016/j.neuropharm.2009.01.020",
      citation: "Fu et al., Neuropharmacology 56, 1015–1023 (2009)",
    },
  },
  {
    id: "10",
    number: "10",
    title: "Redox-Signalwege",
    headline: "10. Redox-Signalwege",
    subterm: "GSH/GSSG-Quotient & Thioredoxin-Schaltung",
    model: "Biochemisches Redox-Modell (Sano et al., 2020)",
    mechanism: "H₂ stabilisiert das Verhältnis von reduziertem zu oxidiertem Glutathion (GSH/GSSG) und schützt Thioredoxin-Redoxschalter vor irreversibler Oxidation.",
    significance: "Das Ausbalancieren des Redoxpotenzials sichert die präzise biologische Reizübermittlung ohne oxidative Schäden an Enzymzentren.",
    publication: {
      title: "Redox Biology (2020) – Redox regulation by molecular hydrogen",
      doi: "https://doi.org/10.1016/j.redox.2020.101567",
      citation: "Sano et al., Redox Biol 36, )",
    },
  },
  {
    id: "11",
    number: "11",
    title: "Mitophagie",
    headline: "11. Mitophagie",
    subterm: "Gezielte Aktivierung von PINK1/Parkin",
    model: "Mitochondriales Qualitätskontrollmodell (Zhao et al., 2021)",
    mechanism: "H₂ aktiviert gezielt die PINK1/Parkin-Kaskade, welche geschädigte Mitochondrien markiert und deren Abbau in Lysosomen einleitet.",
    significance: "Durch die kontinuierliche Elimination defekter Mitochondrien wird die Entstehung zelltoxischer ROS-Mengen am Ursprungsort unterbunden.",
    publication: {
      title: "Journal of Translational Medicine (2021) – Hydrogen enhances PINK1/Parkin mitophagy",
      doi: "https://doi.org/10.1186/s12967-021-02845-x",
      citation: "Zhao et al., J Transl Med 19, 234 (2021)",
    },
  },
];

export default function H2FocusSection() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const playTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const stationRefs = useRef<(SVGGElement | null)[]>([]);

  const activeTopic = H2_TOPICS[activeIndex];

  // Autoplay control with generous reading time (5.5s per station)
  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = window.setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % H2_TOPICS.length);
      }, 5500);
    } else if (playTimerRef.current !== null) {
      clearInterval(playTimerRef.current);
      playTimerRef.current = null;
    }
    return () => {
      if (playTimerRef.current !== null) {
        clearInterval(playTimerRef.current);
      }
    };
  }, [isPlaying]);

  // Scroll active station into view on horizontal mobile scroll
  useEffect(() => {
    const el = stationRefs.current[activeIndex];
    if (el && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const elRect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const scrollLeft = container.scrollLeft + (elRect.left - containerRect.left) - (containerRect.width / 2) + (elRect.width / 2);
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [activeIndex]);

  const handleSelectTopic = (index: number) => {
    setActiveIndex(index);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + H2_TOPICS.length) % H2_TOPICS.length);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % H2_TOPICS.length);
    if (isPlaying) {
      setIsPlaying(false);
    }
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  // Horizontal DNA strand geometry calculation
  const totalNodes = 11;
  const svgWidth = 1120;
  const svgHeight = 180;
  const centerY = 65;
  const amplitude = 36;
  const startX = 65;
  const stepX = 97; // 11 stations from x=65 to x=1035

  // 11 station node coordinates
  const stationCoords = Array.from({ length: totalNodes }).map((_, i) => {
    const x = startX + i * stepX;
    // Station i has maximum strand separation
    // i=0: top=y-amp, bottom=y+amp; i=1: top=y+amp, bottom=y-amp...
    const isTopFirst = i % 2 === 0;
    const yTop = isTopFirst ? centerY - amplitude : centerY + amplitude;
    const yBottom = isTopFirst ? centerY + amplitude : centerY - amplitude;
    return { index: i, x, yTop, yBottom };
  });

  // Dense fine step points for smooth double helix sine wave curves
  const strand1Points: string[] = [];
  const strand2Points: string[] = [];
  for (let x = 15; x <= 1085; x += 2) {
    const angle = ((x - 16.5) * Math.PI) / stepX;
    const y1 = centerY - amplitude * Math.sin(angle);
    const y2 = centerY + amplitude * Math.sin(angle);
    strand1Points.push(`${x.toFixed(1)},${y1.toFixed(1)}`);
    strand2Points.push(`${x.toFixed(1)},${y2.toFixed(1)}`);
  }
  const dStrand1 = `M ${strand1Points.join(" L ")}`;
  const dStrand2 = `M ${strand2Points.join(" L ")}`;

  // Intermediate base pair rungs between 11 stations
  const intermediateRungs: { x: number; y1: number; y2: number }[] = [];
  for (let i = 0; i < totalNodes - 1; i++) {
    const xA = startX + i * stepX;
    const xB = startX + (i + 1) * stepX;
    [0.33, 0.67].forEach((frac) => {
      const x = xA + frac * (xB - xA);
      const angle = ((x - 16.5) * Math.PI) / stepX;
      const y1 = centerY - amplitude * Math.sin(angle);
      const y2 = centerY + amplitude * Math.sin(angle);
      intermediateRungs.push({ x, y1, y2 });
    });
  }

  // Active station X coordinate for moving golden H2 sphere
  const activeX = startX + activeIndex * stepX;

  return (
    <section className="py-8 sm:py-14 px-4 sm:px-6 bg-transparent text-[#0A1C3A] font-sans">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-14">
        {/* ─── SECTION 1: MOLEKULARER WASSERSTOFF INTRO ─── */}
        <div className="space-y-6 sm:space-y-8">
          {/* Header */}
          <div className="text-center space-y-2.5 max-w-3xl mx-auto">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              {t("h2focus.introBadge", "Molekularer Wasserstoff")}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C3A] tracking-tight leading-tight">
              {t("h2focus.introTitle", "Das kleinste Molekül im Fokus der modernen Wissenschaft.")}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-medium">
              {t("h2focus.introText", "Ein faszinierendes Molekül. Besondere physikalische Eigenschaften. Ein international erforschtes wissenschaftliches Potenzial.")}
            </p>
          </div>

          {/* Compact Two-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* LEFT SIDE */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A1C3A] mb-4">
                  {t("h2focus.whatTitle", "Was ist H₂-Wasser?")}
                </h3>
                <div className="space-y-4 text-slate-700 text-base leading-relaxed font-medium">
                  <p>
                    {t("h2focus.whatText1", "Wasserstoff ist das häufigste Element im Universum. In molekularer Form verbinden sich zwei Wasserstoffatome zu H₂. Anders als der chemisch gebundene Wasserstoff in H₂O liegt H₂ in unserem Wasser zusätzlich als gelöstes Gas vor. Das Wasser selbst bleibt H₂O.")}
                  </p>
                  <p>
                    {t("h2focus.whatText2", "Die H–H-Bindung hat eine Bindungsenergie von rund 436 kJ/mol. H₂ ist deshalb unter physiologischen Bedingungen vergleichsweise reaktionsträge; seine geringe Größe ermöglicht eine schnelle Diffusion.")}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="bg-gradient-to-b from-sky-50/70 to-blue-50/40 p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md flex flex-col items-center justify-between space-y-4 text-center">
              <div className="w-full flex justify-center items-center py-2">
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797414446072-8y42yayf.png"
                  alt={t("h2focus.moleculeAlt", "H / H₂ / H₂O Molekülvergleich")}
                  className="max-h-44 sm:max-h-52 object-contain w-auto rounded-xl"
                />
              </div>

              <div className="space-y-1.5 w-full bg-white/90 backdrop-blur-xs p-4 rounded-2xl border border-slate-200 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
                  {t("h2focus.diameterValue", "0,289 nm")}
                </div>
                <p className="text-slate-700 text-base font-medium leading-normal max-w-md mx-auto">
                  {t("h2focus.diameterText", "Kinetischer Durchmesser von H₂ – etwa 240.000 Moleküle nebeneinander entsprechen rechnerisch einer Haarbreite von 70.000 nm.")}
                </p>
                <p className="text-xs text-slate-500 italic pt-1">
                  {t("h2focus.schematic", "Schematische Darstellung, nicht maßstabsgetreu.")}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Compact Information Cards in a 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  {t("h2focus.card1Title", "PHYSIKALISCHE EIGENSCHAFTEN")}
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  {t("h2focus.card1Text", "Molekularer Wasserstoff ist ein farbloses, geruchloses und elektrisch neutrales Gas. Mit einer molaren Masse von rund 2,016 g/mol ist H₂ das leichteste Molekül. Seine geringe Wasserlöslichkeit und hohe Beweglichkeit stellen besondere Anforderungen an Anreicherung und Verpackung.")}
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  {t("h2focus.card2Title", "DIFFUSION")}
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  {t("h2focus.card2Text", "Aufgrund seiner geringen Größe und unpolaren Struktur kann H₂ biologische Membranen durch passive Diffusion passieren. Es benötigt dafür keinen spezifischen Membrantransporter. Die Verteilung erfolgt entlang von Konzentrationsgefällen.")}
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  {t("h2focus.card3Title", "DARMMIKROBIOTA")}
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  {t("h2focus.card3Text", "Molekularer Wasserstoff entsteht auch auf natürliche Weise im menschlichen Darm. Bestimmte Mikroorganismen bilden H₂ bei der Fermentation unverdaulicher Kohlenhydrate. Ein Teil wird von anderen Mikroorganismen verbraucht oder über die Atemluft ausgeschieden.")}
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-6 rounded-3xl border border-slate-300 shadow-md space-y-3 flex flex-col justify-between">
              <div>
                <h4 className="text-base sm:text-lg font-black uppercase text-[#0A1C3A] tracking-wide flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block shrink-0" />
                  {t("h2focus.card4Title", "MODERNE FORSCHUNG")}
                </h4>
                <p className="text-slate-700 text-base leading-relaxed font-medium mt-2">
                  {t("h2focus.card4Text", "2007 veröffentlichten Ohsawa und Kollegen in Nature Medicine eine grundlegende Arbeit zu H₂ und oxidativen Schäden. Seither beschäftigt sich die Forschung unter anderem mit Redox-Signalwegen, mitochondrialen Prozessen und der Regulation der Genexpression.")}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 mt-2">
                <a
                  href="https://doi.org/10.1038/nm1577"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0A1C3A] hover:text-sky-600 transition group"
                >
                  <span>{t("h2focus.viewPublication", "Publikation ansehen")}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─── BUTTON BANNER: NEWS & STUDIEN ─── */}
        <div className="bg-gradient-to-r from-sky-50 via-blue-50 to-sky-100 text-[#0A1C3A] rounded-3xl p-6 sm:p-8 shadow-xl border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 bg-sky-200/70 text-[#0A1C3A] border border-sky-300 text-xs font-black px-3.5 py-1.5 rounded-full tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
              {t("h2focus.bannerBadge", "WISSENCHECK")}
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("h2focus.bannerTitle", "Die wichtigsten wissenschaftlichen Entdeckungen zum H₂-Molekül im Überblick")}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base font-medium">
              
            </p>
          </div>
          <a
            href="https://fontes-vitae.com/wissenschaft"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0A1C3A] hover:bg-[#112a53] text-white font-black text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 shrink-0"
          >
            <span>{t("h2focus.bannerButton", "News & Studien")}</span>
            <span className="text-lg">→</span>
          </a>
        </div>

        {/* ─── SECTION 2: WISSENSCHAFT & FORSCHUNG – HORIZONTAL DNA ANIMATION ─── */}
        <div id="dna-animation" className="bg-slate-50/90 rounded-3xl p-5 sm:p-8 border border-slate-300 shadow-xl space-y-6">
          {/* Section Header */}
          <div className="text-center space-y-2">
            <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-xs">
              {t("h2focus.scienceBadge", "Wissenschaft & Forschung")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0A1C3A] tracking-tight">
              {t("h2focus.scienceTitle", "H₂ – Im Fokus der Wissenschaft.")}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base font-medium max-w-2xl mx-auto">
              {t("h2focus.scienceText", "Elf miteinander verbundene Themen der molekularen Wasserstoffforschung. Entdecke die Mechanismen, beobachteten Reaktionen und die zugehörigen Publikationen.")}
            </p>
          </div>

          {/* ─── HORIZONTAL DNA HELIX CANVAS (STAYS HORIZONTAL ON ALL DEVICES) ─── */}
          <div
            ref={scrollContainerRef}
            className="w-full overflow-x-auto scrollbar-none py-4 px-2 select-none"
            tabIndex={0}
            aria-label={t("h2focus.dnaAria", "Interaktive DNA Doppelhelix Navigation")}
          >
            <div className="min-w-[880px] md:min-w-full flex justify-center">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto max-w-[1100px] overflow-visible"
              >
                <defs>
                  {/* Front strand metallic 3D blue gradient */}
                  <linearGradient id="dnaBlueStrand" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1B4965" />
                    <stop offset="25%" stopColor="#2C7DA0" />
                    <stop offset="50%" stopColor="#468FA6" />
                    <stop offset="75%" stopColor="#2C7DA0" />
                    <stop offset="100%" stopColor="#1B4965" />
                  </linearGradient>

                  {/* Back strand lighter translucent cyan gradient */}
                  <linearGradient id="dnaLightStrand" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6290A8" />
                    <stop offset="50%" stopColor="#89B4C4" />
                    <stop offset="100%" stopColor="#6290A8" />
                  </linearGradient>

                  {/* Inactive vertical base pair rung gradient */}
                  <linearGradient id="basePairInactive" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#2C7DA0" />
                    <stop offset="50%" stopColor="#468FA6" />
                    <stop offset="100%" stopColor="#2C7DA0" />
                  </linearGradient>

                  {/* Active vertical golden bar highlight gradient */}
                  <linearGradient id="basePairActiveGold" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFF9E0" />
                    <stop offset="20%" stopColor="#FFE566" />
                    <stop offset="50%" stopColor="#E5C158" />
                    <stop offset="80%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#FFF9E0" />
                  </linearGradient>

                  {/* Radial gradient for glowing 3D H2 Orb */}
                  <radialGradient id="h2GoldOrb" cx="35%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="25%" stopColor="#FFF4BC" />
                    <stop offset="55%" stopColor="#F5D77F" />
                    <stop offset="85%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#8A670D" />
                  </radialGradient>

                  {/* Radial gradient for active top/bottom node spheres */}
                  <radialGradient id="nodeActiveGold" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="40%" stopColor="#FFE875" />
                    <stop offset="80%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#7A5608" />
                  </radialGradient>

                  {/* Radial gradient for inactive node spheres */}
                  <radialGradient id="nodeInactiveBlue" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="40%" stopColor="#38BDF8" />
                    <stop offset="80%" stopColor="#0284C7" />
                    <stop offset="100%" stopColor="#0369A1" />
                  </radialGradient>

                  {/* Intense Gold Glow Filter */}
                  <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Back DNA Strand Curve */}
                <path
                  d={dStrand2}
                  fill="none"
                  stroke="url(#dnaLightStrand)"
                  strokeWidth="6"
                  strokeOpacity="0.75"
                  strokeLinecap="round"
                />

                {/* Intermediate Base Pair Rungs across double helix */}
                {intermediateRungs.map((rung, idx) => (
                  <line
                    key={`inter-rung-${idx}`}
                    x1={rung.x}
                    y1={rung.y1}
                    x2={rung.x}
                    y2={rung.y2}
                    stroke="url(#basePairInactive)"
                    strokeWidth="2.5"
                    strokeOpacity="0.5"
                    strokeLinecap="round"
                  />
                ))}

                {/* 11 Main Base Pair Rungs & Interactive Station Markers */}
                {stationCoords.map((st) => {
                  const isActive = st.index === activeIndex;
                  const topic = H2_TOPICS[st.index];
                  const yMin = Math.min(st.yTop, st.yBottom);
                  const yMax = Math.max(st.yTop, st.yBottom);

                  return (
                    <g
                      key={`station-group-${st.index}`}
                      ref={(el) => { stationRefs.current[st.index] = el; }}
                      onClick={() => handleSelectTopic(st.index)}
                      className="cursor-pointer group"
                      role="button"
                      aria-label={t("h2focus.stationAria", "Station {n}: {title}", { n: topic.number, title: t(`h2focus.topics.${topic.id}.title`, topic.title) })}
                    >
                      {/* Hit Target Rect for easy clicking */}
                      <rect
                        x={st.x - 24}
                        y="10"
                        width="48"
                        height="160"
                        fill="transparent"
                      />

                      {/* Active Intense Gold Glow Bar Background */}
                      {isActive && (
                        <line
                          x1={st.x}
                          y1={yMin - 4}
                          x2={st.x}
                          y2={yMax + 4}
                          stroke="#FFE875"
                          strokeWidth="12"
                          strokeOpacity="0.85"
                          filter="url(#goldGlow)"
                        />
                      )}

                      {/* Visible Base Pair Line */}
                      <line
                        x1={st.x}
                        y1={yMin}
                        x2={st.x}
                        y2={yMax}
                        stroke={isActive ? "url(#basePairActiveGold)" : "url(#basePairInactive)"}
                        strokeWidth={isActive ? "6" : "3.5"}
                        strokeOpacity={isActive ? "1" : "0.75"}
                        strokeLinecap="round"
                        style={{ transition: "all 300ms ease-in-out" }}
                      />

                      {/* Top Node Sphere */}
                      <circle
                        cx={st.x}
                        cy={yMin}
                        r={isActive ? "8.5" : "6.5"}
                        fill={isActive ? "url(#nodeActiveGold)" : "url(#nodeInactiveBlue)"}
                        stroke={isActive ? "#FFFFFF" : "#0284C7"}
                        strokeWidth={isActive ? "1.5" : "1"}
                        style={{ transition: "all 300ms ease-in-out" }}
                      />

                      {/* Bottom Node Sphere */}
                      <circle
                        cx={st.x}
                        cy={yMax}
                        r={isActive ? "8.5" : "6.5"}
                        fill={isActive ? "url(#nodeActiveGold)" : "url(#nodeInactiveBlue)"}
                        stroke={isActive ? "#FFFFFF" : "#0284C7"}
                        strokeWidth={isActive ? "1.5" : "1"}
                        style={{ transition: "all 300ms ease-in-out" }}
                      />

                      {/* Station Number Label (1 to 11) directly below DNA */}
                      <g>
                        {isActive && (
                          <circle
                            cx={st.x}
                            cy="148"
                            r="13"
                            fill="#F5D77F"
                            fillOpacity="0.25"
                          />
                        )}
                        <text
                          x={st.x}
                          y="152"
                          textAnchor="middle"
                          fill={isActive ? "#B58919" : "#0A1C3A"}
                          fontSize={isActive ? "15" : "14"}
                          fontWeight={isActive ? "900" : "700"}
                          fontFamily="sans-serif"
                          className="transition-colors duration-200 group-hover:fill-[#B58919]"
                        >
                          {st.index + 1}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {/* Front DNA Strand Curve */}
                <path
                  d={dStrand1}
                  fill="none"
                  stroke="url(#dnaBlueStrand)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                {/* Glowing Golden H2 Sphere (glides smoothly along X to selected station) */}
                <g
                  style={{
                    transform: `translate(${activeX}px, ${centerY}px)`,
                    transition: "transform 400ms cubic-bezier(0.25, 1, 0.5, 1)",
                  }}
                  filter="url(#goldGlow)"
                >
                  {/* Outer pulsating aura */}
                  <circle cx="0" cy="0" r="26" fill="#F5D77F" fillOpacity="0.3" className="animate-pulse" />
                  <circle cx="0" cy="0" r="20" fill="#E5C158" fillOpacity="0.4" />

                  {/* Solid 3D Gradient Orb */}
                  <circle cx="0" cy="0" r="15" fill="url(#h2GoldOrb)" stroke="#FFFFFF" strokeWidth="1.8" />

                  {/* "H₂" Text Label inside golden orb */}
                  <text
                    x="0"
                    y="4.5"
                    textAnchor="middle"
                    fill="#0A1C3A"
                    fontSize="12"
                    fontWeight="900"
                    fontFamily="sans-serif"
                  >
                    H₂
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* ─── SHARED INFORMATION BOX (DIRECTLY BELOW THE DNA) ─── */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-300 shadow-xl space-y-4">
            {/* Top Badge & Subterm */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-black tracking-wider uppercase text-[#0A1C3A] bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
                {t("h2focus.functionsBadge", "11 FUNKTIONEN")}
              </span>
              <span className="text-xs sm:text-sm text-slate-500 font-bold tracking-wide">
                {t(`h2focus.topics.${activeTopic.id}.subterm`, activeTopic.subterm)}
              </span>
            </div>

            {/* Function Headline: 24–28 px */}
            <h3 className="text-2xl sm:text-[28px] font-black text-[#0A1C3A] tracking-tight leading-snug">
              {t(`h2focus.topics.${activeTopic.id}.headline`, activeTopic.headline)}
            </h3>

            {/* Description Text: 17–18 px */}
            <div className="space-y-3 text-[17px] sm:text-[18px] text-slate-800 font-medium leading-relaxed">
              <p>
                {t(`h2focus.topics.${activeTopic.id}.mechanism`, activeTopic.mechanism)}
              </p>
              <p className="text-slate-700">
                <strong className="font-bold text-[#0A1C3A]">{t("h2focus.significanceLabel", "Biologische Bedeutung:")}</strong>{" "}
                {t(`h2focus.topics.${activeTopic.id}.significance`, activeTopic.significance)}
              </p>
            </div>

            {/* Biological Model Identification & Original Publication Link: 14–15 px */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-slate-500 font-medium">
                <span className="font-semibold text-slate-700">{t("h2focus.modelLabel", "Dokumentiertes Modell:")}</span>{" "}
                {t(`h2focus.topics.${activeTopic.id}.model`, activeTopic.model)}
              </div>

              <a
                href={activeTopic.publication.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] sm:text-[15px] font-bold text-[#0A1C3A] hover:text-sky-600 transition group"
              >
                <span>{t("h2focus.originalPublication", "Original-Publikation:")} {activeTopic.publication.citation}</span>
                <ExternalLink className="w-4 h-4 text-sky-600 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* ─── CONTROLS: PREVIOUS, PLAY/PAUSE, COUNTER, NEXT ─── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="inline-flex items-center gap-3 bg-white border border-slate-300 rounded-full px-4 py-2 shadow-sm">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t("h2focus.prev", "Vorheriges Thema")}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#0A1C3A] hover:bg-slate-100 transition cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? t("h2focus.pause", "Pause") : t("h2focus.play", "Play")}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#B58919] hover:bg-amber-50 transition cursor-pointer"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>

              <span className="text-sm font-bold text-[#0A1C3A] px-2 tracking-wider">
                {t("h2focus.stationCounter", "Station {n} / 11", { n: activeTopic.number })}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label={t("h2focus.next", "Nächstes Thema")}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#0A1C3A] hover:bg-slate-100 transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 inline-block" />
              <span>{t("h2focus.autoplayNote", "Automatische Wiedergabe: 5,5 Sekunden Lesedauer pro Station")}</span>
            </div>
          </div>

          {/* ─── MANDATORY DISCLAIMER & EXPLANATORY NOTE ─── */}
          <div className="pt-4 border-t border-slate-200/80 space-y-2 text-center text-xs text-slate-500 font-medium leading-relaxed">
            <p className="font-semibold text-slate-600">
              {t("h2focus.disclaimer", "Diese Animation dient ausschließlich der Veranschaulichung.")}
            </p>
            <p className="max-w-3xl mx-auto flex items-center justify-center gap-1.5">
              <Info className="w-4 h-4 text-slate-400 shrink-0 inline-block" />
              <span>
                {t("h2focus.dnaNote", "Hinweis: Die DNA-Doppelhelix stellt ein symbolisches Navigationselement dar. Molekularer Wasserstoff bindet nicht direkt an die DNA, sondern entfaltet seine beobachteten Effekte über zelluläre Signalwege und Redoxprozesse.")}
              </span>
            </p>
          </div>
        </div>

        {/* ─── BUCHEMPFOHLEN / LITERATUR ─── */}
        <div id="weiterfuehrende-literatur" className="bg-white text-[#0A1C3A] rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span className="text-[#0A1C3A] text-[11px] font-extrabold tracking-widest uppercase bg-sky-100 px-3 py-1 rounded-full border border-sky-300 inline-block mb-1.5">
                {t("h2focus.bookBadge", "Buchempfehlung")}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0A1C3A]">
                {t("h2focus.bookSectionTitle", "Weiterführende Literatur")}
              </h3>
            </div>
            <p className="text-xs text-slate-500 sm:max-w-xs">
              {t("h2focus.bookSectionText", "Wissenschaftlich fundierte Lektüre über die Wirkweise und Anwendungsfelder von molekularem Wasserstoff.")}
            </p>
          </div>

          <div className="bg-[#f8fafc] rounded-2xl p-5 border border-slate-200 flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
            <div className="shrink-0 flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400/20 to-blue-600/20 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300" />
                <img
                  src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1795659130409-bbngba3h.avif"
                  alt="Praxisbuch molekularer Wasserstoff - Brigitte Hamann (Kopp Verlag)"
                  className="relative w-28 sm:w-36 h-auto max-h-[220px] object-contain rounded-lg shadow-md border border-slate-200 group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>

            <div className="flex-1 space-y-4 text-center md:text-left">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[11px] font-bold">
                  <span className="bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full border border-sky-200">
                    {t("h2focus.bookAuthor", "Autorin: Brigitte Hamann")}
                  </span>
                  <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full border border-slate-200">
                    Kopp Verlag
                  </span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#0A1C3A]">
                  Praxisbuch molekularer Wasserstoff
                </h4>
                <p className="text-xs font-semibold text-sky-600 italic">
                  Die natürliche Medizin der Zukunft
                </p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">
                {t("h2focus.bookTextBefore", "Für alle, die tiefer in die Welt des molekularen Wasserstoffs eintauchen möchten, empfehlen wir das Praxisbuch molekularer Wasserstoff von ")}<strong>Brigitte Hamann</strong>{t("h2focus.bookTextAfter", ". Das Werk erläutert verständlich und wissenschaftlich fundiert, wie gelöster molekularer Wasserstoff als Jungbrunnen für die Zellen wirkt, oxidativen Stress abwendet und die Mitochondrienfunktion belebt.")}
              </p>

              <div className="flex flex-wrap gap-2 text-[11px] text-slate-700 pt-1 justify-center md:justify-start">
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("h2focus.bookChip1", "Biochemische Wirkmechanismen")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("h2focus.bookChip2", "Zelluläre Entgiftung & Vitalität")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-lg border border-slate-200 shadow-2xs">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>{t("h2focus.bookChip3", "Wissen für Praxis & Alltag")}</span>
                </span>
              </div>

              <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href="https://shop.fontes-vitae.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0A1C3A] hover:bg-[#12284c] text-white font-bold uppercase text-xs tracking-wider py-2.5 px-6 rounded-xl shadow-md transition duration-200 w-full sm:w-auto"
                >
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>{t("h2focus.orderNow", "Jetzt bestellen")}</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-0.5 opacity-80" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
