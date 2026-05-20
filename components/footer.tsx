'use client'

import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/animations'

export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-sm font-medium text-foreground">
              Andrea Del Bianco
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
          {/* <p className="text-xs text-muted-foreground text-center sm:text-right">
            Built with Next.js, Tailwind CSS, and Framer Motion
          </p> */}
        </motion.div>
      </div>
    </footer>
  )
}
