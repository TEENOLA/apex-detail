import { useState } from "react";
import { galleryItems } from "../data/content";

const filters = ["All", "Exterior", "Interior", "Ceramic Coating"];

function GalleryCard({ item }) {
  return (
    <div className="border border-[#1f1f1f] overflow-hidden group">
      <div className="grid grid-cols-2 gap-px bg-[#1f1f1f]">
        <div className="relative">
          <img
            src={item.before}
            alt="Before"
            className="w-full h-48 object-cover"
          />
          <span className="absolute bottom-2 left-2 font-inter text-[11px] uppercase tracking-widest bg-[#0a0a0a] text-[#888] px-2 py-1">
            Before
          </span>
        </div>
        <div className="relative">
          <img
            src={item.after}
            alt="After"
            className="w-full h-48 object-cover"
          />
          <span className="absolute bottom-2 right-2 font-inter text-[11px] uppercase tracking-widest bg-[#c9a84c] text-[#0a0a0a] px-2 py-1">
            After
          </span>
        </div>
      </div>
      <div className="p-5 bg-[#0a0a0a]">
        <span className="font-inter text-[11px] uppercase tracking-widest text-[#c9a84c] mb-2 block">
          {item.service}
        </span>
        <p className="font-inter text-[13px] text-[#888] leading-relaxed mb-4">
          {item.caption}
        </p>
        <a
          href="#contact"
          className="font-inter text-[12px] uppercase tracking-widest text-[#c9a84c] border border-[#c9a84c] px-4 py-2 hover:bg-[#c9a84c] hover:text-[#0a0a0a] transition-colors duration-150 inline-block"
        >
          Book this service
        </a>
      </div>
    </div>
  );
}

function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.service === activeFilter);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <section className="px-8 md:px-16 lg:px-24 py-24">
        <p className="font-inter text-[11px] font-medium uppercase tracking-widest text-[#c9a84c] mb-4">
          Our work
        </p>
        <h1 className="font-syne font-extrabold text-[clamp(2rem,4vw,3rem)] text-white mb-6">
          Before & After
        </h1>
        <p className="font-inter text-[15px] text-[#888] leading-relaxed mb-12 max-w-lg">
          Every vehicle tells a story. Here's what we've transformed for our
          clients across the GTA.
        </p>
        <div className="flex items-center gap-2 mb-12 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`font-inter text-[12px] uppercase tracking-widest px-4 py-2 border transition-colors duration-150 ${
                activeFilter === filter
                  ? "bg-[#c9a84c] text-[#0a0a0a] border-[#c9a84c]"
                  : "border-[#1f1f1f] text-[#888] hover:border-[#c9a84c] hover:text-[#c9a84c]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Gallery;
