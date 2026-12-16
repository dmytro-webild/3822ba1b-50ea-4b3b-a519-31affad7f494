import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { X, Shield, FileText, Scale, RotateCcw } from "lucide-react";

export default function LegalModal() {
  const { activeLegalModal, closeLegalModal } = useCart();
  const { t, language } = useLanguage();

  if (!activeLegalModal) return null;

  const titles = {
    impressum: t("legal.title.impressum", "Impressum"),
    datenschutz: t("legal.title.datenschutz", "Datenschutzerklärung"),
    agb: t("legal.title.agb", "Allgemeine Geschäftsbedingungen (AGB)"),
    widerruf: t("legal.title.widerruf", "Widerrufsbelehrung"),
  };

  const icons = {
    impressum: Scale,
    datenschutz: Shield,
    agb: FileText,
    widerruf: RotateCcw,
  };

  const Icon = icons[activeLegalModal];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/75 backdrop-blur-sm transition-opacity"
        onClick={closeLegalModal}
      />

      <div className="relative bg-[#e5e9ec] w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-300 overflow-hidden text-[#081427]">
        {/* Header */}
        <div className="bg-[#0A1C3A] text-white p-6 flex items-center justify-between border-b border-slate-300">
          <div className="flex items-center gap-3">
            <Icon className="w-6 h-6 text-slate-200" />
            <div>
              <span className="text-slate-300 text-xs font-extrabold uppercase tracking-widest block">{t("legal.header", "Rechtliche Hinweise")}</span>
              <h2 className="text-2xl font-bold uppercase tracking-tight">{titles[activeLegalModal]}</h2>
            </div>
          </div>
          <button
            onClick={closeLegalModal}
            className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-[#12284c] transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-700 leading-relaxed">
          {language !== "de" && (
            <p className="bg-amber-50 border border-amber-200 text-amber-900 font-semibold p-3 rounded-xl">
              {t("legal.binding", "Diese Übersetzung dient nur der Information. Rechtlich verbindlich ist die deutsche Fassung.")}
            </p>
          )}

          {activeLegalModal === "impressum" && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-1.5">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.impressum.heading", "Angaben gemäß § 5 DDG")}</h3>
                <p className="font-black text-[#0A1C3A] text-base">FONTES VITAE</p>
                <p className="text-xs font-semibold text-slate-600">Division H2 Wasser</p>
                <p className="font-bold text-[#0A1C3A] pt-1">{t("legal.impressum.owner", "Inhaberin: Iwona Török")}</p>
                <div className="text-slate-700 space-y-0.5 pt-1">
                  <p>Industriestraße 23 A</p>
                  <p>61449 Steinbach (Taunus)</p>
                  <p>Deutschland</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.impressum.contactTax", "Kontakt & Steuerdaten")}</h3>
                <p><span className="font-bold text-slate-600">{t("legal.impressum.email", "E-Mail:")}</span> <a href="mailto:toeroek.i@fontes-vitae.com" className="text-[#0A1C3A] font-bold hover:underline">toeroek.i@fontes-vitae.com</a></p>
                <p><span className="font-bold text-slate-600">{t("legal.impressum.vatId", "USt-IdNr.:")}</span> DE336985717</p>
                <p><span className="font-bold text-slate-600">{t("legal.impressum.taxNumber", "Steuernummer:")}</span> 0387532247</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.impressum.contacts", "Ansprechpartner")}</h3>
                <div className="space-y-2">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <p className="font-bold text-[#0A1C3A]">{t("legal.impressum.behlke", "Sebastian Behlke – Website & Media Gestaltung")}</p>
                    <p className="pt-0.5"><span className="font-medium text-slate-600">{t("legal.impressum.email", "E-Mail:")}</span> <a href="mailto:behlke@fontes-vitae.com" className="text-[#0A1C3A] font-bold hover:underline">behlke@fontes-vitae.com</a></p>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                    <p className="font-bold text-[#0A1C3A]">{t("legal.impressum.toeroek", "Miroslav Török – Operativer Bereich/Logistik")}</p>
                    <p className="pt-0.5"><span className="font-medium text-slate-600">{t("legal.impressum.email", "E-Mail:")}</span> <a href="mailto:toeroek.m@fontes-vitae.com" className="text-[#0A1C3A] font-bold hover:underline">toeroek.m@fontes-vitae.com</a></p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.impressum.bank", "Bankverbindung")}</h3>
                <p><span className="font-bold text-slate-600">{t("legal.impressum.accountHolder", "Kontoinhaberin:")}</span> <span className="font-bold text-[#0A1C3A]">Iwona Anna Török</span></p>
                <p><span className="font-bold text-slate-600">IBAN:</span> <span className="font-bold font-mono text-[#0A1C3A] select-all">DE38 5087 0393 0520 6750 10</span></p>
                <p><span className="font-bold text-slate-600">BIC:</span> <span className="font-bold font-mono text-[#0A1C3A] select-all">DEUTDEFFS26</span></p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.impressum.dispute", "Streitschlichtung")}</h3>
                <p>
                  {t("legal.impressum.disputeText", "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.")}
                </p>
              </div>
            </div>
          )}

          {activeLegalModal === "datenschutz" && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.privacy.s1.title", "1. Datenschutz auf einen Blick")}</h3>
                <p>
                  {t("legal.privacy.s1.text", "Der Schutz Ihrer persönlichen Daten ist FONTES VITAE ein besonderes Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.privacy.s2.title", "2. Datenerfassung auf unserer Website")}</h3>
                <p>
                  {t("legal.privacy.s2.text", "Ihre Daten werden einerseits dadurch erhoben, dass Sie uns diese mitteilen (z. B. im Kontaktdatenformular oder bei der Shop-Bestellung). Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst (z. B. IP-Adresse, Browser-Typ).")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.privacy.s3.title", "3. Rechte der betroffenen Person")}</h3>
                <p>
                  {t("legal.privacy.s3.text", "Sie haben jederzeit das Recht auf kostenfreie Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung oder Löschung dieser Daten.")}
                </p>
              </div>
            </div>
          )}

          {activeLegalModal === "agb" && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.terms.s1.title", "1. Geltungsbereich")}</h3>
                <p>
                  {t("legal.terms.s1.text", "Für alle Bestellungen über unseren Online-Shop gelten die nachfolgenden Allgemeinen Geschäftsbedingungen von FONTES VITAE (Industriestr. 23 A, 61449 Steinbach Ts.).")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.terms.s2.title", "2. Vertragspartner & Vertragsschluss")}</h3>
                <p>
                  {t("legal.terms.s2.text", "Der Kaufvertrag kommt zustande mit FONTES VITAE. Mit Einstellung der Produkte in den Online-Shop geben wir ein verbindliches Angebot zum Vertragsschluss über diese Artikel ab.")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.terms.s3.title", "3. Preise & Dosenpfand")}</h3>
                <p>
                  {t("legal.terms.s3.text", "Die angegebenen Preise verstehen sich inklusive der gesetzlichen Mehrwertsteuer und inklusive des gesetzlichen Dosenpfands in Höhe von 0,25 € pro Dose.")}
                </p>
              </div>
            </div>
          )}

          {activeLegalModal === "widerruf" && (
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.withdrawal.right.title", "Widerrufsrecht")}</h3>
                <p>
                  {t("legal.withdrawal.right.text", "Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter die Waren in Besitz genommen haben.")}
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-[#0a192f] text-sm">{t("legal.withdrawal.exercise.title", "Ausübung des Widerrufs")}</h3>
                <p>
                  {t("legal.withdrawal.exercise.text", "Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (FONTES VITAE, Industriestr. 23 A, 61449 Steinbach Ts., E-Mail: bestellung@fontes-vitae.com) mittels einer eindeutigen Erklärung über Ihren Entschluss informieren.")}
                </p>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-300 flex justify-end">
            <button
              onClick={closeLegalModal}
              className="bg-[#0A1C3A] text-white px-6 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-[#12284c] transition"
            >
              {t("legal.close", "Schließen")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
