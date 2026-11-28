
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const revealItems = gsap.utils.toArray(".footer-reveal");

      gsap.fromTo(
        revealItems,
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".footer-orbit",
        {
          rotation: -25,
          scale: 0.8,
          opacity: 0,
        },
        {
          rotation: 0,
          scale: 1,
          opacity: 0.7,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About the Academy", href: "#about" },
    { label: "Our Experience", href: "#experience" },
    { label: "Our Approach", href: "#approach" },
    { label: "Campus Life", href: "#campus-life" },
  ];

  const academyLinks = [
    { label: "Achievements", href: "#achievements" },
    { label: "Admission Process", href: "#admissions" },
    { label: "Parent Feedback", href: "#testimonials" },
    { label: "Contact Us", href: "#contact" },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="academy-footer" ref={footerRef}>
      <style>{`
        .academy-footer {
          position: relative;
          overflow: hidden;
          background: #1e3932;
          color: #fff;
          padding: 100px 7% 28px;
          isolation: isolate;
        }

        .academy-footer * {
          box-sizing: border-box;
        }

        .footer-top-line {
          position: absolute;
          top: 0;
          left: 7%;
          right: 7%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(198,166,91,0.8),
            transparent
          );
        }

        .footer-glow {
          position: absolute;
          width: 550px;
          height: 550px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(75,130,108,0.2),
            transparent 70%
          );
          top: -260px;
          right: -120px;
          z-index: -1;
          pointer-events: none;
        }

        .footer-orbit {
          position: absolute;
          width: 390px;
          height: 390px;
          border: 1px solid rgba(198,166,91,0.17);
          border-radius: 50%;
          right: -90px;
          top: 40px;
          pointer-events: none;
          z-index: -1;
        }

        .footer-orbit::before,
        .footer-orbit::after {
          content: "";
          position: absolute;
          border: 1px solid rgba(198,166,91,0.12);
          border-radius: 50%;
        }

        .footer-orbit::before {
          inset: 35px;
        }

        .footer-orbit::after {
          inset: 75px;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr 0.8fr 0.8fr 1fr;
          gap: 55px;
          position: relative;
          z-index: 1;
          padding-bottom: 75px;
        }

        .footer-brand {
          max-width: 390px;
        }

        .footer-brand-mark {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 27px;
        }

        .footer-emblem {
          width: 55px;
          height: 55px;
          border: 1px solid rgba(198,166,91,0.8);
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #d8bd7b;
          font-family: "Playfair Display", serif;
          font-size: 24px;
          flex-shrink: 0;
          position: relative;
        }

        .footer-emblem::after {
          content: "";
          position: absolute;
          inset: 5px;
          border: 1px solid rgba(198,166,91,0.35);
          border-radius: 50%;
        }

        .footer-brand-name {
          font-family: "Playfair Display", serif;
          font-size: 19px;
          line-height: 1.35;
          color: #fff;
          margin: 0;
        }

        .footer-brand-subtitle {
          color: #c6a65b;
          text-transform: uppercase;
          letter-spacing: 2.5px;
          font-size: 9px;
          margin-top: 5px;
        }

        .footer-description {
          color: rgba(255,255,255,0.65);
          font-size: 13px;
          line-height: 1.9;
          max-width: 350px;
          margin: 0;
        }

        .footer-motto {
          margin-top: 27px;
          padding-left: 16px;
          border-left: 2px solid #c6a65b;
          color: #e3d3a8;
          font-family: "Playfair Display", serif;
          font-style: italic;
          font-size: 17px;
          line-height: 1.5;
        }

        .footer-socials {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-top: 25px;
        }

        .footer-social-link {
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          border: 1px solid transparent;
          border-radius: 50%;
          text-decoration: none;
          transition: color .3s ease, background .3s ease,
            border-color .3s ease, transform .3s ease, box-shadow .3s ease;
        }

        .footer-social-link.instagram {
          background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
          box-shadow: 0 5px 16px rgba(214,36,159,.2);
        }

        .footer-social-link.facebook {
          background: #1877f2;
          box-shadow: 0 5px 16px rgba(24,119,242,.2);
        }

        .footer-social-link svg {
          width: 18px;
          height: 18px;
          display: block;
        }

        .footer-social-link:hover {
          color: #ffffff;
          transform: translateY(-5px) rotate(-5deg) scale(1.06);
        }

        .footer-social-link.instagram:hover {
          background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%);
          box-shadow: 0 9px 22px rgba(214,36,159,.35);
        }

        .footer-social-link.facebook:hover {
          background: #0866ff;
          box-shadow: 0 9px 22px rgba(24,119,242,.35);
        }

        .footer-social-label {
          color: rgba(255,255,255,.48);
          font-size: 9px;
          letter-spacing: 1.7px;
          text-transform: uppercase;
          margin: 25px 0 0;
        }

        .footer-column h4 {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: #d5b96f;
          margin: 9px 0 27px;
          font-weight: 600;
        }

        .footer-link-list {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .footer-link {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          gap: 9px;
          text-decoration: none;
          color: rgba(255,255,255,0.68);
          font-size: 13px;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .footer-link::before {
          content: "";
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #c6a65b;
          opacity: 0;
          transform: translateX(-5px);
          transition: all 0.3s ease;
        }

        .footer-link:hover {
          color: #fff;
          transform: translateX(5px);
        }

        .footer-link:hover::before {
          opacity: 1;
          transform: translateX(0);
        }

        .footer-location-card {
          border: 1px solid rgba(255,255,255,0.13);
          background: rgba(255,255,255,0.045);
          padding: 22px;
          margin-top: 0;
        }

        .footer-location-icon {
          width: 38px;
          height: 38px;
          border: 1px solid rgba(198,166,91,0.5);
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: #d8bd7b;
          font-size: 17px;
          margin-bottom: 17px;
        }

        .footer-location-card h5 {
          font-family: "Playfair Display", serif;
          font-size: 19px;
          color: #fff;
          margin: 0 0 9px;
          font-weight: 400;
        }

        .footer-location-card p {
          color: rgba(255,255,255,0.62);
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 17px;
        }

        .footer-location-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #d8bd7b;
          text-decoration: none;
          font-size: 11px;
          letter-spacing: 1px;
          text-transform: uppercase;
          transition: gap 0.3s ease;
        }

        .footer-location-link:hover {
          color: #fff;
          gap: 13px;
        }

        .footer-cta {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
          padding: 32px 38px;
          background: #29483f;
          border: 1px solid rgba(198,166,91,0.28);
          margin-bottom: 55px;
        }

        .footer-cta-label {
          color: #d5b96f;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 9px;
        }

        .footer-cta h3 {
          font-family: "Playfair Display", serif;
          color: #fff;
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 400;
          margin: 0;
        }

        .footer-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 16px 23px;
          background: #c6a65b;
          color: #1e3932;
          text-decoration: none;
          text-transform: uppercase;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.4px;
          white-space: nowrap;
          transition: background 0.3s ease, transform 0.3s ease;
        }

        .footer-cta-button:hover {
          background: #e0c77f;
          color: #1e3932;
          transform: translateY(-3px);
        }

        .footer-bottom {
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(255,255,255,0.13);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .footer-copyright {
          color: rgba(255,255,255,0.48);
          font-size: 11px;
          line-height: 1.7;
          margin: 0;
        }

        .footer-bottom-note {
          color: rgba(255,255,255,0.48);
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin: 0;
        }

        .footer-back-top {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 0;
          background: transparent;
          color: #d8bd7b;
          font-size: 10px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .footer-back-top:hover {
          color: #fff;
          transform: translateY(-3px);
        }

        .footer-back-top span {
          width: 30px;
          height: 30px;
          border: 1px solid rgba(198,166,91,0.5);
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 15px;
        }

        @media (max-width: 1100px) {
          .footer-main {
            grid-template-columns: 1.3fr 1fr 1fr;
            gap: 45px 35px;
          }

          .footer-location-column {
            grid-column: 2 / 4;
          }

          .footer-location-card {
            max-width: 360px;
          }
        }

        @media (max-width: 767px) {
          .academy-footer {
            padding: 75px 6% 24px;
          }

          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 42px 25px;
            padding-bottom: 48px;
          }

          .footer-brand {
            grid-column: 1 / -1;
            max-width: 100%;
          }

          .footer-description {
            max-width: 480px;
          }

          .footer-socials {
            margin-top: 21px;
          }

          .footer-column h4 {
            margin-bottom: 20px;
          }

          .footer-location-column {
            grid-column: 1 / -1;
          }

          .footer-location-card {
            max-width: 100%;
          }

          .footer-cta {
            padding: 27px 23px;
            align-items: flex-start;
            flex-direction: column;
            gap: 22px;
            margin-bottom: 40px;
          }

          .footer-orbit {
            width: 280px;
            height: 280px;
            right: -150px;
            top: 20px;
          }

          .footer-bottom {
            flex-wrap: wrap;
            justify-content: space-between;
          }

          .footer-bottom-note {
            display: none;
          }
        }

        @media (max-width: 420px) {
          .footer-main {
            column-gap: 15px;
          }

          .footer-brand-name {
            font-size: 16px;
          }

          .footer-link {
            font-size: 12px;
          }

          .footer-cta-button {
            width: 100%;
          }

          .footer-bottom {
            align-items: flex-start;
          }

          .footer-back-top {
            font-size: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .academy-footer *,
          .academy-footer *::before,
          .academy-footer *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="footer-top-line" />
      <div className="footer-glow" />
      <div className="footer-orbit" />

      {/* Main footer content */}
      <div className="footer-main">
        <div className="footer-brand footer-reveal">
          <div className="footer-brand-mark">
            <div className="footer-emblem">N</div>

            <div>
              <h3 className="footer-brand-name">
                Netaji Subhashchandra
                <br />
                Bose Boys' Military School
              </h3>
              <div className="footer-brand-subtitle">
                Phulgaon · Pune
              </div>
            </div>
          </div>

          <p className="footer-description">
            An academy committed to creating an environment where
            education, discipline and personal growth come together
            to prepare students for the responsibilities of tomorrow.
          </p>

          <div className="footer-motto">
            Building Courage. Shaping Tomorrow.
          </div>

          <p className="footer-social-label">Follow the Academy</p>
          <div className="footer-socials footer-reveal" aria-label="Social media links">
            <a
              className="footer-social-link instagram"
              href="https://www.instagram.com/nsbbms_official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
            </a>

            <a
              className="footer-social-link facebook"
              href="https://www.facebook.com/nsbbms.official/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-8.2h2.8l.42-3.2H13.5V7.55c0-.93.26-1.56 1.6-1.56h1.71V3.13A22.4 22.4 0 0 0 14.32 3c-2.47 0-4.16 1.51-4.16 4.28V9.6H7.37v3.2h2.79V21h3.34Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-column footer-reveal">
          <h4>Explore</h4>

          <div className="footer-link-list">
            {quickLinks.map((link) => (
              <a
                className="footer-link"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column footer-reveal">
          <h4>Discover</h4>

          <div className="footer-link-list">
            {academyLinks.map((link) => (
              <a
                className="footer-link"
                href={link.href}
                key={link.label}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-column footer-location-column footer-reveal">
          <h4>Find Our Academy</h4>

          <div className="footer-location-card">
            <div className="footer-location-icon">⌖</div>

            <h5>Visit Our Campus</h5>

            <p>
              Netaji Subhashchandra Bose Boys' Military School,
              Phulgaon, Pune, Maharashtra, India.
            </p>

            <a
              className="footer-location-link"
              href="https://www.google.com/maps/search/?api=1&query=Netaji+Subhashchandra+Bose+Boys+Military+School+Phulgaon+Pune"
              target="_blank"
              rel="noreferrer"
            >
              Explore Location <span>↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Admission call to action */}
      <div className="footer-cta footer-reveal">
        <div>
          <div className="footer-cta-label">
            Your next chapter starts here
          </div>

          <h3>Take the First Step Towards Your Future.</h3>
        </div>

        <a className="footer-cta-button" href="#contact">
          Admission Enquiry <span>↗</span>
        </a>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()} Netaji Subhashchandra Bose Boys'
          Military School. All rights reserved.
        </p>

        <p className="footer-bottom-note">
          Discipline · Knowledge · Leadership
        </p>

        <button
          className="footer-back-top"
          onClick={scrollToTop}
          type="button"
        >
          Back to Top <span>↑</span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
