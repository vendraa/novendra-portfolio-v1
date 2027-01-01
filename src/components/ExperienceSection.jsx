import { Briefcase, Users } from "lucide-react";
import { motion as Motion } from "framer-motion";

const groups = [
  {
    title: "Internship",
    icon: <Briefcase className="h-6 w-6 text-primary" />,
    items: [
      {
        role: "Web Developer Intern",
        place: "PT Kalijaga Mandiri Sejahtera",
        period: "Jan 2025 - Mar 2025",
        desc: "Built a warehouse management system to monitor incoming and outgoing goods, including detailed goods tracking and database reporting.",
        tags: ["Laravel", "MySQL", "RESTful API"],
      },
    ],
  },
  {
    title: "Organization",
    icon: <Users className="h-6 w-6 text-primary" />,
    items: [
      {
        role: "Senior Staff, Information & Communication Unit",
        place: "HIMASKOM (Computer Engineering Student Association)",
        period: "Nov 2024 - May 2025",
        desc: "Mentored and evaluated junior staff, and coordinated task distribution for the unit's work programs.",
      },
      {
        role: "Junior Staff, Information & Communication Unit",
        place: "HIMASKOM (Computer Engineering Student Association)",
        period: "Sep 2023 - Jul 2024",
        desc: "Managed Instagram content, created visuals and captions, and distributed student announcements.",
      },
    ],
  },
];

export const ExperienceSection = () => (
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {groups.map(({ title, icon, items }) => (
          <div key={title} className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-full bg-primary/10">
                {icon}
              </div>
              <h3 className="text-2xl font-semibold">{title}</h3>
            </div>

            {items.map((item, idx) => (
              <Motion.div
                key={item.role}
                className="gradient-border p-6 card-hover text-left"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-lg">{item.role}</h4>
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
        ))}
      </div>
    </div>
  </section>
);