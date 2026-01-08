import { Mail, Linkedin, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Mohammed Siraj B
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium mb-4">AI/ML Professor & Researcher</p>
          <p className="text-muted-foreground leading-relaxed mb-6 max-w-lg">
            I build intelligent systems and shape the next generation of AI professionals. My work lies at the
            intersection of academia and industry, creating AI-driven solutions while training students to follow
            industry standards.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              Mangalore, India
            </span>
            <span>B.E, M.E, (Ph.D)</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="mailto:siraj019@gmail.com"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              Get in Touch
            </a>
            <a
              href="https://linkedin.com/in/sirajbb/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-border text-foreground px-5 py-2.5 rounded-lg font-medium hover:bg-secondary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hidden md:flex justify-center">
          <div className="relative">
            <div className="w-72 h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
              <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-full bg-card border border-border flex items-center justify-center">
                <span className="text-6xl lg:text-7xl font-bold text-primary">MSB</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg px-4 py-2">
              <span className="text-sm text-muted-foreground">PhD Candidate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
