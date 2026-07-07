function Hero() {
  return (
    <section className="relative bg-[#0a0a0a] min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1600&q=80"
          alt="Premium car detailing"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="relative z-10 px-6 sm:px-8 md:px-16 lg:px-24 py-24 w-full max-w-4xl">
        <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-[#c9a84c] mb-6">
          Premium Auto Detailing · Toronto, ON
        </p>
        <h1 className="font-syne font-extrabold text-[clamp(2.2rem,6vw,6rem)] text-white leading-none mb-8">
          Your car.
          <br />
          <span className="text-[#c9a84c]">Perfected.</span>
        </h1>
        <p className="font-inter text-[15px] text-[#aaa] leading-relaxed mb-10 max-w-lg">
          Professional detailing services that restore, protect, and transform
          your vehicle. Trusted by over 2,000 clients across the GTA.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4">
          <a
            href="#contact"
            className="font-inter text-[13px] font-medium uppercase tracking-widest bg-[#c9a84c] text-[#050505] px-8 py-4 hover:opacity-90 transition-opacity duration-150"
          >
            Book a service
          </a>
          <a
            href="#services"
            className="font-inter text-[13px] font-medium uppercase tracking-widest text-white border border-[#333] px-8 py-4 hover:border-white transition-colors duration-150"
          >
            View packages
          </a>
        </div>
      </div>
    </section>
  );
}
export default Hero;
