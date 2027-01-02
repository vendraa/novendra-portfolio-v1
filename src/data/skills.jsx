import {
  SiHtml5, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiPhp, SiLaravel, SiPython, SiDjango, SiPrisma,
  SiMysql, SiPostgresql, SiGithub, SiPostman, SiFigma
} from "react-icons/si"
import { VscVscodeInsiders } from "react-icons/vsc";

export const skills = [
  //Frontend
  { name: "HTML/CSS", level: 85, category: "frontend", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "JavaScript", level: 80, category: "frontend", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "TypeScript", level: 75, category: "frontend", icon: <SiTypescript className="text-blue-500" /> },
  { name: "React", level: 80, category: "frontend", icon: <SiReact className="text-cyan-500" /> },
  { name: "Next.js", level: 80, category: "frontend", icon: <SiNextdotjs /> },
  { name: "Tailwind CSS", level: 80, category: "frontend", icon: <SiTailwindcss className="text-cyan-400" /> },

  //Backend
  { name: "Node.js", level: 60, category: "backend", icon: <SiNodedotjs className="text-green-500" /> },
  { name: "PHP", level: 70, category: "backend", icon: <SiPhp className="text-indigo-500" /> },
  { name: "Laravel", level: 75, category: "backend", icon: <SiLaravel className="text-red-500" /> },
  { name: "Python", level: 65, category: "backend", icon: <SiPython className="text-sky-500" /> },
  { name: "Django", level: 60, category: "backend", icon: <SiDjango className="text-emerald-600" /> },
  { name: "Prisma ORM", level: 70, category: "backend", icon: <SiPrisma /> },

  //Database
  { name: "MySQL", level: 80, category: "database", icon: <SiMysql className="text-blue-600" /> },
  { name: "PostgreSQL", level: 65, category: "database", icon: <SiPostgresql className="text-sky-600" /> },

  //Tools
  { name: "Git/GitHub", level: 80, category: "tools", icon: <SiGithub /> },
  { name: "Postman", level: 75, category: "tools", icon: <SiPostman className="text-orange-500" /> },
  { name: "Figma", level: 70, category: "tools", icon: <SiFigma /> },
  { name: "VS Code", level: 85, category: "tools", icon: <VscVscodeInsiders className="text-blue-500" /> },
]

export const categories = ["all", "frontend", "backend", "database", "tools"]