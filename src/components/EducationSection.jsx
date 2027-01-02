import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { cn } from "../lib/utils";
import { certifications, education } from "../data/education";

const categories = [
  { key: "education", label: "Education" },
  { key: "certification", label: "Certification" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
  viewport: { once: true },
});

export const EducationSection = () => {
  const [activeCategory, setActiveCategory] = useState("education");

  return (
    <section id="education" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <Motion.h2 {...fadeUp()} className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Education & <span className="text-primary">Certifications</span>
        </Motion.h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveCategory(key)}
              aria-pressed={activeCategory === key}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300",
                activeCategory === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {activeCategory === "education" ? (
          <div className="space-y-4">
            {education.map((item, idx) => (
              <Motion.div
                key={item.degree}
                {...fadeUp(idx * 0.1)}
                className="gradient-border p-6 card-hover text-left shadow-md hover:shadow-xl transition-all duration-300 rounded-lg bg-card"
              >
                <h3 className="font-semibold text-lg">{item.degree}</h3>
                <p className="text-primary">{item.school}</p>
                <p className="text-sm text-muted-foreground">{item.period}</p>
                <p className="mt-3 text-muted-foreground">GPA {item.gpa}</p>
              </Motion.div>
            ))}
          </div>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2 text-left">
            {certifications.map((name, idx) => (
              <Motion.li key={name} {...fadeUp(idx * 0.1)} className="gradient-border p-4 card-hover">
                {name}
              </Motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};