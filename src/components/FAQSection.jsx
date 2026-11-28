
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqCategories = [
  "All Questions",
  "Admissions",
  "Hostel",
  "Fees",
  "Training",
  "General",
];

const faqData = [
  {
    category: "General",
    question: "Where is the school located?",
    answer:
      "Netaji Subhashchandra Bose Boys' Military School is located in Phulgaon, Pune, Maharashtra. Parents can use the Contact section to find the school's location.",
  },
  {
    category: "General",
    question: "What makes a military school different from a regular school?",
    answer:
      "A military school combines academic education with a structured environment that emphasizes discipline, physical fitness, leadership and personal development. Parents should contact the school for details about its specific training programme.",
  },
  {
    category: "General",
    question: "Is the school residential?",
    answer:
      "The school has hostel facilities. Parents can contact the administration to understand accommodation arrangements, availability and residential admission requirements.",
  },
  {
    category: "Admissions",
    question: "How can I apply for admission?",
    answer:
      "Parents can submit an admission enquiry through the website's Contact section. The admission team can then provide the application procedure, eligibility requirements and next steps.",
  },
  {
    category: "Admissions",
    question: "Which classes are open for admission?",
    answer:
      "Available classes and admission vacancies may vary by academic year. Please contact the school administration for the current admission availability.",
  },
  {
    category: "Admissions",
    question: "Which documents are required for admission?",
    answer:
      "Documents may include the student's previous academic records, birth certificate, photographs and other identity or supporting documents. The school will provide the final document checklist.",
  },
  {
    category: "Admissions",
    question: "Is there an entrance examination or selection process?",
    answer:
      "The admission and selection procedure should be confirmed directly with the school. Please contact the admission office for the current process and any applicable assessments.",
  },
  {
    category: "Hostel",
    question: "What hostel facilities are available?",
    answer:
      "The school provides residential hostel facilities. Parents can contact the administration to learn about room arrangements, accommodation facilities, supervision and other available services.",
  },
  {
    category: "Hostel",
    question: "Are meals provided to hostel students?",
    answer:
      "Parents should confirm the current mess and meal arrangements, food schedule and associated charges with the school administration.",
  },
  {
    category: "Hostel",
    question: "Can parents visit their children in the hostel?",
    answer:
      "Hostel visits are subject to the school's visitation policy. Parents should contact the hostel administration to confirm visiting days, timings and procedures.",
  },
  {
    category: "Hostel",
    question: "What is the daily hostel routine?",
    answer:
      "The residential routine may include study hours, meals, physical activities and rest periods. The official timetable and hostel rules should be obtained from the school.",
  },
  {
    category: "Fees",
    question: "Where can I find the school fee structure?",
    answer:
      "Parents can contact the school administration for the latest approved fee structure. The website's dynamic fee section can display class-wise and academic-year-wise charges once officially provided.",
  },
  {
    category: "Fees",
    question: "Are hostel and mess fees included in the school fees?",
    answer:
      "School tuition, hostel accommodation and mess charges may be separate fee components. Please confirm the applicable fee breakdown with the administration.",
  },
  {
    category: "Fees",
    question: "Can school fees be paid in installments?",
    answer:
      "Installment availability, payment deadlines and accepted payment methods depend on the school's approved fee policy. Please contact the accounts department for confirmation.",
  },
  {
    category: "Fees",
    question: "Are online fee payments available?",
    answer:
      "Parents should confirm the currently accepted payment methods with the school. Online payment options can be introduced through the parent portal if approved by the management.",
  },
  {
    category: "Training",
    question: "What activities are included in military training?",
    answer:
      "Military-oriented school activities may include drill, parade, physical fitness, teamwork and leadership development. The exact activities offered should be confirmed with the school.",
  },
  {
    category: "Training",
    question: "Are sports and physical activities part of student life?",
    answer:
      "Physical development and sports can form an important part of a military school's educational environment. Parents can contact the school for details about its sports facilities and activity schedule.",
  },
  {
    category: "Training",
    question: "How are academics balanced with military training?",
    answer:
      "The school aims to combine academic learning with discipline and physical development. For the actual academic timetable and training schedule, please contact the school.",
  },
];

