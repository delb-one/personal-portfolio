'use client'

import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiSupabase,
  SiMongodb,
  SiPostgresql,
  SiNodedotjs,
  SiExpress,
  SiVercel,
  SiTailwindcss,
  SiMui,
  SiStorybook,
} from "react-icons/si";
import { BarChart3, Workflow, Blocks } from "lucide-react";
import { motion } from 'framer-motion'
import { fadeInScale, staggerContainer } from '@/lib/animations'

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Angular", icon: SiAngular, color: "#DD0031" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "shadcn/ui", icon: Blocks, color: "#ffffff" },
  { name: "Material UI", icon: SiMui, color: "#007FFF" },
  { name: "Recharts", icon: BarChart3, color: "#8884d8" },
  { name: "React Flow", icon: Workflow, color: "#FF4785" },
  { name: "Storybook", icon: SiStorybook , color: "#FF4785" },
];

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold"
            >
              Tech Stack
            </motion.h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-1 w-20 bg-linear-to-r from-primary to-accent rounded-full mx-auto" 
            />
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance"
            >
              Technologies and tools I use to bring ideas to life
            </motion.p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
          >
            {technologies.map((tech) => (
              <motion.div
                key={tech.name}
                variants={fadeInScale}
                whileHover={{ y: -8, scale: 1.1 }}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div
                  className="p-4 rounded-xl bg-card/50 backdrop-blur border border-border/50 group-hover:border-primary/50 transition-all duration-300 shadow-sm"
                  style={{ "--icon-color": tech.color } as React.CSSProperties}
                >
                  <tech.icon
                    className="w-8 h-8 md:w-10 md:h-10 transition-colors duration-300"
                    style={{ color: tech.color }}
                  />
                </div>
                <span className="text-xs md:text-sm text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
