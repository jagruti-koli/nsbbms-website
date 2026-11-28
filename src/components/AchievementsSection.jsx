
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    id: "01",
    eyebrow: "THE FOUNDATION",
    title: "Where the journey begins.",
    description:
      "Every great journey begins with a strong foundation. At NSBBMS, students develop the discipline, confidence and values that prepare them for the challenges ahead.",
    image:
      "https://nsbbms.com/wp-content/uploads/2025/02/campus-1024x588.jpeg",
    alt: "Aerial view of the NSBBMS school campus",
    caption: "A place to begin something extraordinary",
    location: "THE CAMPUS",
    side: "A PLACE TO GROW",
  },
  {
    id: "02",
    eyebrow: "THE DISCIPLINE",
    title: "Together, we move forward.",
    description:
      "Military training develops coordination, commitment and teamwork. Every drill teaches students to work together, respect one another and move with purpose.",
    image:
      "https://nsbbms.com/wp-content/uploads/2025/02/aarmy-300x225.jpg",
    alt: "NSBBMS cadets participating in a parade",
    caption: "Unity in every step",
    location: "PARADE & DRILL",
    side: "STRENGTH IN UNITY",
  },
  {
    id: "03",
    eyebrow: "THE DETERMINATION",
    title: "The courage to go further.",
    description:
      "Physical challenges help students build endurance, resilience and self-belief. Progress comes from showing up, putting in the effort and never giving up.",
    image:
      "https://nsbbms.com/wp-content/uploads/2025/02/night-run-300x195.jpg",
    alt: "Students running during physical training",
    caption: "Every step builds resilience",
    location: "PHYSICAL TRAINING",
    side: "PUSH YOUR LIMITS",
  },
  {
    id: "04",
    eyebrow: "THE KNOWLEDGE",
    title: "A mind ready for tomorrow.",
    description:
      "Academic learning and guidance help students develop curiosity, critical thinking and the confidence to explore opportunities beyond the classroom.",
    image:
      "https://nsbbms.com/wp-content/uploads/2025/02/teaching-300x226.jpg",
    alt: "A teacher guiding students in the classroom",
    caption: "Knowledge creates possibilities",
    location: "ACADEMIC LIFE",
    side: "LEARN. LEAD. INSPIRE.",
  },
];

