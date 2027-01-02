import { useRef, useState } from "react"
import { cn } from "../lib/utils"
import { categories, skills } from "../data/skills"
import { SkillCard } from "./ui/SkillCard"

// Jumlah kartu sebelum tombol "Show More" (2 baris di desktop)
const INITIAL_COUNT = 6

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isExpanded, setIsExpanded] = useState(false)
  const sectionRef = useRef(null)
  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  )
  const hasMore = filteredSkills.length > INITIAL_COUNT
  const visibleSkills = isExpanded ? filteredSkills : filteredSkills.slice(0, INITIAL_COUNT)

  const selectCategory = (category) => {
    setActiveCategory(category)
    setIsExpanded(false)
  }

  const toggleExpanded = () => {
    // Saat diciutkan, kembali ke awal section agar posisi tidak "loncat"
    if (isExpanded) sectionRef.current?.scrollIntoView()
    setIsExpanded((prev) => !prev)
  }

  return (
    <section ref={sectionRef} id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => selectCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div id="skills-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Show More / Show Less */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={toggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="skills-grid"
              className="cosmic-button"
            >
              {isExpanded ? "Show Less" : `Show More (${filteredSkills.length - INITIAL_COUNT})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}