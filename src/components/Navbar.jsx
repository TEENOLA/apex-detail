import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  function handleNavClick(hash) {
    setOpen(false);
    navigate("/");
    setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  const links = [
    { label: "Services", hash: "#services" },
    { label: "Gallery", path: "/gallery" },
    { label: "FAQ", hash: "#faq" },
    { label: "Contact", hash: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-20 bg-[#050505] border-b border-[#1f1f1f] px-8 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-syne font-extrabold text-[18px] text-white uppercase tracking-widest"
        >
          Apex<span className="text-[#c9a84c]">.</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {links.map(({ label, hash, path }) => (
            <li key={label}>
              {path ? (
                <Link
                  to={path}
                  className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
                >
                  {label}
                </Link>
              ) : (
                <button
                  onClick={() => handleNavClick(hash)}
                  className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
                >
                  {label}
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          onClick={() => handleNavClick("#contact")}
          className="hidden md:block font-inter text-[12px] font-medium uppercase tracking-widest bg-[#c9a84c] text-[#050505] px-5 py-2.5 hover:opacity-90 transition-opacity duration-150"
        >
          Book now
        </button>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
              open ? "rotate-45 translate-y-[6.5px]" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-white transition-all duration-200 ${
              open ? "-rotate-45 -translate-y-[6.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[#1f1f1f] mt-4 pt-5 flex flex-col gap-5">
          {links.map(({ label, hash, path }) => (
            <div key={label}>
              {path ? (
                <Link
                  to={path}
                  onClick={() => setOpen(false)}
                  className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors"
                >
                  {label}
                </Link>
              ) : (
                <button
                  onClick={() => handleNavClick(hash)}
                  className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors"
                >
                  {label}
                </button>
              )}
            </div>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="mt-1 font-inter text-[12px] font-medium uppercase tracking-widest bg-[#c9a84c] text-[#050505] px-5 py-3"
          >
            Book now
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
