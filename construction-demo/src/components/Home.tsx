import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import logo from "../assets/images/logo.png";
import heroImg from "../assets/images/heroo.png";

// Set your actual launch date & time here
const TARGET_LAUNCH_DATE = new Date("2026-12-11T18:00:00").getTime();

const Home = () => {
  const [timeLeft, setTimeLeft] = useState(() =>
    Math.max(0, TARGET_LAUNCH_DATE - Date.now())
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = Math.max(0, TARGET_LAUNCH_DATE - Date.now());
      setTimeLeft(remaining);
      if (remaining === 0) clearInterval(timer);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdown = [
    { label: "DAYS", value: Math.floor(timeLeft / 86400000) },
    { label: "HOURS", value: Math.floor((timeLeft / 3600000) % 24) },
    { label: "MINUTES", value: Math.floor((timeLeft / 60000) % 60) },
    { label: "SECONDS", value: Math.floor((timeLeft / 1000) % 60) },
  ];

  return (
    <div className="relative min-h-dvh lg:h-dvh lg:overflow-hidden w-full flex flex-col justify-between bg-[#F4F4F4] text-[#222222] selection:bg-[#C58A0A]/20 overflow-x-hidden">
      {/* Animations */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeDown {
          0% { opacity: 0; transform: translateY(-14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes bgZoomOut {
          0% { opacity: 0; transform: scale(1.06); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes digitTick {
          0% { opacity: 0; transform: translateY(-30%) scale(0.94); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes shimmer {
          0% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(260%) skewX(-20deg); }
        }
        .animate-fade-up {
          opacity: 0;
          animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-fade-down {
          opacity: 0;
          animation: fadeDown 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-bg-zoom {
          animation: bgZoomOut 1.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-digit-tick {
          animation: digitTick 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-fade-up,
          .animate-fade-down,
          .animate-bg-zoom,
          .animate-digit-tick,
          .animate-shimmer {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Full-Bleed Hero Background */}
      <div
        aria-hidden="true"
        className="animate-bg-zoom pointer-events-none absolute inset-0 bg-cover bg-[75%_center] lg:bg-right bg-no-repeat"
        style={{ backgroundImage: `url(${heroImg})` }}
      />

      {/* Responsive Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F5F5]/95 via-[#F5F5F5]/88 to-[#F5F5F5]/80 lg:bg-gradient-to-r lg:from-[#F6F6F6] lg:via-[#F6F6F6]/90 lg:via-45% lg:to-transparent"
      />

      {/* Bottom-Left Architectural Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 sm:h-72 sm:w-72 opacity-30 bg-[linear-gradient(to_right,#999_1px,transparent_1px),linear-gradient(to_bottom,#999_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(circle_at_bottom_left,#000_20%,transparent_75%)]"
      />

      {/* Top-Left Diagonal Gold Ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 z-10 overflow-hidden h-36 w-36 sm:h-48 sm:w-48"
      >
        <div className="absolute -top-12 -left-16 h-40 w-20 sm:h-44 sm:w-24 rotate-[32deg] bg-gradient-to-b from-[#E5A91B] to-[#B67E06] shadow-md" />
        <div className="absolute -top-10 -left-10 h-44 w-6 sm:h-52 sm:w-8 rotate-[32deg] bg-[#C58A0A]/30" />
      </div>

      {/* Bottom-Right Diagonal Gold Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-10 overflow-hidden h-36 w-36 sm:h-40 sm:w-40 hidden sm:block"
      >
        <div className="absolute -bottom-12 -right-12 h-40 w-20 rotate-[32deg] bg-gradient-to-t from-[#D4960D] to-[#F2BC38] opacity-90" />
      </div>

      {/* Navbar */}
      <header className="animate-fade-down relative z-20 w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 lg:px-16 pt-4 md:pt-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-6 md:gap-16 lg:gap-20">
          <a href="/" className="group shrink-0">
            <div className="h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 lg:h-24 lg:w-24 rounded-full bg-white p-1.5 ring-2 ring-[#C58A0A] shadow-md transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
              <img
                src={logo}
                alt="BUILD4K - Your Dedicated Construction Partner"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
          </a>

        
        </div>

        <a
          href="tel:9994747499"
          className="group inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-gradient-to-r from-[#C88D0C] via-[#BA8108] to-[#A67105] border-2 border-white/90 text-white px-4 sm:px-6 md:px-7 py-2 sm:py-2.5 md:py-3 text-xs sm:text-base md:text-lg font-bold shadow-[0_6px_20px_rgba(182,126,6,0.35)] hover:brightness-110 active:scale-95 transition-all duration-300 shrink-0"
        >
          <Phone
            size={16}
            className="sm:w-[18px] sm:h-[18px] fill-white text-white transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="tracking-wide">9994747499</span>
        </a>
      </header>

      {/* Main Content */}
      <main className="relative z-20 flex-1 flex items-center justify-center lg:justify-start w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 lg:px-16 py-8 lg:py-4">
        <div className="w-full max-w-2xl text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Eyebrow */}
          <div
            className="animate-fade-up flex items-center gap-3 mb-2"
            style={{ animationDelay: "100ms" }}
          >
            <span className="h-[2px] w-8 sm:w-12 bg-[#C58A0A]" />
            <span className="text-xs sm:text-base font-semibold tracking-[0.3em] text-[#2B2B2B] uppercase">
              WEBSITE
            </span>
            <span className="h-[2px] w-8 sm:w-12 bg-[#C58A0A]" />
          </div>

          {/* Main Heading */}
          <h1
            className="animate-fade-up font-black uppercase leading-[0.98] tracking-tight"
            style={{ animationDelay: "200ms" }}
          >
            <span className="block text-4xl sm:text-6xl xl:text-[74px] text-[#222222]">
              UNDER
            </span>
            <span className="block text-[32px] sm:text-6xl xl:text-[74px] bg-gradient-to-r from-[#E0A318] via-[#C88D0C] to-[#AD7605] bg-clip-text text-transparent mt-1">
              CONSTRUCTION
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-fade-up mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#333333] font-medium leading-relaxed max-w-md sm:max-w-lg"
            style={{ animationDelay: "320ms" }}
          >
            We&apos;re working hard to bring you something amazing.
            <br className="hidden sm:block" /> Our new website will be live soon!
          </p>

          {/* Countdown Box */}
          <div
            className="animate-fade-up relative mt-10 sm:mt-11 w-full max-w-[540px]"
            style={{ animationDelay: "440ms" }}
          >
            {/* Top Overlapping Ribbon */}
            <div className="absolute -top-4 sm:-top-5 left-1/2 -translate-x-1/2 z-10">
              <div className="relative overflow-hidden rounded-full bg-gradient-to-b from-[#E5A91B] via-[#C98E0C] to-[#A67105] px-6 sm:px-9 py-1.5 sm:py-2 shadow-[0_4px_12px_rgba(182,126,6,0.35)]">
                <div
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 w-10 bg-white/30 blur-[1px]"
                />
                <span className="relative text-[11px] sm:text-sm md:text-base font-extrabold tracking-[0.12em] text-white uppercase whitespace-nowrap">
                  {timeLeft > 0 ? "LAUNCHING IN" : "WE ARE LIVE"}
                </span>
              </div>
            </div>

            {/* White Card with Gold Border */}
            <div className="rounded-2xl bg-white/95 backdrop-blur-sm border-[1.5px] border-[#C58A0A] shadow-[0_12px_35px_rgba(0,0,0,0.08)] pt-7 sm:pt-8 pb-4 sm:pb-5 px-2 sm:px-6">
              <div className="grid grid-cols-4 divide-x divide-neutral-300/90 text-center">
                {countdown.map((item) => {
                  const formatted = String(item.value).padStart(2, "0");
                  return (
                    <div key={item.label} className="px-1 sm:px-3">
                      <div className="overflow-hidden py-0.5">
                        <span
                          key={formatted}
                          className="animate-digit-tick inline-block text-2xl sm:text-4xl md:text-5xl font-black text-[#222222] tabular-nums leading-none"
                        >
                          {formatted}
                        </span>
                      </div>
                      <p className="mt-1.5 sm:mt-2 text-[9px] sm:text-xs font-semibold tracking-wider text-neutral-600 uppercase">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact Us CTA */}
            <div
              className="animate-fade-up mt-6 flex justify-center"
              style={{ animationDelay: "560ms" }}
            >
              <a
                href="tel:9994747499"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-b from-[#DF9F12] via-[#C58A0A] to-[#A67105] border-2 border-white text-white px-7 sm:px-10 py-3 sm:py-3.5 text-sm sm:text-base md:text-lg font-bold shadow-[0_8px_22px_rgba(182,126,6,0.38)] hover:brightness-110 hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              >
                <Phone
                  size={18}
                  className="fill-white text-white transition-transform duration-300 group-hover:rotate-12"
                />
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* Transparent Footer with Gold HR Line */}
      <footer
        className="animate-fade-up relative z-20 w-full bg-gradient-to-t from-white/65 via-white/30 to-transparent"
        style={{ animationDelay: "640ms" }}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 lg:px-16">
          <div
            aria-hidden="true"
            className="h-[1.5px] w-full bg-gradient-to-r from-[#C58A0A]/25 via-[#C58A0A] to-[#C58A0A]/25"
          />
        </div>

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-10 lg:px-16 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#222222]">
          <p className="font-semibold text-center sm:text-left drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            © {new Date().getFullYear()}{" "}
            <span className="font-extrabold">
              BUILD<span className="text-[#C58A0A]">4K</span>
            </span>
            . All rights reserved.
          </p>

          <p className="font-semibold drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            Developed by{" "}
            <a
              href="https://www.adhiba.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-[#222222] underline decoration-[#C58A0A] underline-offset-4 hover:text-[#C58A0A] transition-colors"
            >
              Adhiba Technology
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;