"use client";

import { useRef, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Dribbble, Facebook, Github, Globe, Instagram, Linkedin, Mail, Twitter, Youtube, Menu, X, ShoppingCart, type LucideIcon } from "lucide-react";
import { socialName, type SocialPlatform } from "@/components/shared/socialPlatforms";
import useMenuDialog from "@/components/kit/useMenuDialog";
import HeaderSearch from "@/components/search/HeaderSearch";
import LanguageSelector from "@/components/navbars/LanguageSelector";
import Media from "@/components/kit/Media";
import { useLanguage } from "@/context/LanguageContext";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };
type Social = { platform: SocialPlatform; href: string };

type NavbarPillLinksProps = {
  brand?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  socials?: Social[];
  menuText?: string;
  closeText?: string;
};

const socialIcons: Partial<Record<SocialPlatform, LucideIcon>> = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  youtube: Youtube,
  x: Twitter,
  github: Github,
  dribbble: Dribbble,
  email: Mail,
};

const EASE = [0.19, 1, 0.22, 1] as const;

export default function NavbarPillLinks({
  navItems = [
    { name: "H2 Wasser", href: "/#top" },
    { name: "Säfte", href: "/saefte" },
    { name: "Über H₂", href: "/wissenschaft#ueber-h2" },
    { name: "News & Studien", href: "/wissenschaft" },
    { name: "Über uns", href: "/ueber-uns" },
    { name: "Feedback & FAQ", href: "/feedback-faq" },
    { name: "Kontakt", href: "/kontakt" },
  ],
  primaryButton = { text: "Zum Shop", href: "https://shop.fontes-vitae.com" },
  socials = [],
  menuText,
}: NavbarPillLinksProps) {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const shift = useMotionValue(0);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  const location = useLocation();

  useMenuDialog(open, panelRef, () => setOpen(false));

  useMotionValueEvent(scrollY, "change", (value) => {
    setIsScrolled(value > 40);
    const previous = scrollY.getPrevious() ?? 0;
    const hide = !open && value > 120 && value > previous;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(shift, hide ? -160 : 0, { duration: reduce ? 0 : 0.6, ease: EASE });
  });

  const isSaeftePage = location.pathname === "/saefte";

  const isItemActive = (href: string) => {
    const p = location.pathname;
    const h = location.hash;
    if (href === "/saefte") return p === "/saefte";
    if (href === "/ueber-uns") return p === "/ueber-uns";
    if (href === "/feedback-faq") return p === "/feedback-faq";
    if (href === "/kontakt") return p === "/kontakt";
    if (href === "/wissenschaft#ueber-h2") return p === "/wissenschaft" && h === "#ueber-h2";
    if (href === "/wissenschaft") return p.startsWith("/wissenschaft") && h !== "#ueber-h2";
    if (href === "/#vergleich") return p === "/" && h === "#vergleich";
    if (href === "/#top" || href === "/") return p === "/" && (!h || h === "#top");
    return false;
  };

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href.startsWith("http")) return;

    if (href.includes("#")) {
      e.preventDefault();
      const parts = href.split("#");
      const targetPath = parts[0] || "/";
      const targetHash = parts[1] || "";
      const currentPath = location.pathname;

      if (currentPath === targetPath) {
        window.history.pushState(null, "", href);
        if (targetHash === "top" || !targetHash) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const elem = document.getElementById(targetHash);
          if (elem) {
            elem.scrollIntoView({ behavior: "smooth" });
          }
        }
      } else {
        navigate(href);
        setTimeout(() => {
          if (targetHash === "top" || !targetHash) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            const elem = document.getElementById(targetHash);
            if (elem) {
              elem.scrollIntoView({ behavior: "smooth" });
            }
          }
        }, 150);
      }
    } else {
      e.preventDefault();
      navigate(href);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getItemClasses = (item: NavItem) => {
    const active = isItemActive(item.href);

    if (isSaeftePage) {
      if (active) {
        return "bg-[#C2410C] text-white border-2 border-amber-300 shadow-md font-black scale-[1.02]";
      }
      return "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold border border-orange-400/30 shadow-xs";
    }

    // Blue Navigation states:
    if (active) {
      // Aktiv / Ausgewählt: Dunkelblau mit hellblauer Umrandung und weißer Schrift (ohne Neon-Leuchteffekt)
      return "bg-[#0A1C3A] text-white border-2 border-sky-400 font-black shadow-sm scale-[1.02]";
    }

    if (isScrolled) {
      // Beim Scrollen: Dunkelblau, weiße Schrift, bei Hover hellblaue Umrandung
      return "bg-[#0A1C3A] text-white border border-slate-700 font-bold hover:border-sky-400 hover:border-2 transition-all shadow-xs";
    }

    // Standard (Seitenanfang): Heller Button mit dunkelblauer Schrift, bei Hover Farbwechsel zu Dunkelblau mit hellblauer Umrandung und weißer Schrift
    return "bg-white/90 backdrop-blur-md text-[#0A1C3A] border border-slate-200/90 font-bold hover:bg-[#0A1C3A] hover:text-white hover:border-sky-400 hover:border-2 transition-all shadow-xs";
  };

  return (
    <>
      <motion.nav
        aria-label={t("navbar.mainLabel", "Main")}
        style={{ y: shift }}
        className="fixed inset-x-0 top-0 z-50 px-[var(--gutter)] py-2 sm:py-3 lg:py-3.5 font-sans"
      >
        <div className="flex items-center justify-between gap-[0.5rem] sm:gap-[1rem] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:min-h-[80px]">
          
          {/* Left: Brand Logo & Social Icons */}
          <div className="flex min-w-0 items-center gap-[0.75rem]">
            <Link
              to="/"
              className="min-w-0 flex items-center p-0 transition opacity-95 hover:opacity-100 bg-transparent border-0 shadow-none min-h-[44px]"
            >
              <Media
                src="https://storage.googleapis.com/webild/users/user_3MCHHj0ceq4NzsDGHLJ25O0JAmT/uploaded-1797420843314-6ty82xzz.png"
                alt={t("navbar.logoAlt", "FONTES VITAE Logo")}
                className="h-10 sm:h-11 lg:h-12 w-auto object-contain filter drop-shadow-md"
              />
            </Link>

            {socials.length > 0 && (
              <div className="hidden items-center gap-[0.3rem] lg:flex">
                {socials.map((social, i) => {
                  const Icon = socialIcons[social.platform] ?? Globe;
                  return (
                    <motion.a
                      key={`${i}-${social.href}`}
                      href={social.href}
                      aria-label={socialName(social.platform)}
                      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.3 + i * 0.08 }}
                      className={`flex h-[44px] w-[44px] min-h-[44px] items-center justify-center rounded-full transition-colors duration-300 shadow-xs ${
                        isSaeftePage
                          ? "bg-white/90 backdrop-blur-md text-[#0A1C3A] border border-amber-300/40 hover:bg-white"
                          : "bg-white/80 backdrop-blur-md text-[#0A1C3A] border border-amber-900/10 hover:bg-white"
                      }`}
                    >
                      <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.8} />
                    </motion.a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Center: Main Navigation Pills */}
          {navItems.length > 0 && (
            <ul className="hidden items-center justify-center mx-auto gap-[0.4rem] sm:gap-[0.5rem] lg:flex">
              {navItems.map((item, i) => (
                <motion.li
                  key={`${i}-${item.href}`}
                  initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.3 + i * 0.08 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(item.href, e)}
                    className={`flex h-[44px] min-h-[44px] items-center rounded-xl px-4 font-sans text-base leading-none tracking-tight transition-all ${getItemClasses(
                      item
                    )}`}
                  >
                    <p className="whitespace-nowrap text-base">{item.name}</p>
                  </a>
                </motion.li>
              ))}
              <motion.li
                key="lang-selector-desktop-nav"
                initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.3 + navItems.length * 0.08 }}
                className="ml-1"
              >
                <LanguageSelector />
              </motion.li>
            </ul>
          )}

          {/* Right: Search, Shop Button & Mobile Menu Button */}
          <div className="flex shrink-0 items-center justify-end gap-[0.4rem]">
            {/* Header Search */}
            <HeaderSearch />

            {/* Language Selector for mobile/tablet bar header */}
            <div className="hidden sm:block lg:hidden">
              <LanguageSelector />
            </div>

            {/* Shop Cart Icon Button */}
            {primaryButton && (
              <div className="hidden sm:block">
                {primaryButton.href.startsWith("http") ? (
                  <a
                    href={primaryButton.href}
                    title={t("navbar.shop", "Shop")}
                    aria-label={t("navbar.shop", "Shop")}
                    className="flex h-[44px] w-[44px] min-h-[44px] items-center justify-center rounded-xl bg-[#061226] text-amber-300 hover:bg-[#030914] hover:text-amber-200 border border-amber-400/50 shadow-xs transition active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5 text-amber-300" />
                  </a>
                ) : (
                  <Link
                    to={primaryButton.href}
                    title={t("navbar.shop", "Shop")}
                    aria-label={t("navbar.shop", "Shop")}
                    className="flex h-[44px] w-[44px] min-h-[44px] items-center justify-center rounded-xl bg-[#061226] text-amber-300 hover:bg-[#030914] hover:text-amber-200 border border-amber-400/50 shadow-xs transition active:scale-95"
                  >
                    <ShoppingCart className="w-5 h-5 text-amber-300" />
                  </Link>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className={`flex lg:hidden h-[44px] w-[44px] min-h-[44px] items-center justify-center rounded-xl transition shadow-xs active:scale-95 ${
                isSaeftePage
                  ? "bg-[#EA580C] text-white border border-orange-400/40 hover:bg-[#C2410C]"
                  : "bg-[#0A1C3A] text-white border border-sky-400/40 hover:bg-[#12284c]"
              }`}
              aria-label={open ? t("navbar.closeMenu", "Menü schließen") : t("navbar.openMenu", "Menü öffnen")}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="sheet"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText ?? t("navbar.menu", "Menü")}
            initial={reduce ? { opacity: 0 } : { y: "-100%" }}
            animate={reduce ? { opacity: 1 } : { y: "0%" }}
            exit={reduce ? { opacity: 0 } : { y: "-100%" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="fixed inset-x-0 top-0 z-[45] flex h-svh flex-col bg-slate-950/95 backdrop-blur-md px-[var(--gutter)] pb-[2.5rem] pt-[clamp(6.5rem,20vw,8rem)] text-white lg:hidden font-sans overflow-y-auto"
          >
            <ul className="flex flex-col gap-[0.75rem]">
              {navItems.map((item, i) => {
                const active = isItemActive(item.href);
                return (
                  <li key={`${i}-${item.href}`}>
                    <motion.a
                      href={item.href}
                      onClick={(e) => {
                        setOpen(false);
                        handleNavClick(item.href, e);
                      }}
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.06 }}
                      className={`flex items-center justify-between font-extrabold text-base uppercase px-5 py-3.5 rounded-xl transition-all ${
                        isSaeftePage
                          ? active
                            ? "bg-[#C2410C] text-white border-2 border-amber-300 shadow-md font-black"
                            : "bg-gradient-to-r from-orange-500 to-amber-500 text-white border border-orange-400/30"
                          : active
                          ? "bg-[#0A1C3A] text-white border-2 border-sky-400 font-black shadow-sm"
                          : "bg-[#0A1C3A] text-white border border-slate-700 hover:bg-[#12284c]"
                      }`}
                    >
                      <span>{item.name}</span>
                    </motion.a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-sky-400">{t("navbar.language", "Sprache / Language")}</span>
              <LanguageSelector compact />
            </div>

            {socials.length > 0 && (
              <div className="mt-auto flex items-center gap-[0.4rem] pt-6">
                {socials.map((social, i) => {
                  const Icon = socialIcons[social.platform] ?? Globe;
                  return (
                    <a
                      key={`${i}-${social.href}`}
                      href={social.href}
                      aria-label={socialName(social.platform)}
                      className="flex size-[3rem] items-center justify-center rounded-full bg-white/10 text-white border border-white/20"
                    >
                      <Icon aria-hidden="true" className="size-[1.1rem]" strokeWidth={1.8} />
                    </a>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
