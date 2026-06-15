import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleNavClick(hash) {
    navigate("/");
    setTimeout(() => {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  }

  return (
    <nav className="sticky top-0 z-20 bg-[#050505] border-b border-[#1f1f1f] px-8 py-4 flex items-center justify-between">
      <Link
        to="/"
        className="font-syne font-extrabold text-[18px] text-white uppercase tracking-widest"
      >
        Apex<span className="text-[#c9a84c]">.</span>
      </Link>
      <ul className="flex items-center gap-8 list-none">
        <li>
          <button
            onClick={() => handleNavClick("#services")}
            className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
          >
            Services
          </button>
        </li>
        <li>
          <Link
            to="/gallery"
            className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
          >
            Gallery
          </Link>
        </li>
        <li>
          <button
            onClick={() => handleNavClick("#faq")}
            className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
          >
            FAQ
          </button>
        </li>
        <li>
          <button
            onClick={() => handleNavClick("#contact")}
            className="font-inter text-[13px] text-[#888] uppercase tracking-widest hover:text-white transition-colors duration-150"
          >
            Contact
          </button>
        </li>
      </ul>
      <button
        onClick={() => handleNavClick("#contact")}
        className="font-inter text-[12px] font-medium uppercase tracking-widest bg-[#c9a84c] text-[#050505] px-5 py-2.5 hover:opacity-90 transition-opacity duration-150"
      >
        Book now
      </button>
    </nav>
  );
}

export default Navbar;
