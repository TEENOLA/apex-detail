function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#1f1f1f] px-8 md:px-16 lg:px-24 py-8 flex items-center justify-between">
      <span className="font-syne font-extrabold text-[16px] text-white uppercase tracking-widest">
        Apex<span className="text-[#c9a84c]">.</span>
      </span>
      <span className="font-inter text-[12px] text-[#444]">
        © {new Date().getFullYear()} Apex Detail. All rights reserved.
      </span>
    </footer>
  );
}

export default Footer;
