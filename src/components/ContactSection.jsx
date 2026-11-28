
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiry: "Admission Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const mapQuery = encodeURIComponent(
    "Netaji Subhashchandra Bose Boys Military School, Phulgaon, Pune, Maharashtra"
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const reveal = (target, options = {}) => {
        gsap.from(target, {
          y: 45,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: target,
            start: "top 88%",
            once: true,
          },
          ...options,
        });
      };

      gsap.from(".contact-kicker", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".contact-title-line", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.15,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".contact-hero-side", {
        x: 35,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".contact-main-card", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-main",
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".contact-info-item", {
        x: -25,
        opacity: 0,
        stagger: 0.13,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".contact-info-list",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".contact-form-field", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.65,
        scrollTrigger: {
          trigger: ".contact-form",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".contact-location-card", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-location",
          start: "top 85%",
          once: true,
        },
      });

      mm.add("(min-width: 768px)", () => {
        gsap.to(".contact-decoration-ring", {
          rotation: 360,
          duration: 35,
          repeat: -1,
          ease: "none",
        });

        gsap.to(".contact-decoration-star", {
          y: -14,
          rotation: 12,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".contact-vertical-word", {
          y: -30,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo only: connect this form to the backend API later.
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      enquiry: "Admission Enquiry",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <style>{`
        .contact-section {
          position: relative;
          overflow: hidden;
          padding: 115px 7% 100px;
          background: #f5f4ed;
          color: #263c35;
          font-family: 'Inter', sans-serif;
        }

        .contact-section * {
          box-sizing: border-box;
        }

        .contact-container {
          max-width: 1380px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        /* HERO */

        .contact-hero {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 50px;
          margin-bottom: 65px;
        }

        .contact-kicker {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #286c65;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 25px;
        }

        .contact-kicker::before {
          content: "";
          width: 36px;
          height: 2px;
          background: #c6a65b;
        }

        .contact-title {
          margin: 0;
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 6.5vw, 88px);
          line-height: .99;
          font-weight: 500;
          letter-spacing: -3px;
          color: #263c35;
        }

        .contact-title-mask {
          display: block;
          overflow: hidden;
          padding-bottom: 5px;
        }

        .contact-title-line {
          display: block;
        }

        .contact-title .accent {
          color: #286c65;
          font-style: italic;
        }

        .contact-hero-side {
          max-width: 310px;
          padding-bottom: 8px;
        }

        .contact-hero-side p {
          color: #69766f;
          font-size: 13px;
          line-height: 1.9;
          margin: 0 0 25px;
        }

        .contact-index {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #9b9e91;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-index span {
          width: 45px;
          height: 1px;
          background: #c6a65b;
        }

        /* MAIN CARD */

        .contact-main {
          display: grid;
          grid-template-columns: .88fr 1.12fr;
          min-height: 680px;
          background: #fff;
          box-shadow: 0 30px 90px rgba(38,60,53,.09);
          border: 1px solid rgba(38,60,53,.07);
        }

        /* LEFT SIDE */

        .contact-main-card {
          position: relative;
          overflow: hidden;
          background: #263c35;
          color: white;
          padding: 53px 48px;
          isolation: isolate;
        }

        .contact-main-card::before {
          content: "";
          position: absolute;
          z-index: -1;
          width: 480px;
          height: 480px;
          border: 1px solid rgba(255,255,255,.09);
          border-radius: 50%;
          right: -270px;
          top: 70px;
        }

        .contact-main-card::after {
          content: "";
          position: absolute;
          z-index: -1;
          width: 350px;
          height: 350px;
          border: 1px solid rgba(198,166,91,.18);
          border-radius: 50%;
          right: -205px;
          top: 135px;
        }

        .contact-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .contact-school-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #e1c986;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-school-label::before {
          content: "";
          width: 7px;
          height: 7px;
          background: #c6a65b;
          transform: rotate(45deg);
        }

        .contact-card-number {
          font-family: 'Playfair Display', serif;
          font-size: 19px;
          color: rgba(255,255,255,.45);
        }

        .contact-info-heading {
          margin-top: 65px;
        }

        .contact-info-heading small {
          color: #c6a65b;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .contact-info-heading h3 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(35px, 3.6vw, 49px);
          line-height: 1.16;
          font-weight: 500;
          margin: 17px 0 18px;
          max-width: 430px;
        }

        .contact-info-heading h3 span {
          color: #d6bd7d;
          font-style: italic;
        }

        .contact-info-heading p {
          max-width: 350px;
          color: #bac9c0;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        .contact-info-list {
          display: grid;
          gap: 25px;
          margin-top: 52px;
        }

        .contact-info-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .contact-icon-box {
          width: 43px;
          height: 43px;
          flex: 0 0 43px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(198,166,91,.38);
          color: #dfc27b;
          font-size: 17px;
          transition: background .3s ease, color .3s ease;
        }

        .contact-info-item:hover .contact-icon-box {
          background: #c6a65b;
          color: #263c35;
        }

        .contact-info-item small {
          display: block;
          color: #9eb4a8;
          font-size: 9px;
          letter-spacing: 1.8px;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .contact-info-item strong {
          display: block;
          color: #fff;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.8;
        }

        .contact-vertical-word {
          position: absolute;
          bottom: 12px;
          right: 15px;
          writing-mode: vertical-rl;
          color: rgba(255,255,255,.055);
          font-family: 'Playfair Display', serif;
          font-size: 110px;
          line-height: 1;
          pointer-events: none;
          user-select: none;
        }

        .contact-decoration-ring {
          position: absolute;
          right: 37px;
          top: 285px;
          width: 105px;
          height: 105px;
          border: 1px dashed rgba(198,166,91,.5);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-decoration-ring::after {
          content: "";
          position: absolute;
          top: -4px;
          left: 50%;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #c6a65b;
        }

        .contact-decoration-star {
          position: absolute;
          right: 70px;
          top: 240px;
          color: #c6a65b;
          font-size: 23px;
          pointer-events: none;
        }

        /* FORM SIDE */

        .contact-form-panel {
          position: relative;
          padding: 55px 58px;
          background: #fff;
        }

        .contact-form-heading {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 42px;
        }

        .contact-form-heading small {
          display: block;
          color: #286c65;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 14px;
        }

        .contact-form-heading h3 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(30px, 3vw, 40px);
          font-weight: 500;
          color: #263c35;
          margin: 0 0 10px;
        }

        .contact-form-heading p {
          color: #8a948d;
          font-size: 12px;
          line-height: 1.8;
          margin: 0;
        }

        .contact-form-count {
          font-family: 'Playfair Display', serif;
          color: #e6e4db;
          font-size: 52px;
          line-height: 1;
        }

        .contact-form {
          display: grid;
          gap: 25px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .contact-form-field {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 0;
        }

        .contact-form-field label {
          color: #4d5e55;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .contact-form-field input,
        .contact-form-field select,
        .contact-form-field textarea {
          width: 100%;
          border: 1px solid #e5e8e1;
          background: #fafbf8;
          padding: 15px 14px;
          color: #263c35;
          border-radius: 2px;
          outline: none;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          transition: border-color .3s ease, background .3s ease,
            box-shadow .3s ease;
        }

        .contact-form-field input:focus,
        .contact-form-field select:focus,
        .contact-form-field textarea:focus {
          border-color: #286c65;
          background: #fff;
          box-shadow: 0 5px 20px rgba(40,108,101,.07);
        }

        .contact-form-field input::placeholder,
        .contact-form-field textarea::placeholder {
          color: #aab1aa;
        }

        .contact-form-field select {
          cursor: pointer;
        }

        .contact-form-field textarea {
          min-height: 112px;
          resize: vertical;
        }

        .contact-form-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 3px;
        }

        .contact-form-note {
          max-width: 190px;
          color: #9ba39d;
          font-size: 9px;
          line-height: 1.8;
          margin: 0;
        }

        .contact-submit {
          position: relative;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 22px;
          min-width: 195px;
          padding: 18px 22px;
          border: 1px solid #286c65;
          background: #286c65;
          color: #fff;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.6px;
          cursor: pointer;
          transition: background .35s ease, transform .35s ease;
        }

        .contact-submit::before {
          content: "";
          position: absolute;
          inset: 0;
          background: #263c35;
          transform: translateX(-101%);
          transition: transform .4s ease;
        }

        .contact-submit:hover::before {
          transform: translateX(0);
        }

        .contact-submit:hover {
          transform: translateY(-3px);
        }

        .contact-submit span,
        .contact-submit strong {
          position: relative;
          z-index: 1;
        }

        .contact-submit span {
          font-size: 17px;
          font-weight: 400;
          transition: transform .3s ease;
        }

        .contact-submit:hover span {
          transform: translate(4px,-4px);
        }

        .contact-success {
          padding: 14px 16px;
          background: #edf5ef;
          border-left: 3px solid #286c65;
          color: #286c65;
          font-size: 11px;
          line-height: 1.7;
        }

        /* LOCATION */

        .contact-location {
          margin-top: 90px;
        }

        .contact-location-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 25px;
          margin-bottom: 27px;
        }

        .contact-location-heading small {
          color: #286c65;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .contact-location-heading h3 {
          font-family: 'Playfair Display', serif;
          color: #263c35;
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 500;
          margin: 10px 0 0;
        }

        .contact-location-heading h3 span {
          color: #286c65;
          font-style: italic;
        }

        .contact-location-heading a {
          color: #286c65;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
          text-decoration: none;
          border-bottom: 1px solid #286c65;
          padding-bottom: 8px;
          white-space: nowrap;
          transition: color .3s ease;
        }

        .contact-location-heading a:hover {
          color: #c6a65b;
          border-color: #c6a65b;
        }

        .contact-location-card {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 320px;
          background: #e7eee8;
          border: 1px solid #dce5dc;
          overflow: hidden;
        }

        .contact-map {
          position: relative;
          min-height: 320px;
        }

        .contact-map iframe {
          width: 100%;
          height: 100%;
          min-height: 320px;
          display: block;
          border: 0;
          filter: saturate(.65);
        }

        .contact-map-overlay {
          position: absolute;
          left: 18px;
          bottom: 18px;
          background: #263c35;
          color: #fff;
          padding: 12px 16px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
          pointer-events: none;
        }

        .contact-location-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 45px 55px;
        }

        .contact-location-symbol {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          background: #263c35;
          color: #e1c986;
          font-size: 22px;
          margin-bottom: 25px;
        }

        .contact-location-content small {
          color: #286c65;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .contact-location-content h4 {
          color: #263c35;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 500;
          margin: 12px 0;
        }

        .contact-location-content p {
          color: #6b7970;
          font-size: 12px;
          line-height: 1.8;
          margin: 0 0 22px;
        }

        .contact-location-content a {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #286c65;
          text-decoration: none;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .contact-location-content a span {
          font-size: 18px;
          transition: transform .3s ease;
        }

        .contact-location-content a:hover span {
          transform: translate(4px,-4px);
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {
          .contact-section {
            padding-left: 5%;
            padding-right: 5%;
          }

          .contact-main {
            grid-template-columns: 1fr 1.1fr;
          }

          .contact-main-card {
            padding: 42px 32px;
          }

          .contact-form-panel {
            padding: 42px 32px;
          }

          .contact-decoration-ring {
            right: 20px;
          }

          .contact-location-content {
            padding: 35px;
          }
        }

        @media (max-width: 800px) {
          .contact-hero {
            flex-direction: column;
            align-items: flex-start;
            gap: 25px;
          }

          .contact-hero-side {
            max-width: 500px;
          }

          .contact-main {
            grid-template-columns: 1fr;
          }

          .contact-main-card {
            min-height: 610px;
          }

          .contact-location-card {
            grid-template-columns: 1fr;
          }

          .contact-map {
            min-height: 270px;
          }

          .contact-map iframe {
            min-height: 270px;
          }
        }

        @media (max-width: 550px) {
          .contact-section {
            padding: 75px 5% 70px;
          }

          .contact-title {
            font-size: clamp(43px, 12vw, 60px);
            letter-spacing: -1.8px;
          }

          .contact-main-card {
            min-height: auto;
            padding: 35px 25px 45px;
          }

          .contact-info-heading {
            margin-top: 48px;
          }

          .contact-info-heading h3 {
            font-size: 38px;
          }

          .contact-decoration-ring,
          .contact-decoration-star {
            opacity: .35;
          }

          .contact-info-list {
            margin-top: 40px;
          }

          .contact-form-panel {
            padding: 36px 24px;
          }

          .contact-form-heading {
            margin-bottom: 30px;
          }

          .contact-form-heading h3 {
            font-size: 31px;
          }

          .contact-form-count {
            font-size: 38px;
          }

          .contact-form-row {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .contact-form-bottom {
            flex-direction: column;
            align-items: stretch;
          }

          .contact-form-note {
            max-width: 100%;
          }

          .contact-submit {
            width: 100%;
          }

          .contact-location {
            margin-top: 65px;
          }

          .contact-location-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .contact-location-content {
            padding: 30px 25px;
          }

          .contact-location-content h4 {
            font-size: 29px;
          }

          .contact-vertical-word {
            font-size: 75px;
          }
        }
      `}</style>

      <div className="contact-container">
        {/* HERO */}
        <div className="contact-hero">
          <div>
            <div className="contact-kicker">
              Your Connection To The Academy
            </div>

            <h2 className="contact-title">
              <span className="contact-title-mask">
                <span className="contact-title-line">
                  Let's start
                </span>
              </span>

              <span className="contact-title-mask">
                <span className="contact-title-line accent">
                  something meaningful.
                </span>
              </span>
            </h2>
          </div>

          <div className="contact-hero-side">
            <p>
              Every question is a step towards a brighter future.
              Connect with our academy and discover the opportunities
              that await.
            </p>

            <div className="contact-index">
              01 <span /> CONTACT THE ACADEMY
            </div>
          </div>
        </div>

        {/* MAIN CONTACT AREA */}
        <div className="contact-main">
          {/* INFORMATION */}
          <div className="contact-main-card">
            <div className="contact-card-top">
              <div className="contact-school-label">
                NSBBMS · PHULGAON
              </div>
              <div className="contact-card-number">/ 01</div>
            </div>

            <div className="contact-decoration-ring" />
            <div className="contact-decoration-star">✳</div>
            <div className="contact-vertical-word">ACADEMY</div>

            <div className="contact-info-heading">
              <small>More than a school</small>

              <h3>
                Your future
                <br />
                deserves the
                <br />
                <span>right beginning.</span>
              </h3>

              <p>
                We are here to help parents and students with
                admission-related questions, campus information
                and general enquiries.
              </p>
            </div>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-icon-box">⌖</div>
                <div>
                  <small>Campus Location</small>
                  <strong>
                    Phulgaon, Pune,
                    <br />
                    Maharashtra, India
                  </strong>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-box">✉</div>
                <div>
                  <small>Email</small>
                  <strong>Official email to be added</strong>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-box">◷</div>
                <div>
                  <small>Office Hours</small>
                  <strong>Contact the school for timings</strong>
                </div>
              </div>
            </div>
          </div>

          {/* ENQUIRY FORM */}
          <div className="contact-form-panel">
            <div className="contact-form-heading">
              <div>
                <small>We'd love to hear from you</small>
                <h3>Make an enquiry.</h3>
                <p>
                  Complete the form below to share your enquiry.
                  <br />
                  Our official contact team details can be added here.
                </p>
              </div>

              <div className="contact-form-count">01</div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-form-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-enquiry">Enquiry Type</label>
                  <select
                    id="contact-enquiry"
                    name="enquiry"
                    value={formData.enquiry}
                    onChange={handleChange}
                  >
                    <option>Admission Enquiry</option>
                    <option>Campus Visit</option>
                    <option>General Information</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              {submitted && (
                <div className="contact-success" role="status">
                  Demo submission successful! This form is not yet
                  connected to the school's backend.
                </div>
              )}

              <div className="contact-form-bottom">
                <p className="contact-form-note">
                  * Required fields. Your enquiry will need backend
                  integration before it can be received by the school.
                </p>

                <button type="submit" className="contact-submit">
                  <strong>SUBMIT ENQUIRY</strong>
                  <span>↗</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* LOCATION */}
        <div className="contact-location">
          <div className="contact-location-heading">
            <div>
              <small>Find Your Way To Us</small>
              <h3>
                Come visit <span>our campus.</span>
              </h3>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
            >
              OPEN IN GOOGLE MAPS ↗
            </a>
          </div>

          <div className="contact-location-card">
            <div className="contact-map">
              <iframe
                title="NSBBMS Phulgaon location"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              <div className="contact-map-overlay">
                PHULGAON · PUNE
              </div>
            </div>

            <div className="contact-location-content">
              <div className="contact-location-symbol">⌖</div>

              <small>Our Location</small>

              <h4>
                Netaji Subhashchandra
                <br />
                Bose Boys' Military School
              </h4>

              <p>
                Phulgaon, Pune, Maharashtra, India.
                We look forward to welcoming you to our academy.
              </p>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                GET DIRECTIONS <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
