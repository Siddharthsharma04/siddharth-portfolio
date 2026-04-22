"use client"

import { motion } from "framer-motion"
import { ExternalLink, GitBranch, Terminal, Zap, Code, Database, Brain } from "lucide-react"
import { cn } from "@/lib/utils"

const projects = [
  {
    title: "EduHub Platform",
    description: "Comprehensive learning management system for student-teacher interaction and course material distribution.",
    tags: ["React", "React Router", "Vite", "TypeScript"],
    icon: Code,
    github: "https://github.com/Siddharthsharma04",
    link: "https://Siddharthsharma04.github.io/EduHub-Platform/"
  },
  {
    title: "StellarStyles",
    description: "A premium fashion and style showcase platform featuring modern UI/UX and dynamic content.",
    tags: ["React", "Frontend", "UI/UX"],
    icon: Code,
    github: "https://github.com/Siddharthsharma04",
    link: "https://siddharthsharma04.github.io/StellarStyles/"
  },
  {
    title: "Chess Game App",
    description: "Interactive online chess platform featuring real-time move validation and a sleek chessboard interface.",
    tags: ["React", "Chess.js", "TypeScript", "Tailwind"],
    icon: Zap,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "Daily Motivation",
    description: "A sleek, lightweight quote generator that delivers daily inspiration using modern web technologies.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: Zap,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "AI Resume Screener",
    description: "Automated candidate shortlisting system using AI matching logic and NLP to rank resumes.",
    tags: ["Python", "Flask", "NLP", "AI"],
    icon: Brain,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "Fitness Coach App",
    description: "Health and workout tracker with personalized AI coaching and dynamic plan generation.",
    tags: ["Next.js", "TypeScript", "AI", "Tailwind"],
    icon: Terminal,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "BlindSpot Navigation",
    description: "AI-powered indoor navigation system using BLE beacons and Dijkstra’s algorithm for precise system analysis.",
    tags: ["AI", "BLE Beacons", "Algorithms"],
    icon: Zap,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "AI SaaS Platform",
    description: "Enterprise-grade AI SaaS platform for automating business processes and data intelligence workflows, integrating LLMs and n8n.",
    tags: ["Next.js", "n8n", "LLMs", "Groq", "Automation"],
    icon: Code,
    github: "https://github.com/Siddharthsharma04/ai-saas-platform",
    link: "#"
  },
  {
    title: "Price Comparator",
    description: "AI-driven tool that compares prices across platforms using Google Gemini AI and dynamic data fetching.",
    tags: ["Next.js", "Gemini AI", "TypeScript", "Tailwind"],
    icon: Database,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "AuraGuide AI",
    description: "Advanced object detection and navigation platform using TensorFlow.js (COCO-SSD) and Mapbox GL for environmental analysis.",
    tags: ["TensorFlow.js", "Mapbox", "React", "AI"],
    icon: Brain,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "Exam Prep Portal",
    description: "Interactive study portal for students to prepare for competitive exams with practice tests and progress tracking.",
    tags: ["React", "Vite", "Tailwind", "Lucide"],
    icon: Zap,
    github: "https://github.com/Siddharthsharma04",
    link: "https://Siddharthsharma04.github.io/exam-prep-portal/"
  },
  {
    title: "Refurbished Tech Store",
    description: "Modern E-commerce platform for refurbished technology, featuring a high-performance shopping experience and sleek UI.",
    tags: ["React", "TypeScript", "Vite", "Framer Motion"],
    icon: Terminal,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  },
  {
    title: "Life Insurance Hub",
    description: "Professional insurance services platform providing automated quotes and comprehensive coverage comparisons.",
    tags: ["React", "TypeScript", "Vite", "Lucide"],
    icon: Code,
    github: "https://github.com/Siddharthsharma04",
    link: "#"
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Selected Work</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight">CRAFTING INTELLIGENT <br /> SOLUTIONS.</h3>
          </div>
          <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
            A collection of projects ranging from AI-driven automation to high-performance web applications, 
            built with a focus on efficiency and user experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative h-full flex flex-col p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 text-primary/20 group-hover:text-primary/40 transition-colors">
        <project.icon className="w-16 h-16" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string) => (
            <span key={tag} className="text-[10px] font-bold px-3 py-1 rounded-full border border-white/10 bg-white/5 text-muted-foreground uppercase tracking-widest">
              {tag}
            </span>
          ))}
        </div>

        <h4 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed mb-8 flex-grow">
          {project.description}
        </p>

        <div className="flex items-center gap-4 mt-auto pt-6 border-t border-white/5">
          <a 
            href={project.github} 
            target="_blank" 
            className="text-muted-foreground hover:text-white transition-colors"
            title="GitHub Repository"
          >
            <GitBranch className="w-5 h-5" />
          </a>
          <a 
            href={project.link} 
            className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"
          >
            Live Demo
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Tilt Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-gradient-to-br from-primary/10 to-transparent" />
    </motion.div>
  )
}
