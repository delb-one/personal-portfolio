'use client'

import { Card } from '@/components/ui/card'
import { Code, Palette, Zap, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '@/lib/animations'

const skills = [
  {
    icon: Code,
    title: 'Clean Code',
    description:
      'Writing maintainable, scalable code following best practices and design patterns for long-term project success.',
    gradient: 'from-primary to-accent',
  },
  {
    icon: Palette,
    title: 'UI/UX Focus',
    description:
      'Crafting intuitive interfaces with attention to accessibility, usability, and delightful user experiences.',
    gradient: 'from-accent to-primary',
  },
  {
    icon: Zap,
    title: 'Performance',
    description:
      'Optimizing load times, bundle sizes, and runtime performance for lightning-fast web applications.',
    gradient: 'from-primary to-muted-foreground',
  },
  {
    icon: Layers,
    title: 'API Integration',
    description:
      'Seamlessly connecting frontends with REST and GraphQL APIs, handling state management and data flows.',
    gradient: 'from-accent to-muted-foreground',
  },
]

export function SkillsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold"
            >
              Core Strengths
            </motion.h2>
            <motion.div 
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto origin-center" 
            />
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.div key={index} variants={fadeInUp}>
                  <Card
                    className="group p-6 h-full bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 text-center space-y-4 shadow-sm hover:shadow-xl hover:shadow-primary/5"
                  >
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Icon className={`h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300`} />
                    </div>
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {skill.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed text-balance">
                      {skill.description}
                    </p>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
