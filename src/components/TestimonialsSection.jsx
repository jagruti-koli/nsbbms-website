
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "The school environment encourages students to discover their potential and make every day meaningful.",
    role: "PARENT PERSPECTIVE",
    number: "01",
  },
  {
    quote:
      "A memorable school journey is built through experiences, opportunities and the people who guide us.",
    role: "STUDENT PERSPECTIVE",
    number: "02",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: ".voice-heading",
            start: "top 78%",
          },
        })
        .from(".voice-kicker", {
          y: 25,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".voice-title",
          {
            y: 65,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".voice-intro",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        );

      gsap.from(".featured-voice", {
        y: 90,
        opacity: 0,
        scale: 0.96,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-voice",
          start: "top 78%",
        },
      });

      gsap.from(".voice-photo", {
        scale: 1.2,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".featured-voice",
          start: "top 78%",
        },
      });

      gsap.from(".voice-card", {
        y: 70,
        opacity: 0,
        rotate: (index) => (index === 0 ? -3 : 3),
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".voice-cards",
          start: "top 82%",
        },
        clearProps: "transform",
      });

      gsap.to(".voice-quote-mark", {
        y: -14,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.from(".voice-footer", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".voice-footer",
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="voices-section" ref={sectionRef}>
      <style>{`
        .voices-section {
          --voice-green: #173c32;
          --voice-deep: #102c25;
          --voice-gold: #c8a45d;
          --voice-cream: #f3f0e7;
          background: var(--voice-cream);
          color: var(--voice-deep);
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }

        .voices-section * {
          box-sizing: border-box;
        }

        /* HEADER */

        .voice-heading {
          max-width: 1250px;
          margin: auto;
          padding: 115px 8% 65px;
        }

        .voice-kicker {
          display: flex;
          align-items: center;
          gap: 13px;
          color: #99783e;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 4px;
        }

        .voice-kicker::before {
          content: "";
          width: 38px;
          height: 1px;
          background: var(--voice-gold);
        }

        .voice-heading-row {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 35px;
          margin-top: 22px;
        }

        .voice-title {
          margin: 0;
          font-family: 'Playfair Display', serif;
          font-size: clamp(55px, 7vw, 88px);
          line-height: .98;
          font-weight: 500;
          letter-spacing: -3px;
        }

        .voice-title em {
          color: #a98243;
          font-weight: 500;
        }

        .voice-intro {
          max-width: 330px;
          color: #68736d;
          font-size: 13px;
          line-height: 1.9;
          padding-bottom: 8px;
        }

        /* FEATURED TESTIMONIAL */

        .featured-voice {
          position: relative;
          max-width: 1250px;
          min-height: 510px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 48% 52%;
          overflow: hidden;
          background: var(--voice-deep);
          color: white;
        }

        .voice-photo-wrap {
          position: relative;
          min-height: 510px;
          overflow: hidden;
        }

        .voice-photo {
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          object-fit: cover;
          filter: saturate(.75);
        }

        .voice-photo-wrap::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(8,27,21,.65), transparent 60%);
        }

        .voice-photo-label {
          position: absolute;
          z-index: 2;
          bottom: 28px;
          left: 30px;
          color: white;
          font-size: 9px;
          letter-spacing: 3px;
        }

        .voice-feature-content {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 70px 11%;
          background:
            radial-gradient(circle at 90% 15%, rgba(200,164,93,.13), transparent 30%),
            var(--voice-deep);
        }

        .voice-quote-mark {
          position: absolute;
          top: 22px;
          right: 38px;
          color: rgba(200,164,93,.2);
          font-family: 'Playfair Display', serif;
          font-size: 190px;
          line-height: 1;
        }

        .voice-feature-label {
          position: relative;
          z-index: 1;
          color: var(--voice-gold);
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .voice-feature-content blockquote {
          position: relative;
          z-index: 1;
          margin: 30px 0;
          color: rgba(255,255,255,.94);
          font-family: 'Playfair Display', serif;
          font-size: clamp(27px, 3.2vw, 43px);
          line-height: 1.35;
          font-weight: 400;
        }

        .voice-divider {
          width: 48px;
          height: 1px;
          background: var(--voice-gold);
        }

        .voice-author {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 25px;
        }

        .voice-author-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(200,164,93,.6);
          border-radius: 50%;
          color: var(--voice-gold);
          font-family: 'Playfair Display', serif;
          font-size: 20px;
        }

        .voice-author strong {
          display: block;
          color: white;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .voice-author small {
          display: block;
          margin-top: 5px;
          color: rgba(255,255,255,.5);
          font-size: 9px;
          letter-spacing: 2px;
        }

        /* SMALL FEEDBACK PANELS */

        .voice-cards {
          max-width: 1250px;
          margin: auto;
          padding: 65px 0 100px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .voice-card {
          position: relative;
          min-height: 285px;
          padding: 40px;
          overflow: hidden;
          border: 1px solid rgba(23,60,50,.13);
          background: rgba(255,255,255,.55);
        }

        .voice-card:nth-child(2) {
          background: #e9e6dc;
        }

        .voice-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .voice-card-number {
          color: #a98243;
          font-family: 'Playfair Display', serif;
          font-size: 30px;
        }

        .voice-card-type {
          color: #99783e;
          font-size: 9px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .voice-card blockquote {
          position: relative;
          z-index: 1;
          margin: 25px 0 28px;
          max-width: 470px;
          color: var(--voice-deep);
          font-family: 'Playfair Display', serif;
          font-size: clamp(22px, 2.5vw, 31px);
          line-height: 1.45;
        }

        .voice-card-bottom {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #65716a;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .voice-card-bottom::before {
          content: "";
          width: 28px;
          height: 1px;
          background: var(--voice-gold);
        }

        .voice-card-watermark {
          position: absolute;
          right: 18px;
          bottom: -65px;
          color: rgba(23,60,50,.045);
          font-family: 'Playfair Display', serif;
          font-size: 190px;
          pointer-events: none;
        }

        /* FOOTER STRIP */

        .voice-footer {
          padding: 25px 8%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 18px;
          background: var(--voice-green);
          color: rgba(255,255,255,.75);
          text-align: center;
          font-size: 9px;
          letter-spacing: 3px;
        }

        .voice-footer span {
          color: var(--voice-gold);
          font-size: 15px;
        }

        @media (max-width: 899px) {
          .voice-heading {
            padding: 85px 7% 45px;
          }

          .voice-heading-row {
            display: block;
          }

          .voice-title {
            font-size: clamp(55px, 10vw, 75px);
          }

          .voice-intro {
            margin-top: 22px;
          }

          .featured-voice {
            margin: 0 7%;
            grid-template-columns: 1fr;
          }

          .voice-photo-wrap {
            min-height: 360px;
          }

          .voice-feature-content {
            min-height: 400px;
            padding: 55px 8%;
          }

          .voice-cards {
            padding: 45px 7% 75px;
            gap: 16px;
          }

          .voice-card {
            padding: 30px;
          }
        }

        @media (max-width: 600px) {
          .voice-kicker {
            font-size: 9px;
            letter-spacing: 2px;
          }

          .voice-title {
            font-size: 55px;
          }

          .voice-photo-wrap {
            min-height: 280px;
          }

          .voice-feature-content {
            min-height: 360px;
            padding: 48px 25px;
          }

          .voice-feature-content blockquote {
            font-size: 28px;
          }

          .voice-quote-mark {
            font-size: 140px;
          }

          .voice-cards {
            grid-template-columns: 1fr;
          }

          .voice-card {
            min-height: 250px;
            padding: 28px;
          }

          .voice-card blockquote {
            font-size: 25px;
          }

          .voice-footer {
            font-size: 8px;
            letter-spacing: 2px;
          }
        }
      `}</style>

      {/* HEADING */}
      <div className="voice-heading">
        <div className="voice-kicker">
          VOICES OF THE ACADEMY
        </div>

        <div className="voice-heading-row">
          <h2 className="voice-title">
            Beyond the
            <br />
            <em>classroom.</em>
          </h2>

          <p className="voice-intro">
            Every school journey creates memories, experiences
            and relationships. Discover the voices that make
            an academy community special.
          </p>
        </div>
      </div>

      {/* FEATURED FEEDBACK */}
      <div className="featured-voice">
        <div className="voice-photo-wrap">
          <img
            className="voice-photo"
            src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85"
            alt="Students learning together"
            loading="lazy"
          />

          <div className="voice-photo-label">
            A COMMUNITY THAT INSPIRES
          </div>
        </div>

        <div className="voice-feature-content">
          <div className="voice-quote-mark">“</div>

          <div className="voice-feature-label">
            A PARENT'S PERSPECTIVE
          </div>

          <blockquote>
            "A meaningful school experience is one that
            encourages children to grow, explore and believe
            in their own potential."
          </blockquote>

          <div className="voice-divider" />

          <div className="voice-author">
            <div className="voice-author-icon">P</div>
            <div>
              <strong>Parent Feedback</strong>
              <small>SAMPLE TESTIMONIAL</small>
            </div>
          </div>
        </div>
      </div>

      {/* SECONDARY FEEDBACK */}
      <div className="voice-cards">
        {testimonials.map((item) => (
          <article className="voice-card" key={item.number}>
            <div className="voice-card-top">
              <span className="voice-card-number">
                {item.number}
              </span>

              <span className="voice-card-type">
                {item.role}
              </span>
            </div>

            <blockquote>
              "{item.quote}"
            </blockquote>

            <div className="voice-card-bottom">
              SAMPLE FEEDBACK
            </div>

            <div className="voice-card-watermark">
              “
            </div>
          </article>
        ))}
      </div>

      {/* CLOSING STRIP */}
      <div className="voice-footer">
        <span>✦</span>
        ONE COMMUNITY. MANY STORIES. ONE SHARED JOURNEY.
        <span>✦</span>
      </div>
    </section>
  );
}