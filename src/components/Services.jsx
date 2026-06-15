import { services } from "../data/content";

function Services() {
  return (
    <section
      id="services"
      className="bg-[#0a0a0a] px-8 md:px-16 lg:px-24 py-24"
    >
      <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-[#c9a84c] mb-4">
        What we offer
      </p>
      <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3rem)] text-white mb-16">
        Our services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1f1f1f]">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-[#0a0a0a] p-8 hover:bg-[#050505] transition-colors duration-200 group"
          >
            <span className="text-3xl mb-6 block">{service.icon}</span>
            <h3 className="font-syne font-bold text-[18px] text-white mb-3 group-hover:text-[#c9a84c] transition-colors duration-200">
              {service.name}
            </h3>
            <p className="font-inter text-[13px] text-[#666] leading-relaxed mb-6">
              {service.description}
            </p>
            <p className="font-inter font-medium text-[20px] text-[#c9a84c]">
              {service.price}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
