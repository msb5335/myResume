import { GraduationCap, Award, Briefcase } from "lucide-react"

const education = [
  {
    degree: "PhD in Computer Science and Engineering",
    institution: "Visvesvaraya Technological University, Belgaum",
    year: "2015 – Present",
    location: "Karnataka, India",
  },
  {
    degree: "Master of Engineering in Computer Science",
    institution: "Anna University",
    year: "2012 – 2014",
    location: "Tamil Nadu, India",
  },
  {
    degree: "Bachelor of Engineering in Information Science",
    institution: "Visveshwariah Technological University",
    year: "2006 – 2010",
    location: "Karnataka, India",
  },
]

const highlights = [
  {
    icon: GraduationCap,
    title: "15+ Years",
    description: "Teaching & Research Experience",
  },
  {
    icon: Award,
    title: "UGC Fellow",
    description: "Government of India Research Award",
  },
  {
    icon: Briefcase,
    title: "Co-Founder",
    description: "DataNextAI - AI Solutions Company",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-foreground mb-12">About</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <item.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Education
          </h3>
          <div className="space-y-6">
            {education.map((item, index) => (
              <div
                key={index}
                className="relative pl-6 border-l-2 border-border hover:border-primary transition-colors"
              >
                <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-primary" />
                <p className="text-sm text-primary mb-1">{item.year}</p>
                <h4 className="text-lg font-medium text-foreground">{item.degree}</h4>
                <p className="text-muted-foreground">{item.institution}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
