import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'TaskFlow',
    description:
      'A modern task management application with real-time collaboration features. Built with Next.js, Supabase, and real-time subscriptions for seamless team productivity.',
    tech: ['Next.js', 'Supabase', 'Tailwind CSS', 'TypeScript'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    gradient: 'from-primary/20 to-accent/20',
  },
  {
    title: 'WeatherNow',
    description:
      'Beautiful weather forecast app with location-based predictions and interactive maps. Features hourly forecasts, severe weather alerts, and elegant data visualization.',
    tech: ['React', 'OpenWeather API', 'Chart.js', 'CSS Modules'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    gradient: 'from-accent/20 to-primary/20',
  },
  {
    title: 'DevPortal',
    description:
      'API documentation portal with interactive code examples and authentication playground. Streamlines developer onboarding with live API testing and comprehensive guides.',
    tech: ['Next.js', 'MongoDB', 'Express', 'Node.js'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    gradient: 'from-primary/20 to-muted/20',
  },
  {
    title: 'ShopSmart',
    description:
      'E-commerce platform with advanced filtering, wishlist functionality, and secure checkout. Optimized for performance with image lazy loading and efficient state management.',
    tech: ['React', 'Redux', 'Stripe', 'Material UI'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com',
    gradient: 'from-accent/20 to-destructive/20',
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Featured Projects</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
              A selection of projects that showcase my skills and passion for development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300"
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div className="relative p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-pretty">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="group/btn"
                      asChild
                    >
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        Live Demo
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="group/btn"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4 group-hover/btn:rotate-12 transition-transform" />
                        Source
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
