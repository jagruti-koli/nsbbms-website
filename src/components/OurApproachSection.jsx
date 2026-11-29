
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    number: "01",
    title: "Discipline",
    subtitle: "The strength to stand tall.",
    description:
      "Discipline builds the foundation of a strong character. Through daily routines, physical training and self-control, students learn responsibility, commitment and the courage to overcome challenges.",
    image:
      "https://themms.in/images/Original/themms/Image_4.jpg",
    imageAlt:
      "Military school cadets in uniform performing a synchronized parade drill on the parade ground.",
    imageDescription:
      "Every routine builds a habit. Every challenge develops determination. Students learn that discipline is not just about following rules — it is about building the strength to lead themselves.",
    keywords: ["Self Control", "Commitment", "Confidence"],
    background: "#e4f1ed",
    accent: "#286c65",
  },
  {
    number: "02",
    title: "Knowledge",
    subtitle: "The power to think beyond.",
    description:
      "Knowledge empowers students to question, explore and discover. A strong academic foundation combined with practical learning helps young minds develop curiosity, independent thinking and the confidence to face tomorrow.",
    image:
      "https://www.leoncioprado.com/img/cmlp/portada_04.jpg",
    imageAlt:
      "Military cadets in camouflage uniforms studying books together in a military academy library.",
    imageDescription:
      "A world of ideas begins with a curious mind. Through reading, classroom learning and exploration, students discover new perspectives and develop the knowledge to make thoughtful decisions.",
    keywords: ["Curiosity", "Learning", "Discovery"],
    background: "#f2eee3",
    accent: "#a17b3d",
  },
  {
    number: "03",
    title: "Leadership",
    subtitle: "The courage to make a difference.",
    description:
      "Leadership is developed through responsibility, teamwork and action. Students are encouraged to take initiative, respect others and make meaningful contributions with confidence and integrity.",
  image: "https://suryaeklavyasainikschool.com/img/obstacle/1.jpg",
    imageAlt:
      "Cadets in camouflage uniforms completing an outdoor military-style obstacle course together.",
    imageDescription:
      "A true leader brings people together. By sharing responsibility, supporting one another and working towards a common goal, students learn to lead with confidence, respect and integrity.",
    keywords: ["Teamwork", "Responsibility", "Integrity"],
    background: "#e9eee7",
    accent: "#496b50",
  },
];

function CompassIcon() {
  return (
    <svg
      viewBox="0 0 300 300"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="150"
        cy="150"
        r="130"
        stroke="currentColor"
        strokeOpacity=".15"
        strokeWidth="1"
      />

      <circle
        cx="150"
        cy="150"
        r="105"
        stroke="currentColor"
        strokeOpacity=".25"
        strokeWidth="1"
        strokeDasharray="4 7"
      />

      <circle
        cx="150"
        cy="150"
        r="78"
        stroke="currentColor"
        strokeOpacity=".2"
        strokeWidth="1"
      />

      <path
        d="M150 10V290M10 150H290"
        stroke="currentColor"
        strokeOpacity=".2"
        strokeWidth="1"
      />

      <g className="compass-rotor">
        <path
          d="M150 40L173 150L150 260L127 150L150 40Z"
          fill="#286C65"
        />

        <path
          d="M150 40L127 150L150 135V40Z"
          fill="#C6A65B"
        />

        <path
          d="M150 260L173 150L150 165V260Z"
          fill="#C6A65B"
        />

        <circle cx="150" cy="150" r="9" fill="#263C35" />
        <circle cx="150" cy="150" r="4" fill="white" />
      </g>

      <text
        x="150"
        y="20"
        textAnchor="middle"
        fill="currentColor"
        fontSize="10"
        letterSpacing="3"
      >
        N
      </text>
    </svg>
  );
}

function OurApproachSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const panelsRef = useRef([]);
  const compassRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;

    if (!section || !stage) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const panels = panelsRef.current.filter(Boolean);
        const compass = compassRef.current;
        const progress = progressRef.current;

        if (!panels.length) return;

        gsap.set(panels, {
          autoAlpha: 0,
          scale: 0.96,
        });

        gsap.set(panels[0], {
          autoAlpha: 1,
          scale: 1,
        });

        panels.forEach((panel) => {
          const copy = panel.querySelector(".chapter-copy");
          const image = panel.querySelector(".chapter-image");
          const imageCaption = panel.querySelector(
            ".chapter-image-caption"
          );

          gsap.set(copy?.children || [], {
            y: 35,
            autoAlpha: 0,
          });

          gsap.set(image, {
            clipPath: "inset(0 0 0 0)",
            scale: 0.92,
          });

          gsap.set(imageCaption, {
            y: 20,
            autoAlpha: 0,
          });
        });

        const firstPanel = panels[0];

        gsap.to(
          firstPanel.querySelectorAll(".chapter-copy > *"),
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              once: true,
            },
          }
        );

        gsap.to(firstPanel.querySelector(".chapter-image"), {
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            once: true,
          },
        });

        gsap.to(
          firstPanel.querySelector(".chapter-image-caption"),
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            delay: 0.3,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 65%",
              once: true,
            },
          }
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=3000",
            pin: stage,
            scrub: 1,
            anticipatePin: 1,
            pinSpacing: true,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        });

        panels.forEach((panel, index) => {
          if (index === 0) return;

          const previousPanel = panels[index - 1];
          const copyItems = panel.querySelectorAll(
            ".chapter-copy > *"
          );
          const image = panel.querySelector(".chapter-image");
          const caption = panel.querySelector(
            ".chapter-image-caption"
          );

          timeline
            .to(
              previousPanel,
              {
                autoAlpha: 0,
                scale: 0.94,
                duration: 0.7,
                ease: "power2.inOut",
              },
              `chapter${index}`
            )
            .fromTo(
              panel,
              {
                autoAlpha: 0,
                scale: 1.04,
              },
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.8,
                ease: "power3.out",
              },
              `chapter${index}+=0.1`
            )
            .to(
              copyItems,
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
              },
              `chapter${index}+=0.2`
            )
            .fromTo(
              image,
              {
                clipPath: "inset(0 0 100% 0)",
                scale: 1.08,
              },
              {
                clipPath: "inset(0 0 0% 0)",
                scale: 1,
                duration: 1,
                ease: "power3.inOut",
              },
              `chapter${index}+=0.15`
            )
            .to(
              caption,
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                ease: "power3.out",
              },
              `chapter${index}+=0.75`
            );

          if (progress) {
            timeline.to(
              progress,
              {
                scaleX: (index + 1) / panels.length,
                duration: 0.7,
                ease: "none",
              },
              `chapter${index}`
            );
          }

          if (compass) {
            timeline.to(
              compass.querySelector(".compass-rotor"),
              {
                rotation: index * 120,
                transformOrigin: "50% 50%",
                duration: 0.8,
                ease: "power2.inOut",
              },
              `chapter${index}`
            );
          }
        });
      });

      mm.add("(max-width: 1023px)", () => {
        const panels = panelsRef.current.filter(Boolean);

        panels.forEach((panel) => {
          const image = panel.querySelector(".chapter-image");
          const copy = panel.querySelectorAll(
            ".chapter-copy > *"
          );
          const caption = panel.querySelector(
            ".chapter-image-caption"
          );

          gsap.from(image, {
            y: 60,
            autoAlpha: 0,
            scale: 0.95,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
            },
          });

          gsap.from(copy, {
            y: 35,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 75%",
            },
          });

          gsap.from(caption, {
            y: 20,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 65%",
            },
          });
        });
      });
    }, section);

    // Refresh measurements after images finish loading so the pinned stage
    // and following sections use accurate document positions.
    const images = Array.from(section.querySelectorAll("img"));
    let refreshQueued = false;
    const queueRefresh = () => {
      if (refreshQueued) return;
      refreshQueued = true;
      requestAnimationFrame(() => {
        refreshQueued = false;
        ScrollTrigger.refresh();
      });
    };
    const pendingImages = images.filter((image) => !image.complete);
    pendingImages.forEach((image) => {
      image.addEventListener("load", queueRefresh, { once: true });
      image.addEventListener("error", queueRefresh, { once: true });
    });
    queueRefresh();

    return () => {
      pendingImages.forEach((image) => {
        image.removeEventListener("load", queueRefresh);
        image.removeEventListener("error", queueRefresh);
      });
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#f8faf8] text-[#263c35]"
    >
      <div
        ref={stageRef}
        className="relative mx-auto min-h-screen max-w-[1600px] px-5 py-24 sm:px-10 lg:flex lg:min-h-screen lg:items-center lg:px-16 lg:py-16"
      >
        {/* Section heading */}
        <div className="relative z-10 mb-16 lg:absolute lg:left-16 lg:top-12 lg:mb-0">
          <span className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#286c65]">
            <span className="h-[1px] w-8 bg-[#286c65]" />
            Our Approach
          </span>

          <h2 className="max-w-xl font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
            Find Your
            <br />
            <span className="italic text-[#286c65]">
              True Direction.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#64716c]">
            Three guiding values that shape confident minds,
            responsible citizens and tomorrow's leaders.
          </p>
        </div>

        {/* Compass */}
        <div
          ref={compassRef}
          className="pointer-events-none absolute right-[4%] top-[13%] hidden h-64 w-64 text-[#286c65] opacity-60 lg:block xl:right-[8%] xl:top-[12%] xl:h-80 xl:w-80"
        >
          <CompassIcon />
        </div>

        {/* Chapter panels */}
        <div className="relative mt-10 w-full lg:mt-0 lg:h-[600px]">
          {chapters.map((chapter, index) => (
            <article
              key={chapter.number}
              ref={(element) => {
                panelsRef.current[index] = element;
              }}
              className="relative mb-24 grid grid-cols-1 items-center gap-10 lg:absolute lg:inset-0 lg:mb-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
              style={{ backgroundColor: "transparent" }}
            >
              {/* Text content */}
              <div className="chapter-copy relative z-10 order-2 lg:order-1 lg:pt-20">
                <div className="mb-5 flex items-center gap-4">
                  <span
                    className="font-display text-5xl italic"
                    style={{ color: chapter.accent }}
                  >
                    {chapter.number}
                  </span>

                  <span className="h-px w-16 bg-[#c6a65b]" />

                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#718078]">
                    Guiding Principle
                  </span>
                </div>

                <h3 className="font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                  {chapter.title}

                  <span
                    className="mt-2 block text-2xl italic sm:text-3xl"
                    style={{ color: chapter.accent }}
                  >
                    {chapter.subtitle}
                  </span>
                </h3>

                <p className="mt-7 max-w-lg text-base leading-8 text-[#5e6b65]">
                  {chapter.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {chapter.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="rounded-full border border-[#d5dfd9] bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52635b]"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image and image description */}
              <div className="relative order-1 lg:order-2">
                <div className="chapter-image relative h-[340px] overflow-hidden rounded-[3px] shadow-[0_25px_70px_rgba(38,60,53,0.16)] sm:h-[430px] lg:h-[470px]">
                  <img
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#172c26]/70 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">
                        The foundation
                      </span>

                      <p className="mt-2 font-display text-3xl italic">
                        {chapter.title}
                      </p>
                    </div>

                    <span className="font-display text-5xl text-white/50">
                      {chapter.number}
                    </span>
                  </div>
                </div>

                {/* Image description */}
                <div
                  className="chapter-image-caption mt-5 flex gap-4 border-l-2 pl-5"
                  style={{ borderColor: chapter.accent }}
                >
                  <span
                    className="mt-1 text-xs font-bold tracking-widest"
                    style={{ color: chapter.accent }}
                  >
                    0{index + 1}
                  </span>

                  <p className="max-w-xl text-sm leading-7 text-[#68756e]">
                    {chapter.imageDescription}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom progress indicator */}
        <div className="absolute bottom-8 left-5 right-5 hidden items-center gap-5 lg:flex lg:left-16 lg:right-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#718078]">
            Our Values
          </span>

          <div className="h-[2px] flex-1 overflow-hidden bg-[#dce5df]">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-[#286c65]"
            />
          </div>

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#718078]">
            The Journey
          </span>
        </div>
      </div>
    </section>
  );
}

export default OurApproachSection;
