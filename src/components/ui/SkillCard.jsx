import { motion as Motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

// 🔹 Komponen kecil untuk tiap skill card
export const SkillCard = ({ skill, index }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <Motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
      className="bg-card p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
    >
      {/* Icon + Nama Skill */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-2xl">{skill.icon}</div>
        <h3 className="font-semibold text-lg">{skill.name}</h3>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
        <Motion.div
          className="h-2 rounded-full bg-gradient-to-r from-primary to-purple-500 shadow-[0_0_8px_rgba(139,92,246,0.7)]"
          initial={{ width: 0 }}
          animate={inView ? { width: skill.level + "%" } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
      <div className="text-right mt-1">
        <span className="text-sm text-muted-foreground">{skill.level}%</span>
      </div>
    </Motion.div>
  )
}