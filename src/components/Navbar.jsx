
import { useState } from "react";

const navItems = [
  {
    label: "About Us",
    dropdown: [
      { label: "Our School", href: "#about" },
      { label: "Vision & Mission", href: "#vision" },
      { label: "Principal's Message", href: "#principal" },
      { label: "Our History", href: "#history" },
    ],
  },
  {
    label: "Academics",
    dropdown: [
      { label: "Academic Programme", href: "#academics" },
      { label: "Learning Approach", href: "#learning" },
      { label: "Academic Facilities", href: "#facilities" },
    ],
  },
  {
    label: "Military Training",
    dropdown: [
      { label: "Cadet Training", href: "#training" },
      { label: "Physical Education", href: "#sports" },
      { label: "Discipline & Leadership", href: "#leadership" },
    ],
  },
  {
    label: "Campus Life",
    dropdown: [
      { label: "Hostel Life", href: "#hostel" },
      { label: "Sports & Activities", href: "#activities" },
      { label: "Gallery", href: "#gallery" },
    ],
  },
];

function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top information bar */}
      <div className="hidden md:block bg-academy-forest text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-2.5 text-[11px] tracking-wide">
          <div className="flex items-center gap-6">
            <span>📍 Phulgaon, Pune, Maharashtra</span>
            <span>✉ info@nsbbms.edu.in</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="#contact"
              className="text-white/80 transition hover:text-academy-gold"
            >
              Contact Us
            </a>

            <a
              href="#admissions"
              className="font-semibold text-academy-gold"
            >
              Admission Enquiry ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="relative z-50 bg-white shadow-[0_4px_24px_rgba(20,50,43,0.07)]">
        <div className="mx-auto flex min-h-[88px] max-w-[1440px] items-center justify-between px-5 md:px-8">

          {/* School identity */}
          <a
            href="#home"
            onClick={closeMenus}
            className="flex shrink-0 items-center gap-3"
          >
            <img
              src="/images/nsbbms-logo.png"
              alt="NSBBMS Logo"
              className="h-[58px] w-[58px] object-contain"
            />

            <div className="leading-tight">
              <p className="font-display text-[17px] font-bold tracking-wide text-academy-forest md:text-[19px]">
                NSBBMS
              </p>

              <p className="mt-1 max-w-[190px] text-[9px] font-semibold uppercase leading-[1.5] tracking-[1.4px] text-academy-muted">
                Netaji Subhashchandra Bose
                <br />
                Boys' Military School
              </p>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            <a
              href="#home"
              className="rounded-full px-4 py-3 text-[12px] font-bold text-academy-green transition hover:bg-academy-mint"
            >
              Home
            </a>

            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === item.label ? null : item.label
                    )
                  }
                  className={`flex items-center gap-2 rounded-full px-4 py-3 text-[12px] font-semibold transition ${
                    activeDropdown === item.label
                      ? "bg-academy-mint text-academy-green"
                      : "text-academy-forest hover:bg-academy-mint"
                  }`}
                >
                  {item.label}

                  <span
                    className={`text-[10px] transition-transform ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </button>

                {activeDropdown === item.label && (
                  <div className="absolute left-0 top-full mt-3 w-64 overflow-hidden rounded-2xl border border-academy-mint bg-white p-2 shadow-[0_18px_45px_rgba(20,50,43,0.16)]">
                    <div className="px-4 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[2px] text-academy-green">
                      Explore {item.label}
                    </div>

                    {item.dropdown.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={closeMenus}
                        className="group flex items-center justify-between rounded-xl px-4 py-3 text-[12px] font-medium text-academy-forest transition hover:bg-academy-mint"
                      >
                        {link.label}

                        <span className="translate-x-[-5px] opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <a
              href="#contact"
              className="ml-1 rounded-full px-4 py-3 text-[12px] font-semibold text-academy-forest transition hover:bg-academy-mint"
            >
              Contact
            </a>
          </nav>

          {/* Admission button */}
          <a
            href="#admissions"
            className="hidden shrink-0 items-center gap-3 rounded-full bg-academy-green px-5 py-3 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg shadow-academy-green/20 transition hover:-translate-y-1 hover:bg-academy-forest lg:flex"
          >
            Admissions
            <span className="text-base">↗</span>
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-academy-mint text-xl text-academy-forest lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <div className="absolute left-0 top-full max-h-[75vh] w-full overflow-y-auto border-t border-academy-mint bg-white px-5 py-5 shadow-xl lg:hidden">
            <a
              href="#home"
              onClick={closeMenus}
              className="block rounded-xl px-4 py-3 text-sm font-bold text-academy-green hover:bg-academy-mint"
            >
              Home
            </a>

            {navItems.map((item) => (
              <div key={item.label} className="border-b border-gray-100">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === item.label ? null : item.label
                    )
                  }
                  className="flex w-full items-center justify-between px-4 py-4 text-left text-sm font-semibold text-academy-forest"
                >
                  {item.label}
                  <span>
                    {activeDropdown === item.label ? "−" : "+"}
                  </span>
                </button>

                {activeDropdown === item.label && (
                  <div className="mb-3 ml-4 border-l-2 border-academy-green pl-3">
                    {item.dropdown.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={closeMenus}
                        className="block px-3 py-3 text-xs text-academy-muted transition hover:text-academy-green"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <a
              href="#contact"
              onClick={closeMenus}
              className="block px-4 py-4 text-sm font-semibold text-academy-forest"
            >
              Contact
            </a>

            <a
              href="#admissions"
              onClick={closeMenus}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-academy-green px-5 py-4 text-xs font-bold uppercase tracking-wider text-white"
            >
              Admission Enquiry ↗
            </a>
          </div>
        )}
      </header>
    </>
  );
}

export default Navbar;
