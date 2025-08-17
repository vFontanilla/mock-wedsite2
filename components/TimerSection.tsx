"use client";
import { useEffect, useMemo, useState } from "react";
import { Great_Vibes } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
});

type TL = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

export default function TimerSection() {
  const target = useMemo(() => new Date("2026-08-25T15:00:00"), []);

  const calc = (): TL => {
    const now = Date.now();
    const diff = target.getTime() - now;
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff / 3600000) % 24);
    const minutes = Math.floor((diff / 60000) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds, done: false };
  };

  const [t, setT] = useState<TL>(calc());
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, [target]);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section
      className={`relative w-full flex items-center justify-center py-3 md:py-8
 ${greatVibes.variable} bg-[#471423]`}
      aria-label="Wedding Countdown"
    >
      <div className="max-w-4xl w-full text-center">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-[var(--font-great-vibes)] text-[#7b5e2a] drop-shadow-lg">
          Counting down to our special day
        </h2>

        {/* Timer Card (keeps 4-up layout at ALL breakpoints; scales on small screens) */}
        <div
          className="
            mt-6 sm:mt-8 inline-block
            rounded-2xl border border-[#d4c19c]/50 bg-[#f7e7ce]
            shadow-[0_8px_40px_-10px_rgba(0,0,0,0.3)]
            px-4 sm:px-6 md:px-8 py-4 sm:py-6
            transform-gpu will-change-transform
            scale-[0.80] xs:scale-90 sm:scale-95 md:scale-100
            origin-top
          "
          // If you don't have an 'xs' breakpoint, Tailwind will ignore it. That's fine.
        >
          {!t.done ? (
            <div
              className="
                grid grid-cols-4 gap-3 sm:gap-4 md:gap-6
                items-stretch
                text-white select-none
              "
              role="timer"
              aria-live="polite"
            >
              <TimeBlock value={t.days} label="Days" />
              <TimeBlock value={t.hours} label="Hours" />
              <TimeBlock value={t.minutes} label="Minutes" />
              <TimeBlock value={t.seconds} label="Seconds" />
            </div>
          ) : (
            <div className="text-[#7b5e2a]">
              <p className="text-2xl sm:text-3xl font-bold">It’s today! 💍</p>
              <p className="mt-2 text-[#7b5e2a]/80">See you at the celebration.</p>
            </div>
          )}
        </div>

        {/* Venue line */}
        {!t.done && (
          <p className="sm:mt-0 lg:mt-6 text-base sm:text-lg text-[#7b5e2a] font-[var(--font-great-vibes)]">
            August 25, 2026 • 3:00 PM • Nature's Village, Talisay City
          </p>
        )}
      </div>
    </section>
  );

  function TimeBlock({ value, label }: { value: number; label: string }) {
    return (
      <div className="flex flex-col items-center justify-center">
        <div
          className="
            w-[4.5rem] sm:w-[5.25rem] md:w-[6rem]
            rounded-xl bg-[#7b5e2a]/85 border border-white/20 shadow-inner
            px-3 sm:px-4 py-3
          "
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold leading-none tabular-nums drop-shadow-md">
            {pad(value)}
          </div>
        </div>
        <span className="mt-2 text-sm sm:text-base text-[#7b5e2a] font-[var(--font-great-vibes)]">
          {label}
        </span>
      </div>
    );
  }
}
