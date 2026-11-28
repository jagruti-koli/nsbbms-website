
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".about-content",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      timeline
        .from(".about-label", {
          y: 25,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".about-heading",
          {
            y: 45,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3"
        )
        .from(
          ".about-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4"
        )
        .from(
          ".about-actions",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3"
        );

      gsap.from(".about-image-main", {
        x: 60,
        opacity: 0,
        scale: 0.95,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-main",
          start: "top 80%",
        },
      });

      gsap.from(".about-image-small", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-image-small",
          start: "top 85%",
        },
      });

      gsap.from(".about-feature", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-features",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-[#F8FAF8] py-24 md:py-32"
    >
      {/* Decorative background element */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[450px] w-[450px] rounded-full border border-academy-green/10" />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">

          {/* Left content */}
          <div className="about-content relative z-10">

            <div className="about-label mb-7 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-academy-gold" />

              <span className="text-[10px] font-bold uppercase tracking-[3px] text-academy-green">
                Discover Our Academy
              </span>
            </div>

            <h2 className="about-heading max-w-[650px] font-display text-[42px] font-semibold leading-[1.15] tracking-[-1px] text-academy-forest sm:text-5xl md:text-6xl">
              Education that builds
              <span className="block text-academy-green">
                character.
              </span>
              Discipline that
              <span className="block italic text-[#B18C4C]">
                inspires leadership.
              </span>
            </h2>

            <p className="about-description mt-8 max-w-[550px] text-sm leading-8 text-academy-muted md:text-base">
              At Netaji Subhashchandra Bose Boys' Military School, education
              goes beyond textbooks. We believe in nurturing young minds
              through learning, discipline, physical development and
              responsibility.
            </p>

            <p className="about-description mt-4 max-w-[550px] text-sm leading-8 text-academy-muted md:text-base">
              Our aim is to create an environment where students can discover
              their potential, build confidence and prepare themselves for
              the challenges of tomorrow.
            </p>

            <div className="about-actions mt-9">
              <a
                href="#vision"
                className="group inline-flex items-center gap-5 border-b-2 border-academy-green pb-3 text-[11px] font-extrabold uppercase tracking-[1.5px] text-academy-forest transition hover:text-academy-green"
              >
                Know More About Us

                <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>

            {/* Small identity line */}
            <div className="mt-14 flex items-center gap-4 border-t border-academy-forest/10 pt-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-academy-mint text-xl text-academy-green">
                ✦
              </div>

              <div>
                <p className="text-xs font-bold text-academy-forest">
                  Building tomorrow's responsible citizens
                </p>

                <p className="mt-1 text-[10px] tracking-wide text-academy-muted">
                  Through knowledge, values and discipline
                </p>
              </div>
            </div>
          </div>

          {/* Right image composition */}
          <div className="relative mx-auto w-full max-w-[590px]">

            {/* Main image */}
            <div className="about-image-main relative ml-auto h-[420px] w-[85%] overflow-hidden rounded-t-[180px] rounded-b-[20px] shadow-2xl shadow-academy-forest/15 md:h-[530px]">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1100&q=85"
                alt="Educational institution campus"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-academy-forest/40 via-transparent to-transparent" />
            </div>

            {/* Secondary image */}
            <div className="about-image-small absolute -bottom-12 left-0 h-[190px] w-[48%] overflow-hidden rounded-[18px] border-[7px] border-[#F8FAF8] shadow-xl md:h-[235px]">
              <img
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=700&q=85"
                alt="Students learning together"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Floating academy card */}
            <div className="absolute -left-2 top-10 max-w-[170px] rounded-2xl bg-white p-5 shadow-xl shadow-academy-forest/10 md:-left-8 md:max-w-[195px] md:p-6">
              <span className="text-2xl text-[#B18C4C]">✦</span>

              <p className="mt-3 font-display text-lg font-bold leading-tight text-academy-forest md:text-xl">
                A purpose beyond the classroom.
              </p>

              <p className="mt-2 text-[10px] leading-5 text-academy-muted">
                Learning for life. Preparing for leadership.
              </p>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-16 right-0 -z-10 h-36 w-36 rounded-full bg-academy-mint md:h-48 md:w-48" />
          </div>
        </div>

        {/* Academy highlights */}
        <div className="about-features mt-32 grid gap-5 border-t border-academy-forest/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">

          <div className="about-feature group rounded-2xl bg-white p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-academy-forest/10 md:p-9">
            <span className="text-2xl text-academy-green">01 /</span>

            <h3 className="mt-6 font-display text-2xl font-bold text-academy-forest">
              Quality Education
            </h3>

            <p className="mt-3 text-xs leading-7 text-academy-muted">
              Encouraging curiosity, knowledge and a strong foundation for
              lifelong learning.
            </p>

            <div className="mt-7 h-[2px] w-10 bg-academy-gold transition-all duration-300 group-hover:w-20" />
          </div>

          <div className="about-feature group rounded-2xl bg-academy-forest p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-academy-forest/20 md:p-9">
            <span className="text-2xl text-academy-gold">02 /</span>

            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Strong Discipline
            </h3>

            <p className="mt-3 text-xs leading-7 text-white/65">
              Developing self-control, responsibility and respect through
              disciplined daily routines.
            </p>

            <div className="mt-7 h-[2px] w-10 bg-academy-gold transition-all duration-300 group-hover:w-20" />
          </div>

          <div className="about-feature group rounded-2xl bg-academy-mint p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-academy-green/10 md:p-9">
            <span className="text-2xl text-academy-green">03 /</span>

            <h3 className="mt-6 font-display text-2xl font-bold text-academy-forest">
              Future Leadership
            </h3>

            <p className="mt-3 text-xs leading-7 text-academy-muted">
              Inspiring confidence, teamwork and the ability to take
              initiative.
            </p>

            <div className="mt-7 h-[2px] w-10 bg-academy-gold transition-all duration-300 group-hover:w-20" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
