"use client"

import { motion } from "framer-motion"
import { ArrowRight, Mail, GitBranch, Link as LinkIcon } from "lucide-react"
import Link from "next/link"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden noise">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
      
      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
              AI Automation Specialist & Developer
            </span>
          </motion.div>

          <motion.h1 
            variants={fadeInUp}
            className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[0.9]"
          >
            SIDDHARTH <br />
            <span className="text-primary/90">SHARMA</span>
          </motion.h1>

          <motion.p 
            variants={fadeInUp}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Dynamic AI Automation Specialist proficient in Python, SQL, and Web Development. 
            I architect intelligent workflows using n8n and LLMs to bridge the gap 
            between robust data logic and intuitive interfaces.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              href="#projects" 
              className="group px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold flex items-center gap-2 shadow-glow hover:shadow-glow-lg transition-all active:scale-95"
            >
              View My Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            
            <div className="flex items-center gap-4">
              <Link 
                href="mailto:sharma04sid@gmail.com"
                className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                title="Email Me"
              >
                <Mail className="w-5 h-5" />
              </Link>
              <Link 
                href="https://github.com/Siddharthsharma04"
                className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                target="_blank"
                title="GitHub"
              >
                <GitBranch className="w-5 h-5" />
              </Link>
              <Link 
                href="https://www.linkedin.com/in/siddharth-sharma-8491a0276/"
                className="p-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                target="_blank"
                title="LinkedIn"
              >
                <LinkIcon className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/40"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  )
}
