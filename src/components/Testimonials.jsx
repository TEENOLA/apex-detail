import { testimonials } from "../data/content";

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#050505] px-8 md:px-16 lg:px-24 py-24"
    >
      <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-[#c9a84c] mb-4">
        What clients say
      </p>
      <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3rem)] text-white mb-16">
        Reviews
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="border border-[#1f1f1f] p-8 relative"
          >
            <span className="absolute top-6 right-8 font-syne font-extrabold text-[80px] text-apex-darkborder leading-none select-none">
              &#8220;
            </span>
            <div className="flex gap-0.5 mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-[#c9a84c] text-[14px]">
                  ★
                </span>
              ))}
            </div>
            <p className="font-inter text-[14px] text-[#aaa] leading-relaxed mb-8 relative z-10">
              {testimonial.text}
            </p>
            <div>
              <p className="font-inter font-medium text-[13px] text-white">
                {testimonial.name}
              </p>
              <p className="font-inter text-[12px] text-[#555]">
                {testimonial.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
