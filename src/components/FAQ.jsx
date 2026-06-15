import { useState } from "react";
import { faqs } from "../data/content";

function FAQItem({ faq }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#1f1f1f]">
      <button
        onClick={() => setIsOpen((previous) => !previous)}
        className="w-full flex items-center justify-between py-5 font-inter text-[14px] font-medium text-white hover:text-[#c9a84c] transition-colors duration-150"
      >
        {faq.question}
        <span
          className="text-[20px] font-light ml-4 flex-shrink-0 text-[#c9a84c] transition-transform duration-300"
          style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: isOpen ? "200px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <p className="font-inter text-[13px] text-[#666] leading-relaxed pb-5">
          {faq.answer}
        </p>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <section id="faq" className="bg-[#0a0a0a] px-8 md:px-16 lg:px-24 py-24">
      <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-[#c9a84c] mb-4">
        Common questions
      </p>
      <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3rem)] text-white mb-16">
        Frequently asked questions
      </h2>
      <div className="max-w-2xl border-t border-[#1f1f1f]">
        {faqs.map((faq) => (
          <FAQItem key={faq.id} faq={faq} />
        ))}
      </div>
    </section>
  );
}

export default FAQ;
