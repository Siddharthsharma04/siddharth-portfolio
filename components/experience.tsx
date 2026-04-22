"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    type: "internship",
    title: "Web Development Intern",
    company: "FSSAI (Food Safety and Standards Authority of India)",
    period: "Ongoing",
    description: "Improving pages and fixing issues for the FSSAI website. Managing PostgreSQL databases and handling Excel-based data processing reporting.",
    skills: ["PostgreSQL", "pgAdmin", "Web Dev"]
  },
  {
    type: "internship",
    title: "Python Development Intern",
    company: "Techno Hacks",
    period: "Virtual Internship",
    description: "Built mini projects like a calculator app, file handler, and data visualizer using tkinter, pandas, and matplotlib.",
    skills: ["Python", "Tkinter", "Pandas", "Matplotlib"]
  },
  {
    type: "certification",
    title: "Major Certification in AI",
    company: "IIT Ropar (Masai & NSDC)",
    period: "2024 - 2025",
    description: "Intensive training in AI, Machine Learning, and Intelligent Workflows.",
    skills: ["AI", "Machine Learning", "n8n"]
  },
  {
    type: "certification",
    title: "Professional Certification in Prompt Engineering",
    company: "IBM",
    period: "2024",
    description: "Specialized in architecting complex prompts for LLMs and optimizing AI outputs.",
    skills: ["Prompt Engineering", "LLMs"]
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-background/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">The Journey</h2>
          <h3 className="text-4xl md:text-5xl font-black tracking-tight">EXPERIENCE & <br /> EDUCATION.</h3>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 group"
            >
              <div className="md:w-32 pt-2">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{exp.period}</span>
              </div>
              
              <div className="flex-1 pb-12 border-b border-white/5 group-last:border-none">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <h4 className="text-2xl font-bold">{exp.title}</h4>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border",
                    exp.type === "internship" ? "border-primary/20 bg-primary/10 text-primary" : "border-white/20 bg-white/10 text-white"
                  )}>
                    {exp.type}
                  </span>
                </div>
                
                <h5 className="text-primary/80 font-medium mb-6">{exp.company}</h5>
                <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map(skill => (
                    <span key={skill} className="text-[10px] px-2 py-1 rounded-md bg-white/5 text-muted-foreground border border-white/5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(" ")
}
