"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Mail, GitBranch, Link as LinkIcon, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="py-24 bg-background overflow-hidden relative noise">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-24">
          <div className="max-w-md">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-primary mb-4">Let's Connect</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight mb-8">HAVE A PROJECT IN MIND?</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            <a 
              href="mailto:sharma04sid@gmail.com" 
              className="group text-2xl font-bold tracking-tight hover:text-primary transition-colors flex items-center gap-4"
            >
              sharma04sid@gmail.com
              <span className="w-12 h-[1px] bg-white/20 transition-all group-hover:w-24 group-hover:bg-primary" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:gap-12">
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Socials</h4>
              <ul className="space-y-4">
                <li>
                  <Link href="https://github.com/Siddharthsharma04" target="_blank" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors">
                    <GitBranch className="w-4 h-4" />
                    GitHub
                  </Link>
                </li>
                <li>
                  <Link href="https://www.linkedin.com/in/siddharth-sharma-8491a0276/" target="_blank" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors">
                    <LinkIcon className="w-4 h-4" />
                    LinkedIn
                  </Link>
                </li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Call Me</h4>
              <ul className="space-y-4">
                <li>
                  <a href="tel:7982244582" className="flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors">
                    <Phone className="w-4 h-4" />
                    +91 79822 44582
                  </a>
                </li>
                <li>
                  <span className="text-xs text-muted-foreground/40 block mt-8">Based in Delhi, India</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-bold tracking-tighter">
            SIDDHARTH<span className="text-primary">.</span>
          </div>
          <span className="text-[10px] text-muted-foreground/40 font-bold uppercase tracking-[0.3em]">
            © 2026 SIDDHARTH SHARMA. ALL RIGHTS RESERVED.
          </span>
          <div className="flex gap-8">
            <Link href="#" className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none translate-y-1/2 translate-x-1/2" />
    </footer>
  )
}
