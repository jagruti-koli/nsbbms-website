
import { useEffect, useRef } from "react";
import gsap from "gsap";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline
        .fromTo(
          ".hero-image",
          { scale: 1.12 },
          { scale: 1, duration: 1.8 }
        )
        .fromTo(
          ".hero-kicker",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=1.1"
        )
        .fromTo(
          ".hero-title-line",
          { y: 65, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.15 },
          "-=0.45"
        )
        .fromTo(
          ".hero-description, .hero-actions",
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.15 },
          "-=0.4"
        )
        .fromTo(
          ".hero-side-card",
          { x: 35, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        );
    }, heroRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-academy-forest lg:min-h-[calc(100vh-120px)]"
    >
      {/* Full-width hero image */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src="/images/campus-life3.jpg"
          alt="Netaji Subhashchandra Bose Boys' Military School campus"
          className="hero-image h-full w-full object-cover object-center"
        />
      </div>

      {/* Image overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#142D28]/95 via-[#142D28]/75 to-[#142D28]/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#142D28]/65 via-transparent to-[#142D28]/10" />

      {/* Decorative outline */}
      <div className="pointer-events-none absolute right-[-110px] top-1/2 -z-0 hidden h-[550px] w-[550px] -translate-y-1/2 rounded-full border border-white/15 lg:block" />

      <div className="pointer-events-none absolute right-[-55px] top-1/2 -z-0 hidden h-[440px] w-[440px] -translate-y-1/2 rounded-full border border-white/10 lg:block" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-12 px-6 pb-24 pt-24 md:px-10 lg:grid-cols-[1fr_340px] lg:px-16 lg:py-24">

        {/* Main hero content */}
        <div className="max-w-[780px]">
          <div className="hero-kicker mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-academy-gold" />

            <span className="text-[10px] font-bold uppercase tracking-[3px] text-[#E8D5A7] md:text-xs">
              Discipline · Knowledge · Leadership
            </span>
          </div>

          <div className="overflow-hidden">
            <h1 className="hero-title-line font-display text-[48px] font-semibold leading-[1.08] tracking-[-1.5px] text-white sm:text-6xl md:text-7xl lg:text-[82px]">
              Building
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1 className="hero-title-line font-display text-[48px] font-semibold leading-[1.08] tracking-[-1.5px] text-white sm:text-6xl md:text-7xl lg:text-[82px]">
              Courage.
            </h1>
          </div>

          <div className="overflow-hidden">
            <h1 className="hero-title-line font-display text-[48px] font-semibold leading-[1.08] tracking-[-1.5px] text-[#D7EDE5] sm:text-6xl md:text-7xl lg:text-[82px]">
              Shaping Tomorrow.
            </h1>
          </div>

          <p className="hero-description mt-8 max-w-[540px] text-sm leading-7 text-white/80 md:text-base md:leading-8">
            A place where discipline meets education, character meets
            courage, and young minds are prepared to lead with confidence.
          </p>

          <div className="hero-actions mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#admissions"
              className="group inline-flex items-center gap-5 rounded-full bg-[#D8C18B] px-7 py-4 text-[11px] font-extrabold uppercase tracking-[1.2px] text-academy-forest shadow-xl transition hover:-translate-y-1 hover:bg-white"
            >
              Explore Admissions

              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[1.2px] text-white transition hover:border-white hover:bg-white/10"
            >
              Discover Our School
              <span className="text-base">↗</span>
            </a>
          </div>
        </div>

        {/* Right-side school identity panel */}
        <div className="hero-side-card hidden lg:block">
          <div className="relative rounded-[28px] border border-white/25 bg-white/[0.10] p-7 shadow-2xl backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase tracking-[2.5px] text-white/70">
                The Academy
              </span>

              <span className="h-2 w-2 rounded-full bg-academy-gold shadow-[0_0_15px_#C6A65B]" />
            </div>

            <p className="font-display text-[30px] leading-tight text-white">
              More than
              <br />
              an education.
            </p>

            <p className="mt-3 text-xs leading-6 text-white/70">
              An environment designed to develop confidence, responsibility
              and a strong sense of purpose.
            </p>

            <div className="my-7 h-px bg-white/20" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[2px] text-white/60">
                  Our location
                </p>

                <p className="mt-2 text-sm font-semibold text-white">
                  Phulgaon, Pune
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-xl text-academy-gold">
                ↗
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-[9px] font-semibold uppercase tracking-[3px] text-white/60">
            Excellence through discipline
          </p>
        </div>
      </div>

      {/* Bottom hero information */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 md:px-10 lg:px-16">
          <p className="text-[9px] font-semibold uppercase tracking-[2px] text-white/65 md:text-[10px]">
            Netaji Subhashchandra Bose Boys' Military School
          </p>

          <a
            href="#about"
            className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[2px] text-white/80 transition hover:text-academy-gold"
          >
            Scroll to explore
            <span className="text-base">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
