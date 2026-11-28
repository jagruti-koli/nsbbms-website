
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const campusImages = [
  {
    id: "01",
    title: "The Spirit of Discipline",
    category: "PARADE & CEREMONY",
    description:
      "Every formation teaches discipline, unity and the importance of moving forward together.",
    image:
      "https://bms.bhonsala.in/Encyc/2024/12/12/2_01_05_27_152th-Birth-Anniversary-of-Dharmaveer-Dr.-B.S.-Moonje._4.jpeg",
    alt: "Cadets of Bhonsala Military School participating in a ceremonial military parade.",
  },
  {
    id: "02",
    title: "Learning Beyond Books",
    category: "ACADEMIC LIFE",
    description:
      "A focused learning environment where cadets develop knowledge, curiosity and independent thinking.",
    image:
      "https://www.mod.gov.rs/multimedia/fotogalerija/foto/image00002_1708012415.jpeg",
    alt: "Military cadets studying books together inside a traditional military academy library.",
  },
  {
    id: "03",
    title: "Stronger Together",
    category: "SPORTS & FITNESS",
    description:
      "Physical challenges develop teamwork, confidence and the determination to overcome obstacles.",
    image:
      "https://www.ssbalachadi.org/data/photos/gto-activity-photo-main.jpg",
    alt: "Sainik School Balachadi cadets helping each other complete an outdoor group obstacle activity.",
  },
  {
    id: "04",
    title: "A Place to Grow",
    category: "CAMPUS ENVIRONMENT",
    description:
      "An inspiring campus environment where students learn, grow and build lasting memories.",
    image:
      "https://shorischool.com/wp-content/uploads/2022/03/RIMC-Campus.jpg",
    alt: "Aerial view of the Rashtriya Indian Military College campus and its central grounds.",
  },
];

function CampusLifeSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // INTRO ANIMATION
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: ".campus-intro",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      intro
        .from(".campus-eyebrow", {
          opacity: 0,
          x: -35,
          duration: 0.8,
          ease: "power3.out",
        })
        .from(
          ".campus-title-line",
          {
            yPercent: 110,
            opacity: 0,
            rotateX: -35,
            stagger: 0.16,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .from(
          ".campus-description",
          {
            y: 35,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".campus-intro-mark",
          {
            scaleX: 0,
            transformOrigin: "left",
            duration: 0.8,
          },
          "-=0.4"
        );

      // MAIN IMAGE CINEMATIC REVEAL
      const mainImage = section.querySelector(".campus-main-image");

      gsap.fromTo(
        ".campus-main-frame",
        {
          clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
        },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.5,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: ".campus-gallery",
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      if (mainImage) {
        gsap.fromTo(
          mainImage,
          { scale: 1.35, rotation: 2 },
          {
            scale: 1,
            rotation: 0,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".campus-gallery",
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // SUPPORTING CARDS: STAGGERED 3D ENTRANCE
      const smallCards = gsap.utils.toArray(".campus-small-card");

      smallCards.forEach((card, index) => {
        const image = card.querySelector(".campus-small-image");

        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            rotateY: index % 2 === 0 ? 9 : -9,
            rotateX: 5,
            scale: 0.92,
          },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );

        if (image) {
          gsap.fromTo(
            image,
            { scale: 1.4 },
            {
              scale: 1,
              duration: 1.4,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 88%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }
      });

      // SCROLL-BASED IMAGE PARALLAX
      gsap.utils.toArray(".campus-parallax-image").forEach((image) => {
        gsap.fromTo(
          image,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: image.closest(".campus-image-frame"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });

      // GALLERY PROGRESS RAIL
      gsap.fromTo(
        ".campus-progress-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: ".campus-gallery",
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.7,
          },
        }
      );

      // IMAGE CAPTIONS
      gsap.utils.toArray(".campus-caption-content").forEach((caption) => {
        gsap.from(caption, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: caption,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // CLOSING QUOTE
      gsap.from(".campus-bottom-note", {
        y: 65,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".campus-bottom-note",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".campus-quote-line", {
        scaleX: 0,
        transformOrigin: "left",
        duration: 1.1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: ".campus-bottom-note",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      // DESKTOP-ONLY HOVER INTERACTIONS
      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray(".campus-hover-card");

        cards.forEach((card) => {
          const image = card.querySelector(".campus-hover-image");
          const number = card.querySelector(".campus-number");

          const enter = () => {
            gsap.to(image, {
              scale: 1.09,
              duration: 0.8,
              ease: "power3.out",
            });

            gsap.to(number, {
              y: -8,
              opacity: 1,
              duration: 0.4,
              ease: "power2.out",
            });
          };

          const leave = () => {
            gsap.to(image, {
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
            });

            gsap.to(number, {
              y: 0,
              opacity: 0.7,
              duration: 0.4,
            });
          };

          card.addEventListener("mouseenter", enter);
          card.addEventListener("mouseleave", leave);

          return () => {
            card.removeEventListener("mouseenter", enter);
            card.removeEventListener("mouseleave", leave);
          };
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f3f7f3] px-5 py-24 sm:px-8 lg:px-16 lg:py-32"
    >
      {/* BACKGROUND DETAILS */}
      <div className="pointer-events-none absolute -right-48 top-24 h-[520px] w-[520px] rounded-full border border-[#286c65]/10" />
      <div className="pointer-events-none absolute -right-32 top-40 h-[360px] w-[360px] rounded-full border border-[#286c65]/10" />
      <div className="pointer-events-none absolute left-0 top-[45%] h-80 w-80 rounded-full bg-[#dcece5] opacity-50 blur-[100px]" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* INTRO */}
        <div className="campus-intro mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="campus-eyebrow mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#286c65]" />
              <span className="text-xs font-bold tracking-[0.28em] text-[#286c65]">
                LIFE AT NSBBMS
              </span>
              <span className="ml-2 text-[10px] tracking-[0.2em] text-[#8a9990]">
                / CAMPUS JOURNAL
              </span>
            </div>

            <div className="overflow-hidden">
              <h2 className="font-display text-4xl font-semibold leading-[1.12] text-[#263c35] sm:text-5xl lg:text-7xl">
                <span className="campus-title-line inline-block">
                  More Than a School.
                </span>
                <br />
                <span className="campus-title-line inline-block italic text-[#7c9e8e]">
                  A Way of Life.
                </span>
              </h2>
            </div>

            <div className="campus-intro-mark mt-6 h-[3px] w-20 bg-[#c6a65b]" />
          </div>

          <p className="campus-description max-w-md text-base leading-8 text-[#68766f]">
            Every day brings new opportunities to learn, explore, train and
            grow. Discover the experiences that shape confident and
            responsible young individuals.
          </p>
        </div>

        {/* GALLERY */}
        <div className="campus-gallery relative">
          {/* PROGRESS RAIL */}
          <div className="absolute -left-8 top-0 hidden h-full w-[2px] bg-[#cbd9d1] lg:block">
            <div className="campus-progress-fill h-full w-full origin-top bg-[#286c65]" />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
            {/* FEATURE IMAGE */}
            <div className="campus-hover-card campus-main-frame group relative min-h-[480px] overflow-hidden bg-[#263c35] lg:col-span-7 lg:min-h-[720px]">
              <div className="campus-image-frame absolute inset-0 overflow-hidden">
                <img
                  src={campusImages[0].image}
                  alt={campusImages[0].alt}
                  loading="lazy"
                  className="campus-main-image campus-parallax-image campus-hover-image absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#14251f]/95 via-[#14251f]/10 to-black/10" />

              <div className="absolute left-7 top-7 z-10 flex items-center gap-3 sm:left-10 sm:top-10">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#d7c18a]" />
                <span className="text-[10px] font-bold tracking-[0.25em] text-white">
                  THE CADET EXPERIENCE
                </span>
              </div>

              <div className="campus-caption-content absolute bottom-0 left-0 z-10 max-w-2xl p-7 text-white sm:p-10">
                <span className="mb-4 inline-block border border-white/40 px-3 py-2 text-[10px] font-bold tracking-[0.2em]">
                  {campusImages[0].category}
                </span>

                <h3 className="font-display text-3xl leading-tight sm:text-5xl lg:text-6xl">
                  {campusImages[0].title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white/80">
                  {campusImages[0].description}
                </p>

                <div className="mt-7 flex items-center gap-3">
                  <span className="h-[1px] w-12 bg-[#d7c18a]" />
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#d7c18a]">
                    DISCIPLINE IN ACTION
                  </span>
                </div>
              </div>

              <span className="campus-number absolute right-7 top-7 z-10 font-display text-6xl text-white/70 sm:right-10 sm:top-10 sm:text-7xl">
                01
              </span>

              <div className="pointer-events-none absolute bottom-7 right-7 z-10 h-14 w-14 border-b border-r border-white/50 sm:bottom-10 sm:right-10" />
            </div>

            {/* SUPPORTING IMAGES */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-3 lg:gap-5">
              {campusImages.slice(1).map((item) => (
                <article
                  key={item.id}
                  className="campus-small-card campus-hover-card group relative min-h-[300px] overflow-hidden bg-[#263c35] lg:min-h-[220px]"
                >
                  <div className="campus-image-frame absolute inset-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="campus-small-image campus-parallax-image campus-hover-image absolute inset-0 h-full w-full object-cover"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14251f]/95 via-[#14251f]/10 to-transparent" />

                  <div className="campus-caption-content absolute bottom-0 left-0 z-10 p-6 text-white sm:p-7">
                    <span className="mb-2 block text-[9px] font-bold tracking-[0.22em] text-[#d7c18a]">
                      {item.category}
                    </span>

                    <h3 className="font-display text-2xl sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-sm text-xs leading-6 text-white/75">
                      {item.description}
                    </p>
                  </div>

                  <span className="campus-number absolute right-5 top-5 z-10 font-display text-4xl text-white/70">
                    {item.id}
                  </span>

                  <div className="pointer-events-none absolute right-5 top-5 h-12 w-12 border-r border-t border-white/40" />
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="campus-bottom-note relative mt-16 border-t border-[#cbd9d1] pt-9 sm:mt-20 sm:pt-12">
          <div className="campus-quote-line absolute left-0 top-0 h-[2px] w-24 bg-[#286c65]" />

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <span className="mb-4 block text-[10px] font-bold tracking-[0.25em] text-[#286c65]">
                BUILT THROUGH EXPERIENCE
              </span>

              <p className="font-display text-2xl italic leading-relaxed text-[#263c35] sm:text-3xl lg:text-4xl">
                "Every experience becomes a lesson. Every lesson builds
                character."
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#286c65]/30 text-[#286c65]">
                <span className="font-display text-xl">N</span>
              </div>

              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-[#286c65]">
                  NSBBMS
                </p>
                <p className="mt-1 text-[10px] tracking-[0.12em] text-[#849189]">
                  DISCIPLINE · KNOWLEDGE · LEADERSHIP
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CampusLifeSection;
