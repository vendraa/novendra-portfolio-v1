import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { cn } from "../lib/utils";
import { categoryLabels, experiences } from "../data/experiences";

// Urutan tombol mengikuti categoryLabels; kategori kosong disembunyikan
const categories = Object.keys(categoryLabels).filter(
  (key) => experiences.some((item) => item.category === key)
);

export const ExperienceSection = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const filtered = experiences.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <Motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center"
        >
          My <span className="text-primary">Experience</span>
        </Motion.h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((item, idx) => (
            <Motion.div
              key={`${item.role}-${item.period}`}
              className="gradient-border p-6 card-hover text-left shadow-md hover:shadow-xl transition-all duration-300 rounded-lg bg-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold text-lg">{item.role}</h3>
              <p className="text-primary">{item.place}</p>
              <p className="text-sm text-muted-foreground">{item.period}</p>
              <p className="mt-3 text-muted-foreground">{item.desc}</p>

              {item.tags && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};