const FAQSection = () => {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFAQs =
    activeCategory === "All Questions"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-heading-reveal",
        {
          y: 45,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-heading-area",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-visual-reveal",
        {
          x: -50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-main-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-item",
        {
          y: 28,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 88%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".faq-bottom-cta",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".faq-bottom-cta",
            start: "top 90%",
            once: true,
          },
        }
      );

      gsap.to(".faq-ring-outer", {
        rotation: 360,
        duration: 35,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".faq-ring-inner", {
        rotation: -360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item",
        {
          y: 18,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.055,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  const changeCategory = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <section className="academy-faq" id="faq" ref={sectionRef}>
      <style>{`
        .academy-faq {
          position: relative;
          overflow: hidden;
          background: #f5f4ed;
          padding: 115px 7% 105px;
          color: #263c35;
          isolation: isolate;
        }

        .academy-faq * {
          box-sizing: border-box;
        }

        .faq-background-circle {
          position: absolute;
          width: 520px;
          height: 520px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(221,241,235,0.8),
            transparent 70%
          );
          top: 170px;
          left: -300px;
          pointer-events: none;
          z-index: -1;
        }

        .faq-heading-area {
          max-width: 800px;
          margin: 0 auto 70px;
          text-align: center;
        }

        .faq-kicker {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #286c65;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .faq-kicker::before,
        .faq-kicker::after {
          content: "";
          width: 30px;
          height: 1px;
          background: #c6a65b;
        }

        .faq-heading {
          font-family: "Playfair Display", serif;
          font-size: clamp(40px, 5.5vw, 68px);
          font-weight: 400;
          line-height: 1.12;
          letter-spacing: -1.5px;
          color: #263c35;
          margin: 0 0 19px;
        }

        .faq-heading span {
          color: #286c65;
          font-style: italic;
        }

        .faq-heading-description {
          max-width: 570px;
          margin: 0 auto;
          color: #65716c;
          font-size: 14px;
          line-height: 1.9;
        }

        .faq-main-grid {
          display: grid;
          grid-template-columns: 0.78fr 1.22fr;
          gap: 75px;
          align-items: start;
          max-width: 1350px;
          margin: 0 auto;
        }

        .faq-visual {
          position: sticky;
          top: 100px;
          padding: 28px 0;
        }

        .faq-visual-art {
          min-height: 360px;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 35px;
        }

        .faq-orbit {
          width: 290px;
          height: 290px;
          border-radius: 50%;
          border: 1px solid rgba(40,108,101,0.25);
          position: absolute;
          display: grid;
          place-items: center;
        }

        .faq-ring-outer {
          border-style: dashed;
          border-color: rgba(198,166,91,0.75);
          width: 330px;
          height: 330px;
        }

        .faq-ring-inner {
          width: 245px;
          height: 245px;
          border-color: rgba(40,108,101,0.35);
        }

        .faq-compass-core {
          width: 185px;
          height: 185px;
          border-radius: 50%;
          background: #286c65;
          display: flex;
          justify-content: center;
          align-items: center;
          flex-direction: column;
          color: #fff;
          box-shadow: 0 25px 60px rgba(38,60,53,0.2);
          position: relative;
          z-index: 2;
        }

        .faq-compass-symbol {
          font-family: "Playfair Display", serif;
          font-size: 65px;
          line-height: 1;
          color: #e0c77f;
        }

        .faq-compass-label {
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 3px;
          margin-top: 9px;
          color: rgba(255,255,255,0.8);
        }

        .faq-orbit-dot {
          width: 12px;
          height: 12px;
          background: #c6a65b;
          border-radius: 50%;
          position: absolute;
          top: 27px;
          right: 50px;
          box-shadow: 0 0 0 7px rgba(198,166,91,0.12);
        }

        .faq-orbit-dot-two {
          width: 9px;
          height: 9px;
          background: #286c65;
          border-radius: 50%;
          position: absolute;
          bottom: 55px;
          left: 20px;
          box-shadow: 0 0 0 7px rgba(40,108,101,0.1);
        }

        .faq-visual-copy {
          max-width: 400px;
        }

        .faq-visual-copy h3 {
          font-family: "Playfair Display", serif;
          font-size: 31px;
          line-height: 1.25;
          font-weight: 400;
          color: #263c35;
          margin: 0 0 15px;
        }

        .faq-visual-copy p {
          font-size: 13px;
          line-height: 1.9;
          color: #65716c;
          margin: 0;
        }

        .faq-side-note {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 26px;
          color: #286c65;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 700;
        }

        .faq-side-note span {
          width: 35px;
          height: 1px;
          background: #c6a65b;
        }

        .faq-content {
          min-width: 0;
        }

        .faq-filter {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 30px;
        }

        .faq-filter-button {
          border: 1px solid rgba(38,60,53,0.17);
          background: transparent;
          color: #5c6963;
          border-radius: 30px;
          padding: 11px 15px;
          font-family: "Inter", sans-serif;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .faq-filter-button:hover {
          border-color: #286c65;
          color: #286c65;
          transform: translateY(-2px);
        }

        .faq-filter-button.active {
          background: #286c65;
          color: #fff;
          border-color: #286c65;
          box-shadow: 0 6px 18px rgba(40,108,101,0.16);
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .faq-item {
          background: rgba(255,255,255,0.83);
          border: 1px solid rgba(38,60,53,0.09);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .faq-item.open {
          border-color: rgba(40,108,101,0.4);
          box-shadow: 0 12px 32px rgba(38,60,53,0.055);
        }

        .faq-question {
          width: 100%;
          border: 0;
          background: transparent;
          padding: 21px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          text-align: left;
          cursor: pointer;
          color: #263c35;
          font-family: "Inter", sans-serif;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.6;
        }

        .faq-question-text {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .faq-number {
          color: #b18f46;
          font-family: "Playfair Display", serif;
          font-size: 14px;
          flex-shrink: 0;
          padding-top: 1px;
        }

        .faq-toggle {
          width: 30px;
          height: 30px;
          border: 1px solid rgba(40,108,101,0.25);
          border-radius: 50%;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          color: #286c65;
          font-size: 18px;
          font-weight: 400;
          transition: all 0.35s ease;
        }

        .faq-item.open .faq-toggle {
          background: #286c65;
          color: #fff;
          border-color: #286c65;
          transform: rotate(180deg);
        }

        .faq-answer-grid {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 0.4s ease;
        }

        .faq-item.open .faq-answer-grid {
          grid-template-rows: 1fr;
        }

        .faq-answer-inner {
          overflow: hidden;
        }

        .faq-answer {
          padding: 0 55px 22px;
          color: #66736d;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        .faq-category-label {
          display: inline-block;
          margin: 0 0 9px 55px;
          color: #286c65;
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 700;
        }

        .faq-empty {
          padding: 35px;
          text-align: center;
          color: #65716c;
          background: #fff;
          font-size: 13px;
        }

        .faq-bottom-cta {
          max-width: 1350px;
          margin: 75px auto 0;
          padding: 27px 35px;
          background: #263c35;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
          position: relative;
          overflow: hidden;
        }

        .faq-bottom-cta::after {
          content: "?";
          position: absolute;
          right: 31%;
          top: -52px;
          font-family: "Playfair Display", serif;
          font-size: 190px;
          line-height: 1;
          color: rgba(255,255,255,0.035);
          pointer-events: none;
        }

        .faq-cta-copy {
          position: relative;
          z-index: 1;
        }

        .faq-cta-copy span {
          display: block;
          color: #d8bd7b;
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 8px;
        }

        .faq-cta-copy h3 {
          font-family: "Playfair Display", serif;
          color: #fff;
          font-size: clamp(20px, 2.5vw, 29px);
          font-weight: 400;
          margin: 0;
        }

        .faq-cta-button {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 17px;
          padding: 15px 22px;
          background: #c6a65b;
          color: #263c35;
          text-decoration: none;
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 1.2px;
          font-weight: 700;
          white-space: nowrap;
          transition: all 0.3s ease;
        }

        .faq-cta-button:hover {
          background: #e0c77f;
          color: #263c35;
          transform: translateY(-3px);
        }

        @media (max-width: 1050px) {
          .faq-main-grid {
            grid-template-columns: 0.85fr 1.15fr;
            gap: 40px;
          }

          .faq-ring-outer {
            width: 280px;
            height: 280px;
          }

          .faq-orbit {
            width: 245px;
            height: 245px;
          }

          .faq-ring-inner {
            width: 205px;
            height: 205px;
          }

          .faq-compass-core {
            width: 155px;
            height: 155px;
          }

          .faq-compass-symbol {
            font-size: 55px;
          }
        }

        @media (max-width: 767px) {
          .academy-faq {
            padding: 80px 6% 75px;
          }

          .faq-heading-area {
            margin-bottom: 40px;
          }

          .faq-main-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .faq-visual {
            position: relative;
            top: auto;
            padding: 0;
          }

          .faq-visual-art {
            min-height: 260px;
            margin-bottom: 25px;
          }

          .faq-ring-outer {
            width: 245px;
            height: 245px;
          }

          .faq-orbit {
            width: 215px;
            height: 215px;
          }

          .faq-ring-inner {
            width: 175px;
            height: 175px;
          }

          .faq-compass-core {
            width: 140px;
            height: 140px;
          }

          .faq-compass-symbol {
            font-size: 49px;
          }

          .faq-visual-copy {
            max-width: 100%;
          }

          .faq-visual-copy h3 {
            font-size: 27px;
          }

          .faq-filter {
            gap: 7px;
            margin-bottom: 22px;
          }

          .faq-filter-button {
            padding: 10px 12px;
            font-size: 9px;
          }

          .faq-question {
            padding: 17px 15px;
            font-size: 12px;
          }

          .faq-answer {
            padding: 0 18px 19px 45px;
            font-size: 11px;
          }

          .faq-category-label {
            margin-left: 45px;
          }

          .faq-bottom-cta {
            margin-top: 45px;
            padding: 25px 22px;
            align-items: flex-start;
            flex-direction: column;
          }

          .faq-cta-button {
            width: 100%;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .academy-faq *,
          .academy-faq *::before,
          .academy-faq *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="faq-background-circle" />

      {/* Section heading */}
      <div className="faq-heading-area">
        <div className="faq-kicker faq-heading-reveal">
          The Knowledge Centre
        </div>

        <h2 className="faq-heading faq-heading-reveal">
          Everything You Need
          <br />
          <span>To Know.</span>
        </h2>

        <p className="faq-heading-description faq-heading-reveal">
          Have questions about school life, admissions, hostel facilities
          or military training? Find helpful information below.
        </p>
      </div>

      {/* Main section */}
      <div className="faq-main-grid">
        {/* Left visual panel */}
        <div className="faq-visual faq-visual-reveal">
          <div className="faq-visual-art">
            <div className="faq-orbit faq-ring-outer">
              <div className="faq-orbit-dot" />
            </div>

            <div className="faq-orbit faq-ring-inner">
              <div className="faq-orbit-dot-two" />
            </div>

            <div className="faq-compass-core">
              <div className="faq-compass-symbol">?</div>
              <div className="faq-compass-label">Knowledge</div>
            </div>
          </div>

          <div className="faq-visual-copy">
            <h3>
              Clear Answers.
              <br />
              Confident Decisions.
            </h3>

            <p>
              Choosing the right school is an important decision.
              Explore the information you need to understand the
              academy and its facilities.
            </p>

            <div className="faq-side-note">
              <span />
              Explore · Understand · Connect
            </div>
          </div>
        </div>

        {/* FAQ accordion */}
        <div className="faq-content">
          <div className="faq-filter">
            {faqCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={`faq-filter-button ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => changeCategory(category)}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="faq-list">
            {filteredFAQs.map((faq, index) => (
              <div
                className={`faq-item ${
                  openIndex === index ? "open" : ""
                }`}
                key={`${faq.category}-${faq.question}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="faq-question-text">
                    <span className="faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span>{faq.question}</span>
                  </span>

                  <span className="faq-toggle">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>

                <div className="faq-answer-grid">
                  <div className="faq-answer-inner">
                    <div className="faq-category-label">
                      {faq.category}
                    </div>

                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom contact CTA */}
      <div className="faq-bottom-cta">
        <div className="faq-cta-copy">
          <span>Still have questions?</span>
          <h3>We're Here to Help You.</h3>
        </div>

        <a href="#contact" className="faq-cta-button">
          Contact the School <span>↗</span>
        </a>
      </div>
    </section>
  );
};

export default FAQSection;
