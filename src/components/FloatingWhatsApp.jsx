
import React from "react";

const FloatingWhatsApp = () => {
  const phoneNumber = "919876543210";

  const message =
    "Hello! I would like to enquire about admission at Netaji Subhashchandra Bose Boys' Military School.";

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>
      <div className="wa-widget">
        <div className="wa-tooltip">
          <span className="wa-live-dot"></span>
          <div>
            <strong>Need Assistance?</strong>
            <span>Chat with our admission team</span>
          </div>
        </div>

        <a
          href={whatsappURL}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-button"
          aria-label="WhatsApp Admission Enquiry"
        >
          <span className="wa-ring"></span>

          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path
              fill="currentColor"
              d="M16.01 3C8.84 3 3 8.83 3 16c0 2.3.6 4.56 1.75 6.55L3 29l6.62-1.73A12.95 12.95 0 0 0 16 29c7.17 0 13-5.83 13-13S23.18 3 16.01 3Zm0 23.7c-1.98 0-3.92-.54-5.61-1.57l-.4-.24-3.93 1.03 1.05-3.83-.26-.42A10.65 10.65 0 1 1 16.01 26.7Zm5.85-7.98c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.59-1.88-1.78-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.53-.54-.72-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68 0 1.58 1.16 3.1 1.32 3.32.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.47.22 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.76.27-1.4.19-1.53-.08-.14-.29-.22-.61-.38Z"
            />
          </svg>

          <span className="wa-button-text">Let's Talk</span>
          <span className="wa-arrow">↗</span>
        </a>
      </div>

      <style>{`
        .wa-widget {
          position: fixed;
          right: 28px;
          bottom: 28px;
          z-index: 9999;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 15px;
          font-family: Inter, sans-serif;
        }

        .wa-tooltip {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px 18px;
          background: #ffffff;
          border: 1px solid rgba(40,108,101,.12);
          border-radius: 15px;
          box-shadow: 0 12px 38px rgba(27,53,45,.13);
          animation: waTooltipIn .7s .8s both;
        }

        .wa-tooltip strong,
        .wa-tooltip span:not(.wa-live-dot) {
          display: block;
        }

        .wa-tooltip strong {
          color: #263c35;
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .wa-tooltip span:not(.wa-live-dot) {
          color: #71817a;
          font-size: 10px;
        }

        .wa-live-dot {
          width: 9px;
          height: 9px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #25d366;
          box-shadow: 0 0 0 5px rgba(37,211,102,.12);
        }

        .wa-button {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-width: 66px;
          height: 66px;
          padding: 0 19px;
          color: #ffffff;
          background: linear-gradient(135deg, #31df78, #16a85a);
          border: 3px solid #ffffff;
          border-radius: 50px;
          text-decoration: none;
          box-shadow: 0 10px 30px rgba(22,168,90,.30);
          overflow: visible;
          transition: all .4s cubic-bezier(.2,.8,.2,1);
        }

        .wa-button svg {
          width: 30px;
          height: 30px;
          flex-shrink: 0;
        }

        .wa-button-text,
        .wa-arrow {
          display: none;
        }

        .wa-button:hover {
          color: #ffffff;
          min-width: 160px;
          transform: translateY(-5px);
          border-radius: 40px;
          box-shadow: 0 16px 38px rgba(22,168,90,.4);
        }

        .wa-button:hover .wa-button-text {
          display: inline;
          font-size: 13px;
          font-weight: 800;
        }

        .wa-button:hover .wa-arrow {
          display: inline;
          font-size: 18px;
        }

        .wa-ring {
          position: absolute;
          inset: -7px;
          border: 1px solid rgba(37,211,102,.55);
          border-radius: inherit;
          animation: waRing 2.2s infinite;
          pointer-events: none;
        }

        @keyframes waRing {
          0% { transform: scale(.92); opacity: .9; }
          100% { transform: scale(1.28); opacity: 0; }
        }

        @keyframes waTooltipIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 576px) {
          .wa-widget {
            right: 17px;
            bottom: 19px;
            gap: 12px;
          }

          .wa-tooltip {
            padding: 11px 14px;
          }

          .wa-button {
            height: 58px;
            min-width: 58px;
            padding: 0 15px;
          }

          .wa-button svg {
            width: 26px;
            height: 26px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .wa-ring,
          .wa-tooltip {
            animation: none;
          }

          .wa-button {
            transition: none;
          }
        }
      `}</style>
    </>
  );
};

export default FloatingWhatsApp;