function JourneySymbol() {
  return (
    <svg
      className="journey-symbol"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="90"
        cy="90"
        r="78"
        stroke="currentColor"
        strokeWidth=".8"
        opacity=".35"
      />
      <circle
        cx="90"
        cy="90"
        r="63"
        stroke="currentColor"
        strokeWidth=".8"
        strokeDasharray="3 7"
        opacity=".7"
      />
      <path
        d="M90 25L104 76L155 90L104 104L90 155L76 104L25 90L76 76L90 25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity=".08"
      />
      <path
        d="M90 55V125M55 90H125"
        stroke="currentColor"
        strokeWidth="1"
        opacity=".65"
      />
      <circle cx="90" cy="90" r="7" fill="currentColor" />
      <path
        d="M90 12V24M90 156V168M12 90H24M156 90H168"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function AchievementsSection() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const scenesEls = gsap.utils.toArray(".journey-chapter");
      const imageEls = gsap.utils.toArray(".journey-scene-image");
      const progressFill = root.querySelector(".journey-progress-fill");
      const currentNumber = root.querySelector(".journey-current-number");
      const currentLabel = root.querySelector(".journey-current-label");

      // Intro animation
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: ".journey-intro",
          start: "top 75%",
          once: true,
        },
      });

      intro
        .from(".journey-intro-kicker", {
          y: 25,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        })
        .from(
          ".journey-intro-heading span",
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.16,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".journey-intro-description, .journey-intro-symbol",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
          },
          "-=0.4"
        );

      // Initial image state
      gsap.set(imageEls, {
        autoAlpha: 0,
        scale: 1.12,
        clipPath: "inset(8% 8% 8% 8%)",
      });

      gsap.set(imageEls[0], {
        autoAlpha: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      });

      // Update the image stage as chapters enter the viewport
      const activateScene = (index) => {
        imageEls.forEach((image, imageIndex) => {
          if (imageIndex === index) {
            gsap.set(image, { zIndex: 2 });

            gsap.to(image, {
              autoAlpha: 1,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "power3.out",
              overwrite: true,
            });
          } else {
            gsap.set(image, { zIndex: 1 });

            gsap.to(image, {
              autoAlpha: 0,
              scale: 1.08,
              duration: 0.65,
              ease: "power2.inOut",
              overwrite: true,
            });
          }
        });

        const selected = scenes[index];

        gsap.to([currentNumber, currentLabel], {
          y: -12,
          opacity: 0,
          duration: 0.18,
          onComplete: () => {
            currentNumber.textContent = selected.id;
            currentLabel.textContent = selected.location;

            gsap.to([currentNumber, currentLabel], {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
            });
          },
        });
      };

      scenesEls.forEach((chapter, index) => {
        ScrollTrigger.create({
          trigger: chapter,
          start: "top center",
          end: "bottom center",
          onEnter: () => activateScene(index),
          onEnterBack: () => activateScene(index),
        });

        const chapterContent = chapter.querySelectorAll(
          ".journey-chapter-index, .journey-chapter-kicker, .journey-chapter-title, .journey-chapter-description, .journey-chapter-footer"
        );

        gsap.fromTo(
          chapterContent,
          {
            y: 45,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.13,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chapter,
              start: "top 72%",
              once: true,
            },
          }
        );
      });

      // Journey progress line
      gsap.fromTo(
        progressFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".journey-story",
            start: "top 55%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        }
      );

      // Image stage subtle movement
      gsap.to(".journey-image-stage", {
        y: -25,
        ease: "none",
        scrollTrigger: {
          trigger: ".journey-story",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Final section animation
      gsap.fromTo(
        ".journey-finale-heading span",
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".journey-finale",
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".journey-finale-bottom",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".journey-finale",
            start: "top 65%",
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="cadet-journey" ref={rootRef}>
      <style>{`
        .cadet-journey {
          --j-green: #263c35;
          --j-deep: #172923;
          --j-gold: #c6a65b;
          --j-cream: #f4f0e7;
          --j-muted: #727b73;
          background: var(--j-cream);
          color: var(--j-green);
          overflow: clip;
          width: 100%;
        }

        .cadet-journey * {
          box-sizing: border-box;
        }

        /* INTRO */
        .journey-intro {
          min-height: 530px;
          padding: 110px max(7%, calc((100vw - 1280px) / 2));
          display: grid;
          grid-template-columns: 1fr 200px;
          align-items: center;
          gap: 60px;
          background: var(--j-cream);
          position: relative;
        }

        .journey-intro-kicker {
          color: #9b824a;
          font-size: 10px;
          letter-spacing: .25em;
          font-weight: 800;
          margin-bottom: 25px;
        }

        .journey-intro-heading {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(60px, 8vw, 112px);
          line-height: .94;
          letter-spacing: -.065em;
          font-weight: 500;
        }

        .journey-intro-heading .journey-heading-mask {
          display: block;
          overflow: hidden;
          padding-bottom: .08em;
        }

        .journey-intro-heading span {
          display: block;
        }

        .journey-intro-heading em {
          color: #9b824a;
          font-weight: 400;
        }

        .journey-intro-description {
          max-width: 580px;
          color: var(--j-muted);
          font-size: 14px;
          line-height: 1.95;
          margin: 28px 0 0;
        }

        .journey-intro-symbol {
          width: 190px;
          color: var(--j-gold);
          justify-self: center;
        }

        .journey-symbol {
          width: 100%;
          height: auto;
        }

        /* STORY STAGE */
        .journey-story {
          background: var(--j-deep);
          color: var(--j-cream);
          position: relative;
          padding: 110px 0 120px;
        }

        .journey-story-top {
          width: min(1280px, 86%);
          margin: 0 auto 85px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .journey-story-top small {
          display: block;
          color: var(--j-gold);
          font-size: 9px;
          letter-spacing: .24em;
          font-weight: 800;
          margin-bottom: 15px;
        }

        .journey-story-top h2 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(36px, 5vw, 62px);
          font-weight: 400;
          letter-spacing: -.045em;
          margin: 0;
          line-height: 1;
        }

        .journey-story-top p {
          max-width: 270px;
          font-size: 12px;
          color: rgba(244, 240, 231, .55);
          line-height: 1.9;
          margin: 0;
        }

        .journey-layout {
          width: min(1280px, 86%);
          margin: 0 auto;
          display: grid;
          grid-template-columns: .85fr 1.15fr;
          gap: clamp(60px, 9vw, 140px);
          align-items: start;
        }

        /* LEFT CHAPTERS */
        .journey-chapters {
          position: relative;
          padding-left: 42px;
        }

        .journey-progress-track {
          position: absolute;
          left: 8px;
          top: 12px;
          bottom: 12px;
          width: 1px;
          background: rgba(244, 240, 231, .17);
        }

        .journey-progress-fill {
          position: absolute;
          left: 0;
          top: 0;
          width: 2px;
          height: 100%;
          background: var(--j-gold);
          transform-origin: top center;
        }

        .journey-chapter {
          min-height: 480px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          padding: 55px 0;
        }

        .journey-chapter::before {
          content: "";
          position: absolute;
          left: -40px;
          top: 50%;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 1px solid var(--j-gold);
          background: var(--j-deep);
          transform: translateY(-50%);
          z-index: 2;
          box-shadow: 0 0 0 6px var(--j-deep);
        }

        .journey-chapter-index {
          font-family: "Playfair Display", Georgia, serif;
          color: var(--j-gold);
          font-size: 17px;
          font-style: italic;
          margin-bottom: 25px;
        }

        .journey-chapter-kicker {
          color: rgba(244, 240, 231, .5);
          font-size: 9px;
          letter-spacing: .23em;
          font-weight: 800;
          margin-bottom: 18px;
        }

        .journey-chapter-title {
          max-width: 480px;
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(40px, 4.5vw, 62px);
          font-weight: 400;
          line-height: 1.04;
          letter-spacing: -.045em;
        }

        .journey-chapter-description {
          max-width: 400px;
          margin: 24px 0 0;
          color: rgba(244, 240, 231, .62);
          font-size: 13px;
          line-height: 2;
        }

        .journey-chapter-footer {
          margin-top: 32px;
          padding-top: 18px;
          border-top: 1px solid rgba(244, 240, 231, .16);
          color: var(--j-gold);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .2em;
        }

        /* RIGHT STICKY IMAGE */
        .journey-visual {
          position: sticky;
          top: 100px;
          align-self: start;
          height: min(650px, 72vh);
          min-height: 450px;
        }

        .journey-image-stage {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #31463e;
          border: 1px solid rgba(198, 166, 91, .4);
        }

        .journey-image-stage::before {
          content: "";
          position: absolute;
          inset: 14px;
          border: 1px solid rgba(244, 240, 231, .3);
          z-index: 5;
          pointer-events: none;
        }

        .journey-scene-image {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          will-change: transform, clip-path;
          filter: saturate(.82);
        }

        .journey-image-overlay {
          position: absolute;
          inset: 0;
          z-index: 3;
          background: linear-gradient(
            0deg,
            rgba(15, 30, 24, .82) 0%,
            rgba(15, 30, 24, .08) 55%,
            rgba(15, 30, 24, .12) 100%
          );
          pointer-events: none;
        }

        .journey-image-top {
          position: absolute;
          z-index: 6;
          top: 35px;
          left: 35px;
          right: 35px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: white;
          font-size: 9px;
          letter-spacing: .2em;
          font-weight: 700;
        }

        .journey-image-top span:first-child {
          color: var(--j-gold);
        }

        .journey-image-bottom {
          position: absolute;
          z-index: 6;
          bottom: 40px;
          left: 40px;
          right: 40px;
          color: white;
        }

        .journey-image-bottom small {
          display: block;
          color: var(--j-gold);
          font-size: 9px;
          letter-spacing: .22em;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .journey-image-bottom h3 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(25px, 3vw, 38px);
          font-weight: 400;
          margin: 0;
          line-height: 1.1;
        }

        .journey-image-meta {
          position: absolute;
          z-index: 6;
          right: 35px;
          top: 50%;
          transform: translateY(-50%);
          writing-mode: vertical-rl;
          color: rgba(255, 255, 255, .7);
          font-size: 8px;
          letter-spacing: .22em;
        }

        .journey-image-number {
          position: absolute;
          z-index: 6;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(100px, 15vw, 190px);
          font-style: italic;
          color: rgba(255, 255, 255, .12);
          pointer-events: none;
        }

        /* BOTTOM CLOSING */
        .journey-finale {
          background: var(--j-cream);
          color: var(--j-green);
          padding: 145px 7%;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .journey-finale::before,
        .journey-finale::after {
          content: "";
          position: absolute;
          width: 330px;
          height: 330px;
          border: 1px solid rgba(198, 166, 91, .3);
          border-radius: 50%;
          pointer-events: none;
        }

        .journey-finale::before {
          left: -220px;
          top: 50%;
          transform: translateY(-50%);
        }

        .journey-finale::after {
          right: -220px;
          top: 50%;
          transform: translateY(-50%);
        }

        .journey-finale-kicker {
          color: #9b824a;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .25em;
          margin-bottom: 25px;
        }

        .journey-finale-heading {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(54px, 8vw, 108px);
          font-weight: 400;
          letter-spacing: -.065em;
          line-height: .98;
        }

        .journey-finale-heading span {
          display: block;
          overflow: hidden;
        }

        .journey-finale-heading em {
          color: #9b824a;
        }

        .journey-finale-bottom {
          max-width: 500px;
          margin: 30px auto 0;
          color: var(--j-muted);
          font-size: 13px;
          line-height: 1.9;
        }

        @media (max-width: 900px) {
          .journey-intro {
            grid-template-columns: 1fr 130px;
            gap: 30px;
            padding: 90px 6%;
          }

          .journey-intro-symbol {
            width: 130px;
          }

          .journey-layout,
          .journey-story-top {
            width: 88%;
          }

          .journey-layout {
            grid-template-columns: .9fr 1.1fr;
            gap: 45px;
          }

          .journey-chapter {
            min-height: 440px;
          }

          .journey-visual {
            top: 100px;
            height: 550px;
          }

          .journey-chapter-title {
            font-size: 43px;
          }

          .journey-chapter-description {
            font-size: 12px;
          }
        }

        @media (max-width: 640px) {
          .journey-intro {
            min-height: auto;
            padding: 90px 25px 80px;
            display: block;
          }

          .journey-intro-kicker {
            font-size: 9px;
          }

          .journey-intro-heading {
            font-size: clamp(58px, 15vw, 82px);
          }

          .journey-intro-description {
            font-size: 13px;
            margin-top: 22px;
          }

          .journey-intro-symbol {
            width: 105px;
            margin: 35px 0 0 auto;
          }

          .journey-story {
            padding: 80px 0 85px;
          }

          .journey-story-top {
            width: calc(100% - 48px);
            display: block;
            margin-bottom: 45px;
          }

          .journey-story-top h2 {
            font-size: 43px;
          }

          .journey-story-top p {
            margin-top: 18px;
            max-width: 350px;
          }

          .journey-layout {
            width: calc(100% - 48px);
            display: flex;
            flex-direction: column;
            gap: 0;
          }

          .journey-visual {
            position: relative;
            top: auto;
            width: 100%;
            height: 390px;
            min-height: 0;
            order: 0;
            margin-bottom: 35px;
          }

          .journey-image-stage {
            height: 100%;
          }

          .journey-image-stage::before {
            inset: 10px;
          }

          .journey-image-top {
            top: 25px;
            left: 25px;
            right: 25px;
            font-size: 8px;
          }

          .journey-image-bottom {
            left: 25px;
            right: 25px;
            bottom: 28px;
          }

          .journey-image-bottom h3 {
            font-size: 29px;
          }

          .journey-image-meta {
            right: 24px;
          }

          .journey-chapters {
            order: 1;
            padding-left: 32px;
          }

          .journey-progress-track {
            left: 5px;
            top: 10px;
            bottom: 10px;
          }

          .journey-chapter {
            min-height: 0;
            padding: 48px 0 55px;
          }

          .journey-chapter::before {
            left: -32px;
            width: 10px;
            height: 10px;
          }

          .journey-chapter-index {
            font-size: 15px;
            margin-bottom: 18px;
          }

          .journey-chapter-kicker {
            font-size: 8px;
            margin-bottom: 14px;
          }

          .journey-chapter-title {
            font-size: clamp(39px, 10vw, 50px);
          }

          .journey-chapter-description {
            max-width: 100%;
            font-size: 13px;
            margin-top: 17px;
          }

          .journey-chapter-footer {
            margin-top: 23px;
            font-size: 8px;
          }

          .journey-finale {
            padding: 100px 24px;
          }

          .journey-finale-heading {
            font-size: clamp(52px, 13vw, 72px);
          }

          .journey-finale-bottom {
            font-size: 12px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cadet-journey *,
          .cadet-journey *::before,
          .cadet-journey *::after {
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* INTRO */}
      <div className="journey-intro">
        <div>
          <div className="journey-intro-kicker">
            MORE THAN ACHIEVEMENTS
          </div>

          <h2 className="journey-intro-heading">
            <span className="journey-heading-mask">
              <span>Built by</span>
            </span>
            <span className="journey-heading-mask">
              <span>
                <em>character.</em>
              </span>
            </span>
          </h2>

          <p className="journey-intro-description">
            Success is not just a destination. It is a journey of
            learning, discipline, courage and the determination to
            become better every day.
          </p>
        </div>

        <div className="journey-intro-symbol">
          <JourneySymbol />
        </div>
      </div>

      {/* SCROLL STORY */}
      <div className="journey-story">
        <div className="journey-story-top">
          <div>
            <small>THE CADET EXPERIENCE</small>
            <h2>One journey. Many lessons.</h2>
          </div>

          <p>
            Scroll through the experiences that shape the spirit
            of a future leader.
          </p>
        </div>

        <div className="journey-layout">
          {/* CHAPTER TEXT */}
          <div className="journey-chapters">
            <div className="journey-progress-track">
              <div className="journey-progress-fill" />
            </div>

            {scenes.map((scene) => (
              <article className="journey-chapter" key={scene.id}>
                <div className="journey-chapter-index">
                  {scene.id} / 04
                </div>

                <div className="journey-chapter-kicker">
                  {scene.eyebrow}
                </div>

                <h3 className="journey-chapter-title">
                  {scene.title}
                </h3>

                <p className="journey-chapter-description">
                  {scene.description}
                </p>

                <div className="journey-chapter-footer">
                  {scene.side}
                </div>
              </article>
            ))}
          </div>

          {/* STICKY VISUAL */}
          <div className="journey-visual">
            <div className="journey-image-stage">
              {scenes.map((scene, index) => (
                <img
                  key={scene.id}
                  className="journey-scene-image"
                  src={scene.image}
                  alt={scene.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              ))}

              <div className="journey-image-overlay" />

              <div className="journey-image-top">
                <span className="journey-current-number">01</span>
                <span>NSBBMS / PHULGAON</span>
              </div>

              <div className="journey-image-number">
                <span className="journey-current-number">01</span>
              </div>

              <div className="journey-image-meta">
                A JOURNEY OF CHARACTER
              </div>

              <div className="journey-image-bottom">
                <small className="journey-current-label">
                  THE CAMPUS
                </small>
                <h3 className="journey-current-caption">
                  Every journey starts somewhere.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FINALE */}
      <div className="journey-finale">
        <div className="journey-finale-kicker">
          THE SPIRIT THAT MOVES US
        </div>

        <h2 className="journey-finale-heading">
          <span>Not just prepared</span>
          <span>
            to succeed. <em>Ready to lead.</em>
          </span>
        </h2>

        <p className="journey-finale-bottom">
          Building confidence, nurturing character and inspiring
          the next generation of responsible leaders.
        </p>
      </div>
    </section>
  );
}
