"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { wedding } from "@/lib/config";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getTime(target: string) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  };
}

export default function Hero() {
  // Starts empty: the page is pre-built, so a time rendered on the server would
  // never match the visitor's clock and React would report a hydration error.
  const [t, setT] = useState<ReturnType<typeof getTime> | null>(null);

  useEffect(() => {
    const tick = () => setT(getTime(wedding.weddingDateTime));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { v: t?.d, l: "Days" },
    { v: t?.h, l: "Hours" },
    { v: t?.m, l: "Min" },
    { v: t?.s, l: "Sec" },
  ];

  const countdown = (
    <div
      className="grid grid-cols-4 w-full max-w-sm md:max-w-md mx-auto md:mx-0 text-center"
      style={{
        // Deep forest green, darker than the site's olive so it reads over the
        // tree; the light glow lifts it off the leaves and branches
        color: "#1c3410",
        textShadow:
          "0 0 3px rgba(251,251,246,0.85), 0 0 10px rgba(251,251,246,0.75), 0 0 22px rgba(251,251,246,0.6)",
      }}
      role="timer"
      aria-live="polite"
      aria-label="Countdown to the wedding"
    >
      {units.map(({ v, l }, i) => (
        <div
          key={l}
          className="min-w-0 relative"
          style={
            i > 0
              ? { borderLeft: "1px solid rgba(28,52,16,0.35)" }
              : undefined
          }
        >
          <span
            className="block font-serif lining-nums tabular-nums leading-none tracking-tight"
            style={{
              fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)",
              fontWeight: 600,
            }}
          >
            {v === undefined ? "--" : pad(v)}
          </span>
          <span
            className="mt-1.5 md:mt-2 block text-[0.62rem] md:text-[0.7rem] tracking-[0.16em] uppercase"
            style={{ fontWeight: 700 }}
          >
            {l}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col overflow-x-hidden"
    >
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <Image
          src={wedding.heroImage}
          alt={`${wedding.groom} & ${wedding.bride}`}
          fill
          className="object-cover object-[center_40%] md:object-[center_35%]"
          priority
          quality={75}
          placeholder="blur"
          blurDataURL={wedding.heroBlur}
          sizes="100vw"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(35,37,28,0.16) 0%, transparent 14%), linear-gradient(90deg, rgba(247,247,242,0.22) 0%, rgba(247,247,242,0.06) 28%, transparent 52%), linear-gradient(180deg, transparent 78%, rgba(247,247,242,0.28) 100%)",
          }}
        />
      </div>

      {/* Invitation block */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-10 md:pt-28 lg:pt-32">
        <div className="max-w-[20rem] md:max-w-xl lg:max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-3 md:mb-5">
            <span
              className="block w-4 md:w-6 h-px shrink-0"
              style={{ background: "var(--blush)" }}
              aria-hidden="true"
            />
            <span
              className="text-[0.58rem] md:text-[0.68rem] tracking-[0.26em] uppercase font-medium"
              style={{
                color: "var(--blush-d)",
                textShadow: "0 1px 8px rgba(251,251,246,0.7)",
              }}
            >
              {wedding.weddingDateDisplay} · {wedding.weddingDay}
            </span>
          </div>

          <h1
            className="font-serif w-fit text-center"
            style={{
              color: "var(--ink-soft)",
              fontWeight: 300,
              textShadow: "0 2px 22px rgba(251,251,246,0.55)",
            }}
          >
            <span
              className="block leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.35rem, 8vw, 6.5rem)" }}
            >
              {wedding.groom}
            </span>
            <span
              className="block font-serif italic leading-none my-0.5 md:my-1"
              style={{
                fontSize: "clamp(1rem, 2.2vw, 1.75rem)",
                color: "var(--blush)",
                fontWeight: 400,
              }}
              aria-hidden="true"
            >
              &amp;
            </span>
            <span
              className="block leading-[0.95] tracking-[-0.02em]"
              style={{ fontSize: "clamp(2.35rem, 8vw, 6.5rem)" }}
            >
              {wedding.bride}
            </span>
          </h1>

          {/* Larger screens: under the names, where it stays clear of the couple */}
          <div className="hidden md:block mt-10">{countdown}</div>
        </div>
      </div>

      <div className="relative z-10 flex-1 min-h-6 sm:min-h-10" aria-hidden="true" />

      {/* CTA — centered on mobile, clear of browser chrome / home indicator */}
      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 pt-4 pb-[max(0.625rem,env(safe-area-inset-bottom,0px))] md:pb-[max(1.5rem,calc(1rem+env(safe-area-inset-bottom,0px)))]"
      >
        {/* Phones: just above the button */}
        <div className="md:hidden mb-4">{countdown}</div>
        <div className="flex justify-center md:justify-start">
          <a
            href="#details"
            className="btn-coral w-full max-w-[17.5rem] sm:w-auto sm:max-w-none"
          >
            View Details
          </a>
        </div>
      </div>

      {/* Scroll cue — absolute so it never pushes or clips the CTA */}
      <div
        className="absolute right-4 sm:right-6 md:right-10 bottom-[max(1.25rem,env(safe-area-inset-bottom,0px))] z-10 hidden sm:flex flex-col items-center gap-2 pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="text-[0.48rem] tracking-[0.26em] uppercase"
          style={{
            color: "var(--ink-mid)",
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            opacity: 0.45,
          }}
        >
          Scroll
        </span>
        <span
          className="block w-px h-7 animate-pulse"
          style={{ background: "var(--blush)", opacity: 0.55 }}
        />
      </div>
    </section>
  );
}
