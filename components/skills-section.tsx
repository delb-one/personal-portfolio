import { Card } from '@/components/ui/card'
import { Code, Palette, Zap, Layers } from 'lucide-react'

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
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Core Strengths</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <Card
                  key={index}
                  className="group p-6 bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 text-center space-y-4"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:scale-110 transition-transform duration-300">
                    <Icon className={`h-8 w-8 bg-gradient-to-br ${skill.gradient} bg-clip-text text-transparent`} style={{
                      stroke: 'url(#gradient)',
                      strokeWidth: 2
                    }} />
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="hsl(var(--primary))" />
                          <stop offset="100%" stopColor="hsl(var(--accent))" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-balance">
                    {skill.description}
                  </p>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
