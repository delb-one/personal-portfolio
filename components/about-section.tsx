import { Card } from '@/components/ui/card'
import { ScrollReveal } from './scroll-reveal'

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">About Me</h2>
              <div className="h-1 w-20 bg-linear-to-r from-primary to-accent rounded-full" />
            </div>

            <Card className="p-8 bg-card/50 backdrop-blur border-border/50 shadow-lg shadow-primary/5">
              <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                <p className="text-pretty">
                  {'I\'m a passionate frontend developer focused on crafting intuitive and performant web applications. With a strong foundation in modern JavaScript frameworks and a keen eye for design, I bridge the gap between beautiful interfaces and robust engineering.'}
                </p>
                <p className="text-pretty">
                  I specialize in building responsive, accessible applications using React and Next.js, with expertise extending to full-stack development. My approach combines clean code practices, performance optimization, and attention to user experience to deliver web solutions that not only look great but perform exceptionally.
                </p>
                <p className="text-pretty">
                  When {'I\'m'} not coding, {'I\'m'} exploring new technologies, contributing to open-source projects, and staying current with the latest web development trends. I believe in continuous learning and iterative improvement—both in code and in craft.
                </p>
              </div>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
