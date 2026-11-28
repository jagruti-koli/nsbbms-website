
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const admissionSteps = [
  {
    number: "01",
    title: "Make An Enquiry",
    subtitle: "TAKE THE FIRST STEP",
    description:
      "Connect with our admission team to learn about the school, admission criteria and available opportunities.",
    detail: "ENQUIRY",
    icon: "✉",
  },
  {
    number: "02",
    title: "Submit Application",
    subtitle: "PREPARE YOUR DETAILS",
    description:
      "Complete the admission application and prepare the necessary documents for the admission process.",
    detail: "APPLICATION",
    icon: "▤",
  },
  {
    number: "03",
    title: "Selection Process",
    subtitle: "THE NEXT MILESTONE",
    description:
      "Follow the school's prescribed interaction, assessment and selection procedure.",
    detail: "ASSESSMENT",
    icon: "✦",
  },
  {
    number: "04",
    title: "Confirm Admission",
    subtitle: "BEGIN THE JOURNEY",
    description:
      "Complete the required formalities and receive further instructions from the admission office.",
    detail: "CONFIRMATION",
    icon: "✓",
  },
];

export default function AdmissionSection() {
  const sectionRef = useRef(null);
  const progressRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".admission-hero",
            start: "top 75%",
          },
        })
        .from(".admission-kicker", {
          y: 25,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".admission-heading span",
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.15,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".admission-hero-copy, .admission-stamp",
          {
            y: 25,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.4"
        );

      // Timeline progress
      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".admission-journey",
            start: "top 60%",
            end: "bottom 75%",
            scrub: 1,
          },
        }
      );

      // Step reveals
      gsap.utils.toArray(".admission-step").forEach((step, index) => {
        const content = step.querySelector(".admission-step-content");
        const visual = step.querySelector(".admission-step-visual");

        gsap.from(content, {
          x: index % 2 === 0 ? 55 : -55,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from(visual, {
          scale: 0.8,
          rotate: index % 2 === 0 ? 8 : -8,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: step,
            start: "top 78%",
            toggleActions: "play none none reverse",
          },
        });
      });

      gsap.from(".admission-cta-inner > *", {
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".admission-cta",
          start: "top 75%",
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="admission-section" ref={sectionRef}>
      <style>{`
        .admission-section {
          --ad-green: #173c32;
          --ad-dark: #102c25;
          --ad-gold: #c8a45d;
          --ad-cream: #f3f0e7;
          background: var(--ad-cream);
          color: var(--ad-dark);
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .admission-section * {
          box-sizing: border-box;
        }

        /* HERO */

        .admission-hero {
          min-height: 560px;
          padding: 105px 8%;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          color: white;
          background:
            radial-gradient(circle at 80% 50%, rgba(200,164,93,.15), transparent 25%),
            var(--ad-dark);
        }

        .admission-hero::after {
          content: "ADMISSION";
          position: absolute;
          right: -3%;
          bottom: -17%;
          color: rgba(255,255,255,.035);
          font-size: clamp(110px, 22vw, 300px);
          font-weight: 900;
          letter-spacing: -.09em;
          line-height: 1;
          pointer-events: none;
        }

        .admission-hero-inner {
          width: 100%;
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 50px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .admission-kicker {
          color: var(--ad-gold);
          font-size: 10px;
          letter-spacing: 4px;
          font-weight: 700;
          display: flex;
          gap: 13px;
          align-items: center;
        }

        .admission-kicker::before {
          content: "";
          width: 38px;
          height: 1px;
          background: var(--ad-gold);
        }

        .admission-heading {
          margin: 28px 0 0;
          font-family: 'Playfair Display', serif;
          font-size: clamp(65px, 8vw, 112px);
          font-weight: 500;
          line-height: .95;
          letter-spacing: -4px;
        }

        .admission-heading span {
          display: block;
          overflow: hidden;
          padding-bottom: 6px;
        }

        .admission-heading em {
          color: var(--ad-gold);
          font-weight: 500;
        }

        .admission-hero-copy {
          max-width: 510px;
          margin-top: 28px;
          color: rgba(255,255,255,.65);
          font-size: 14px;
          line-height: 1.9;
        }

        .admission-stamp {
          width: 220px;
          height: 220px;
          border: 1px solid rgba(200,164,93,.55);
          border-radius: 50%;
          display: grid;
          place-items: center;
          position: relative;
          justify-self: center;
          background: radial-gradient(circle, rgba(200,164,93,.13), transparent 70%);
        }

        .admission-stamp::before {
          content: "";
          position: absolute;
          inset: 12px;
          border: 1px dashed rgba(200,164,93,.65);
          border-radius: 50%;
        }

        .admission-stamp-inner {
          text-align: center;
          color: var(--ad-gold);
        }

        .admission-stamp-inner strong {
          display: block;
          font-family: 'Playfair Display', serif;
          font-size: 42px;
          font-weight: 500;
        }

        .admission-stamp-inner small {
          display: block;
          margin-top: 8px;
          font-size: 8px;
          letter-spacing: 3px;
        }

        /* JOURNEY */

        .admission-journey {
          position: relative;
          max-width: 1250px;
          margin: auto;
          padding: 110px 8% 125px;
        }

        .admission-section-heading {
          max-width: 650px;
          margin-bottom: 85px;
        }

        .admission-section-heading small {
          color: #99783e;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .admission-section-heading h2 {
          margin: 18px 0;
          font-family: 'Playfair Display', serif;
          font-size: clamp(45px, 6vw, 72px);
          font-weight: 500;
          line-height: 1.05;
        }

        .admission-section-heading p {
          max-width: 500px;
          color: #68736d;
          font-size: 13px;
          line-height: 1.9;
        }

        .admission-timeline {
          position: absolute;
          top: 330px;
          bottom: 180px;
          left: 50%;
          width: 1px;
          background: rgba(23,60,50,.15);
          transform: translateX(-50%);
        }

        .admission-timeline-fill {
          width: 2px;
          height: 100%;
          background: var(--ad-gold);
          transform: scaleY(0);
          transform-origin: top;
        }

        .admission-step {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 100px 1fr;
          align-items: center;
          gap: 25px;
          min-height: 290px;
          margin-bottom: 35px;
        }

        .admission-step:nth-child(even) .admission-step-content {
          grid-column: 3;
          grid-row: 1;
        }

        .admission-step:nth-child(even) .admission-step-visual {
          grid-column: 1;
          grid-row: 1;
        }

        .admission-step-content {
          padding: 25px 15px;
        }

        .admission-step:nth-child(odd) .admission-step-content {
          grid-column: 1;
          text-align: right;
        }

        .admission-step:nth-child(odd) .admission-step-visual {
          grid-column: 3;
        }

        .admission-step-content small {
          color: #99783e;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .admission-step-content h3 {
          margin: 15px 0;
          color: var(--ad-dark);
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 3.5vw, 46px);
          font-weight: 500;
          line-height: 1.08;
        }

        .admission-step-content p {
          color: #68736d;
          font-size: 13px;
          line-height: 1.9;
          max-width: 390px;
          margin: 0;
        }

        .admission-step:nth-child(odd) .admission-step-content p {
          margin-left: auto;
        }

        .admission-step-visual {
          grid-column: 2;
          grid-row: 1;
          width: 100px;
          height: 100px;
          justify-self: center;
          z-index: 2;
          position: relative;
          display: grid;
          place-items: center;
          border: 1px solid rgba(200,164,93,.7);
          border-radius: 50%;
          background: var(--ad-cream);
          box-shadow: 0 15px 35px rgba(16,44,37,.08);
        }

        .admission-step-visual::before {
          content: "";
          position: absolute;
          inset: 9px;
          border: 1px dashed rgba(200,164,93,.7);
          border-radius: 50%;
        }

        .admission-step-visual span {
          color: var(--ad-green);
          font-family: 'Playfair Display', serif;
          font-size: 34px;
        }

        .admission-step-visual small {
          position: absolute;
          bottom: -27px;
          color: #99783e;
          font-size: 8px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        /* CTA */

        .admission-cta {
          position: relative;
          overflow: hidden;
          padding: 95px 8%;
          color: white;
          text-align: center;
          background:
            radial-gradient(circle at 50% 0%, rgba(200,164,93,.17), transparent 38%),
            var(--ad-green);
        }

        .admission-cta-inner {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: auto;
        }

        .admission-cta small {
          color: var(--ad-gold);
          font-size: 10px;
          letter-spacing: 4px;
          font-weight: 700;
        }

        .admission-cta h2 {
          margin: 22px 0;
          font-family: 'Playfair Display', serif;
          font-size: clamp(43px, 6vw, 75px);
          font-weight: 500;
          line-height: 1.08;
        }

        .admission-cta p {
          max-width: 560px;
          margin: auto;
          color: rgba(255,255,255,.65);
          font-size: 13px;
          line-height: 1.9;
        }

        .admission-cta a {
          display: inline-flex;
          align-items: center;
          gap: 20px;
          margin-top: 32px;
          padding: 16px 25px;
          color: var(--ad-dark);
          background: var(--ad-gold);
          text-decoration: none;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
          transition: .3s ease;
        }

        .admission-cta a:hover {
          background: #e1c47f;
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,.18);
        }

        .admission-cta a span {
          font-size: 18px;
        }

        @media (max-width: 899px) {
          .admission-hero {
            padding: 90px 7%;
          }

          .admission-hero-inner {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .admission-heading {
            font-size: clamp(62px, 12vw, 90px);
          }

          .admission-stamp {
            width: 165px;
            height: 165px;
            justify-self: start;
          }

          .admission-stamp-inner strong {
            font-size: 32px;
          }

          .admission-journey {
            padding: 85px 7%;
          }

          .admission-section-heading {
            margin-bottom: 55px;
          }

          .admission-timeline {
            left: 40px;
            top: 300px;
            bottom: 150px;
          }

          .admission-step,
          .admission-step:nth-child(even) {
            grid-template-columns: 80px 1fr;
            gap: 20px;
            min-height: 230px;
            margin-bottom: 30px;
          }

          .admission-step-visual,
          .admission-step:nth-child(even) .admission-step-visual,
          .admission-step:nth-child(odd) .admission-step-visual {
            grid-column: 1;
            grid-row: 1;
            width: 75px;
            height: 75px;
          }

          .admission-step-visual span {
            font-size: 27px;
          }

          .admission-step-content,
          .admission-step:nth-child(even) .admission-step-content,
          .admission-step:nth-child(odd) .admission-step-content {
            grid-column: 2;
            grid-row: 1;
            text-align: left;
            padding: 15px 0;
          }

          .admission-step-content p,
          .admission-step:nth-child(odd) .admission-step-content p {
            margin-left: 0;
          }

          .admission-step-content h3 {
            font-size: 32px;
          }

          .admission-cta {
            padding: 80px 7%;
          }
        }

        @media (max-width: 480px) {
          .admission-kicker {
            font-size: 9px;
            letter-spacing: 2px;
          }

          .admission-heading {
            font-size: 58px;
            letter-spacing: -3px;
          }

          .admission-hero-copy {
            font-size: 13px;
          }

          .admission-timeline {
            left: 35px;
          }

          .admission-step,
          .admission-step:nth-child(even) {
            grid-template-columns: 68px 1fr;
            gap: 15px;
          }

          .admission-step-visual,
          .admission-step:nth-child(even) .admission-step-visual,
          .admission-step:nth-child(odd) .admission-step-visual {
            width: 65px;
            height: 65px;
          }

          .admission-step-content h3 {
            font-size: 27px;
          }

          .admission-step-content p {
            font-size: 12px;
          }

          .admission-cta h2 {
            font-size: 43px;
          }
        }
      `}</style>

      {/* HERO */}
      <div className="admission-hero">
        <div className="admission-hero-inner">
          <div>
            <div className="admission-kicker">
              ADMISSIONS / THE NEXT CHAPTER
            </div>

            <h2 className="admission-heading">
              <span>Your Journey</span>
              <span>
                <em>Begins Here.</em>
              </span>
            </h2>

            <p className="admission-hero-copy">
              Every great journey starts with a single step.
              Discover the admission pathway and take the first
              step towards becoming part of our academy.
            </p>
          </div>

          <div className="admission-stamp">
            <div className="admission-stamp-inner">
              <strong>NSBBMS</strong>
              <small>ADMISSION JOURNEY</small>
            </div>
          </div>
        </div>
      </div>

      {/* ADMISSION PROCESS */}
      <div className="admission-journey">
        <div className="admission-section-heading">
          <small>FOUR STEPS. ONE NEW BEGINNING.</small>
          <h2>The path to becoming a cadet.</h2>
          <p>
            Explore the key stages of the admission journey.
            Contact the school for the current eligibility,
            documents and selection requirements.
          </p>
        </div>

        <div className="admission-timeline">
          <div
            className="admission-timeline-fill"
            ref={progressRef}
          />
        </div>

        {admissionSteps.map((step) => (
          <div className="admission-step" key={step.number}>
            <div className="admission-step-content">
              <small>{step.subtitle}</small>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

            <div className="admission-step-visual">
              <span>{step.icon}</span>
              <small>{step.number}</small>
            </div>
          </div>
        ))}
      </div>

      {/* FINAL CTA */}
      <div className="admission-cta">
        <div className="admission-cta-inner">
          <small>TAKE THE FIRST STEP</small>

          <h2>
            Ready to begin
            <br />
            a new chapter?
          </h2>

          <p>
            Connect with the admission office to learn more
            about the admission process and requirements.
          </p>

          <a href="/contact">
            CONTACT ADMISSION OFFICE <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}