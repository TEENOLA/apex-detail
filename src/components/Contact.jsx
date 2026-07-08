import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const serviceOptions = [
    { value: "exterior", label: "Exterior Wash & Polish" },
    { value: "interior", label: "Interior Deep Clean" },
    { value: "ceramic", label: "Ceramic Coating" },
    { value: "paint", label: "Paint Correction" },
    { value: "full", label: "Full Detail Package" },
    { value: "mobile", label: "Mobile Detailing" },
  ];

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit() {
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section id="contact" className="bg-apex-bg px-8 md:px-16 lg:px-24 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-apex-muted mb-4">
            Get in touch
          </p>
          <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3rem)] text-apex-text mb-4">
            Book your detail
          </h2>
          <p className="font-inter text-[14px] text-apex-muted leading-relaxed mb-10">
            Ready to transform your vehicle? Fill out the form and we'll get
            back to you within 2 hours to confirm your appointment.
          </p>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 bg-apex-surface flex items-center justify-center text-[16px] flex-shrink-0">
                📞
              </span>
              <span className="font-inter text-[14px] text-apex-muted">
                +1 (416) 555-0192
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 bg-apex-surface flex items-center justify-center text-[16px] flex-shrink-0">
                ✉️
              </span>
              <span className="font-inter text-[14px] text-apex-muted">
                hello@apexdetail.tx
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 bg-apex-surface flex items-center justify-center text-[16px] flex-shrink-0">
                📍
              </span>
              <span className="font-inter text-[14px] text-apex-muted">
                2847 Elm Street, Dallas, TX 75226
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 bg-apex-surface flex items-center justify-center text-[16px] flex-shrink-0">
                🕐
              </span>
              <span className="font-inter text-[14px] text-apex-muted">
                Mon–Sat, 8am–6pm
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
                First name
              </label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                className="font-inter text-[13px] text-apex-text bg-apex-surface border border-apex-border px-4 py-3 outline-none focus:border-apex-text transition-colors duration-150"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
                Last name
              </label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Smith"
                className="font-inter text-[13px] text-apex-text bg-apex-surface border border-apex-border px-4 py-3 outline-none focus:border-apex-text transition-colors duration-150"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="font-inter text-[13px] text-apex-text bg-apex-surface border border-apex-border px-4 py-3 outline-none focus:border-apex-text transition-colors duration-150"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
              Phone
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (416) 555-0000"
              className="font-inter text-[13px] text-apex-text bg-apex-surface border border-apex-border px-4 py-3 outline-none focus:border-apex-text transition-colors duration-150"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
              Service
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setServiceOpen((previous) => !previous)}
                className="w-full font-inter text-[13px] text-left bg-apex-surface border border-apex-border px-4 py-3 outline-none flex items-center justify-between hover:border-apex-text transition-colors duration-150"
              >
                <span
                  className={
                    formData.service ? "text-apex-text" : "text-apex-muted"
                  }
                >
                  {serviceOptions.find(
                    (option) => option.value === formData.service
                  )?.label || "Select a service"}
                </span>
                <span className="text-apex-muted text-[12px] ml-4">▾</span>
              </button>
              {serviceOpen && (
                <div className="absolute top-full left-0 right-0 bg-apex-bg border border-apex-border border-t-0 z-10">
                  {serviceOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setFormData((previous) => ({
                          ...previous,
                          service: option.value,
                        }));
                        setServiceOpen(false);
                      }}
                      className="w-full font-inter text-[13px] text-left px-4 py-3 text-apex-muted hover:text-apex-text hover:bg-apex-surface transition-colors duration-150"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-inter text-[11px] font-medium text-apex-text uppercase tracking-widest">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Any notes or questions?"
              rows={4}
              className="font-inter text-[13px] text-apex-text bg-apex-surface border border-apex-border px-4 py-3 outline-none focus:border-apex-text transition-colors duration-150 resize-none"
            />
          </div>
          <button
            onClick={handleSubmit}
            className={`font-inter text-[12px] font-medium uppercase tracking-widest py-4 transition-all duration-300 ${
              submitted
                ? "bg-green-600 text-white"
                : "bg-apex-text text-white hover:opacity-80"
            }`}
          >
            {submitted ? "Request sent ✓" : "Request booking"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
