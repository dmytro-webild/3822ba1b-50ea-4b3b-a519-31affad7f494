"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ArrowLeft, ArrowRight } from "lucide-react";

gsap.registerPlugin(CustomEase);

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const wrap = (value: number, size: number) => ((value % size) + size) % size;

export interface TeamMemberItem {
  id: string;
  titlePrefix: string;
  name: string;
  role: string;
  cardIndex: number;
  fullBodyImage?: string;
  imageFocus?: string;
  imageScale?: number;
  imageOffsetY?: string;
}

export interface TeamSpatialCardSliderProps {
  members: TeamMemberItem[];
  onSelectMember: (member: TeamMemberItem) => void;
  t: (key: string, fallback: string, options?: Record<string, string | number>) => string;
}

export function TeamSpatialCardSlider({
  members,
  onSelectMember,
  t,
}: TeamSpatialCardSliderProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = members.length;

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, total).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth || 260;
      const gap = width * 0.12;
      const curve = 28;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.35 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, total);
        if (offset > total / 2) offset -= total;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });

      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, {
        pos: next,
        duration: reduce ? 0 : duration,
        ease: EASE,
        onUpdate: render,
      });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 0.8);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 0.8);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      if ((event.target as HTMLElement).closest("button")) return;

      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };

    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.8);
    };

    const resize = new ResizeObserver(() => {
      measure();
      render();
    });

    measure();
    render();
    if (els[0]) resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      gsap.killTweensOf(state);
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [total]);

  return (
    <div className="relative w-full overflow-x-clip py-4 mb-10">
      {/* 3D Curved Ring Stage */}
      <div
        ref={stageRef}
        data-dragging="false"
        className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] py-6 data-[dragging=true]:cursor-grabbing min-h-[360px] sm:min-h-[400px]"
      >
        {members.map((member, i) => (
          <div
            key={member.id}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            aria-hidden={i !== active}
            className="flex w-[15.5em] sm:w-[17em] flex-col justify-between rounded-2xl bg-amber-50/90 hover:bg-white backdrop-blur-md border border-amber-300/80 shadow-md hover:shadow-xl transition-colors duration-300 p-3.5 will-change-transform [grid-area:1/1] group"
          >
            <div>
              {/* Zoomed upper-body focused portrait frame */}
              <div className="w-full h-48 sm:h-52 overflow-hidden relative rounded-xl bg-amber-100/50 flex items-center justify-center p-2 border border-amber-200/50">
                {member.fullBodyImage ? (
                  <img
                    src={member.fullBodyImage}
                    alt={t("saefte.member.portraitAlt", "{prefix} {name} Portrait", {
                      prefix: member.titlePrefix && t(`saefte.member.${member.id}.prefix`, member.titlePrefix),
                      name: member.name,
                    })}
                    className="w-full h-full object-contain filter drop-shadow-md pointer-events-none transition-transform duration-300 scale-[var(--base-scale)] translate-y-[var(--base-offset-y)] group-hover:scale-[calc(var(--base-scale)*1.06)]"
                    style={
                      {
                        objectPosition: member.imageFocus || "center 8%",
                        transformOrigin: "top center",
                        "--base-scale": member.imageScale || 1.85,
                        "--base-offset-y": member.imageOffsetY || "6%",
                      } as React.CSSProperties
                    }
                    draggable={false}
                  />
                ) : null}
              </div>

              <div className="p-2.5 text-center mt-1">
                <p className="text-[11px] font-bold text-slate-700 leading-none">
                  {member.titlePrefix && t(`saefte.member.${member.id}.prefix`, member.titlePrefix)}
                </p>
                <h3 className="text-base font-black text-[#0A1C3A] mt-0.5">
                  {member.name}
                </h3>
                <p className="text-[11px] font-bold text-amber-900 mt-1 leading-snug">
                  {t(`saefte.member.${member.id}.role`, member.role)}
                </p>
              </div>
            </div>

            <div className="p-1 pt-0 text-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMember(member);
                }}
                className="w-full py-2 px-3 rounded-lg bg-white border border-amber-300 text-amber-950 font-extrabold text-[11px] hover:bg-[#0A1C3A] hover:text-amber-300 hover:border-[#0A1C3A] transition shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{t("saefte.team.viewProfile", "Profil ansehen")}</span>
                <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover:text-amber-300" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls below the ring */}
      <div className="flex items-center justify-center gap-4 mt-2">
        <button
          type="button"
          onClick={() => goRef.current(-1)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white border border-amber-300 text-[#0A1C3A] hover:bg-[#0A1C3A] hover:text-white transition shadow-2xs"
          aria-label="Vorherige Karte"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 px-2">
          {members.map((member, i) => (
            <button
              key={member.id}
              type="button"
              aria-label={member.name}
              aria-current={i === active ? true : undefined}
              onClick={() => goToRef.current(i)}
              className={`cursor-pointer rounded-full transition-all duration-300 ${
                i === active
                  ? "w-6 h-2.5 bg-[#0A1C3A] shadow-xs"
                  : "w-2.5 h-2.5 bg-amber-300 hover:bg-amber-400"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goRef.current(1)}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white border border-amber-300 text-[#0A1C3A] hover:bg-[#0A1C3A] hover:text-white transition shadow-2xs"
          aria-label="Nächste Karte"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
