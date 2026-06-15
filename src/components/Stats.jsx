const stats = [
  { value: "2,000+", label: "Clients served" },
  { value: "5.0", label: "Google rating" },
  { value: "8+", label: "Years experience" },
  { value: "15+", label: "Services offered" },
];

function Stats() {
  return (
    <section className="bg-[#c9a84c] px-8 py-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-syne font-extrabold text-[2rem] text-[#0a0a0a]">
              {stat.value}
            </p>
            <p className="font-inter text-[12px] uppercase tracking-widest text-[#0a0a0a] opacity-70">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
