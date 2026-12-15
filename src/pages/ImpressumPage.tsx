import { Building2, Mail, Users, ShieldCheck, Landmark } from "lucide-react";

export default function ImpressumPage() {
  return (
    <div className="py-10 sm:py-14 bg-transparent min-h-svh font-sans text-[#0A1C3A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        
        {/* Header Section */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <span className="text-[#0A1C3A] text-xs font-extrabold tracking-widest uppercase bg-white px-4 py-1.5 rounded-full inline-block border border-slate-300 shadow-sm">
            Rechtliche Angaben
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-[#0A1C3A]">
            Impressum
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            Angaben gemäß § 5 DDG (vormals TMG) und Ansprechpartner der FONTES VITAE Website.
          </p>
        </div>

        {/* Legal Details Container */}
        <div className="space-y-6">
          
          {/* Company Identification & Owner */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-4">
            <div className="flex items-center gap-3 text-[#0A1C3A]">
              <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">
                Angaben gemäß § 5 DDG
              </h2>
            </div>
            <div className="text-sm sm:text-base text-slate-700 leading-relaxed space-y-1.5 border-t border-slate-200 pt-4 font-semibold">
              <p className="text-lg text-[#0A1C3A] font-black tracking-wide">FONTES VITAE</p>
              <p className="text-slate-600 font-medium">Division H2 Wasser</p>
              <p className="pt-2 text-[#0A1C3A] font-extrabold">Inhaberin: Iwona Török</p>
              <div className="pt-1 text-slate-700 font-medium space-y-0.5">
                <p>Industriestraße 23 A</p>
                <p>61449 Steinbach (Taunus)</p>
                <p>Deutschland</p>
              </div>
            </div>
          </div>

          {/* Direct Contact & Tax Numbers */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-4">
            <div className="flex items-center gap-3 text-[#0A1C3A]">
              <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">
                Kontakt &amp; Steuerdaten
              </h2>
            </div>
            <div className="text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-200 pt-4 space-y-2.5 font-semibold">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-32 shrink-0">E-Mail:</span>
                <a href="mailto:toeroek.i@fontes-vitae.com" className="text-[#0A1C3A] hover:underline font-extrabold break-all sm:break-normal">
                  toeroek.i@fontes-vitae.com
                </a>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-32 shrink-0">USt-IdNr.:</span>
                <span className="text-[#0A1C3A] font-bold">DE336985717</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-32 shrink-0">Steuernummer:</span>
                <span className="text-[#0A1C3A] font-bold">0387532247</span>
              </div>
            </div>
          </div>

          {/* Ansprechpartner */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-4">
            <div className="flex items-center gap-3 text-[#0A1C3A]">
              <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">
                Ansprechpartner
              </h2>
            </div>
            <div className="border-t border-slate-200 pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <p className="font-extrabold text-[#0A1C3A] text-base">Sebastian Behlke – Website &amp; Media Gestaltung</p>
                <p className="text-xs sm:text-sm pt-1">
                  <span className="text-slate-500 font-semibold">E-Mail: </span>
                  <a href="mailto:behlke@fontes-vitae.com" className="text-[#0A1C3A] font-bold hover:underline break-all">
                    behlke@fontes-vitae.com
                  </a>
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <p className="font-extrabold text-[#0A1C3A] text-base">Miroslav Török – Operativer Bereich/Logistik</p>
                <p className="text-xs sm:text-sm pt-1">
                  <span className="text-slate-500 font-semibold">E-Mail: </span>
                  <a href="mailto:toeroek.m@fontes-vitae.com" className="text-[#0A1C3A] font-bold hover:underline break-all">
                    toeroek.m@fontes-vitae.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Bankverbindung */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-4">
            <div className="flex items-center gap-3 text-[#0A1C3A]">
              <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">
                Bankverbindung
              </h2>
            </div>
            <div className="text-sm sm:text-base text-slate-700 leading-relaxed border-t border-slate-200 pt-4 space-y-2.5 font-semibold">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-36 shrink-0">Kontoinhaberin:</span>
                <span className="text-[#0A1C3A] font-bold">Iwona Anna Török</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-36 shrink-0">IBAN:</span>
                <span className="text-[#0A1C3A] font-bold font-mono text-base tracking-wide select-all">DE38 5087 0393 0520 6750 10</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                <span className="text-slate-500 uppercase text-xs font-extrabold w-36 shrink-0">BIC:</span>
                <span className="text-[#0A1C3A] font-bold font-mono tracking-wide select-all">DEUTDEFFS26</span>
              </div>
            </div>
          </div>

          {/* Dispute Resolution */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-4">
            <div className="flex items-center gap-3 text-[#0A1C3A]">
              <div className="w-10 h-10 rounded-xl bg-[#0A1C3A] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">
                Verbraucherstreitbeilegung &amp; OS-Plattform
              </h2>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200 pt-4 space-y-2 font-medium">
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit, die Sie unter{" "}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0A1C3A] font-bold underline hover:text-sky-700"
                >
                  https://ec.europa.eu/consumers/odr
                </a>{" "}
                finden.
              </p>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          </div>

          {/* Legal Liability & Copyright Disclaimer */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-300 shadow-md space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
            <div>
              <h3 className="text-base font-black uppercase text-[#0A1C3A] mb-2">Haftung für Inhalte</h3>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG / § 5 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-base font-black uppercase text-[#0A1C3A] mb-2">Haftung für Links</h3>
              <p>
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-base font-black uppercase text-[#0A1C3A] mb-2">Urheberrecht</h3>
              <p>
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
