
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    number: "01",
    category: "ACADEMIC EXCELLENCE",
    title: "Learning Beyond Classrooms",
    description:
      "We nurture curiosity, strengthen knowledge and encourage students to think independently through a balanced academic environment.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
    alt: "Students learning in a classroom",
  },
  {
    number: "02",
    category: "MILITARY TRAINING",
    title: "Strength Through Discipline",
    description:
      "Physical training and structured activities develop confidence, resilience, teamwork and a strong sense of responsibility.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=85",
    alt: "Outdoor physical training and fitness",
  },
  {
    number: "03",
    category: "LEADERSHIP & CHARACTER",
    title: "Growing Into Leaders",
    description:
      "We encourage teamwork, respect, self-confidence and decision-making to prepare students for the responsibilities of tomorrow.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85",
    alt: "Students participating in a group activity",
  },
  {
    number: "04",
    category: "OUR CAMPUS",
    title: "A Place to Learn and Grow",
    description:
      "Discover a welcoming campus environment where students learn, participate and grow together while creating unforgettable memories.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=85",
    alt: "School campus building and architecture",
  },
];

function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      const headingTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".experience-heading",
          start: "top 82%",
          end: "bottom 55%",
          toggleActions: "play none none reverse",
        },
      });

      headingTimeline
        .from(".experience-eyebrow", {
          y: 25,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".experience-title-line",
          {
            y: 75,
            opacity: 0,
            rotateX: -20,
            stagger: 0.18,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.35"
        )
        .from(
          ".experience-intro",
          {
            y: 35,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );

      // Individual experience card scroll animations
      gsap.utils.toArray(".experience-card").forEach((card, index) => {
        const imageWrapper = card.querySelector(".experience-image-mask");
        const image = card.querySelector(".experience-image");
        const content = card.querySelector(".experience-copy");
        const category = card.querySelector(".experience-category");
        const title = card.querySelector(".experience-card-title");
        const description = card.querySelector(".experience-description");
        const line = card.querySelector(".experience-line");

        const direction = index % 2 === 0 ? -45 : 45;

        const cardTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "center 35%",
            scrub: 1,
          },
        });

        cardTimeline
          .fromTo(
            imageWrapper,
            {
              clipPath:
                index % 2 === 0
                  ? "inset(0 100% 0 0)"
                  : "inset(0 0 0 100%)",
            },
            {
              clipPath: "inset(0 0% 0 0%)",
              ease: "none",
              duration: 1.3,
            }
          )
          .fromTo(
            image,
            {
              scale: 1.35,
            },
            {
              scale: 1,
              ease: "none",
              duration: 1.3,
            },
            0
          )
          .fromTo(
            content,
            {
              x: direction,
              y: 35,
              opacity: 0,
            },
            {
              x: 0,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              duration: 1,
            },
            0.2
          )
          .fromTo(
            category,
            {
              y: 20,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
            },
            0.4
          )
          .fromTo(
            title,
            {
              y: 30,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
            },
            0.5
          )
          .fromTo(
            description,
            {
              y: 20,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
            },
            0.65
          )
          .fromTo(
            line,
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              transformOrigin: "left center",
              duration: 0.6,
            },
            0.8
          );
      });

      // Decorative background parallax
      gsap.to(".experience-orb", {
        y: -180,
        rotate: 80,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(".experience-outline", {
        y: 140,
        rotate: -35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });

      // Closing statement reveal
      const messageTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".experience-message",
          start: "top 85%",
          end: "center 50%",
          scrub: 1,
        },
      });

      messageTimeline
        .from(".message-label", {
          y: 25,
          opacity: 0,
          duration: 0.5,
        })
        .from(
          ".message-heading",
          {
            y: 65,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(
          ".message-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".message-decoration",
          {
            scale: 0.5,
            opacity: 0,
            rotate: -35,
            duration: 1,
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#F5F8F5] px-5 py-24 md:px-10 md:py-32 lg:px-20"
    >
      {/* Decorative background */}
      <div className="experience-orb pointer-events-none absolute -right-40 top-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#DDF1EB] opacity-70 blur-[2px]" />

      <div className="experience-outline pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[350px] w-[350px] rounded-full border border-[#286C65]/10" />

      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="experience-heading mb-20 max-w-4xl md:mb-28">
          <div className="experience-eyebrow mb-6 flex items-center gap-3">
            <span className="h-[2px] w-12 bg-[#C6A65B]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#286C65]">
              The NSBBMS Experience
            </span>
          </div>

          <div className="overflow-hidden">
            <h2 className="experience-title-line font-display text-4xl leading-tight text-[#263C35] md:text-6xl lg:text-7xl">
              More Than Education.
            </h2>
          </div>

          <div className="overflow-hidden">
            <h2 className="experience-title-line font-display text-4xl italic leading-tight text-[#286C65] md:text-6xl lg:text-7xl">
              A Way of Life.
            </h2>
          </div>

          <p className="experience-intro mt-7 max-w-2xl text-base leading-8 text-[#53615D] md:text-lg">
            At NSBBMS, every experience contributes to shaping confident,
            disciplined and responsible individuals ready to make a difference.
          </p>
        </div>

        {/* Experience cards */}
        <div className="space-y-24 md:space-y-36">
          {experiences.map((item, index) => (
            <article
              key={item.number}
              className={`experience-card grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-16 ${
                index % 2 !== 0 ? "lg:[direction:rtl]" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`lg:col-span-7 ${
                  index % 2 !== 0 ? "lg:[direction:ltr]" : ""
                }`}
              >
                <div className="experience-image-mask group relative h-[300px] overflow-hidden bg-[#DDF1EB] sm:h-[400px] lg:h-[490px]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="experience-image h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142820]/60 via-transparent to-transparent" />

                  {/* Image number */}
                  <div className="absolute bottom-6 left-7 flex items-center gap-4">
                    <span className="font-display text-6xl text-white md:text-7xl">
                      {item.number}
                    </span>
                    <span className="h-10 w-[1px] bg-white/60" />
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-white">
                      NSBBMS
                    </span>
                  </div>

                  {/* Top image label */}
                  <div className="absolute right-5 top-5 rounded-full border border-white/50 bg-white/15 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-white backdrop-blur-md">
                    OUR JOURNEY
                  </div>
                </div>
              </div>

              {/* Text content */}
              <div
                className={`experience-copy lg:col-span-5 ${
                  index % 2 !== 0 ? "lg:[direction:ltr]" : ""
                }`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#C6A65B]" />
                  <p className="experience-category text-[10px] font-bold tracking-[0.22em] text-[#286C65] md:text-xs">
                    {item.category}
                  </p>
                </div>

                <h3 className="experience-card-title font-display text-3xl leading-tight text-[#263C35] md:text-4xl lg:text-[42px]">
                  {item.title}
                </h3>

                <p className="experience-description mt-6 text-sm leading-8 text-[#53615D] md:text-base">
                  {item.description}
                </p>

                <div className="experience-line mt-8 h-[2px] w-full origin-left bg-[#D7E2DC]" />

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#8A9891]">
                    EXPERIENCE {item.number}
                  </span>

                  <span className="font-display text-2xl italic text-[#C6A65B]">
                    {item.number}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="experience-message relative mt-28 overflow-hidden bg-[#263C35] px-7 py-16 md:mt-40 md:px-16 md:py-24">
          {/* Decorative circles */}
          <div className="message-decoration pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-5 -top-16 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-4xl">
            <div className="message-label flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#C6A65B]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C6A65B]">
                Our Philosophy
              </span>
            </div>

            <h3 className="message-heading mt-7 font-display text-3xl leading-tight text-white md:text-5xl lg:text-6xl">
              Knowledge gives direction.
              <span className="mt-2 block italic text-[#C6A65B]">
                Character gives purpose.
              </span>
            </h3>

            <p className="message-description mt-7 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
              We believe true education builds more than academic success.
              It builds the courage, discipline and character to lead.
            </p>
          </div>

          <div className="pointer-events-none absolute bottom-4 right-8 font-display text-[120px] text-white/[0.045] md:bottom-0 md:right-12 md:text-[200px]">
            NS
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
