import { Building2 } from "lucide-react"

const experiences = [
  {
    role: "Assistant Professor",
    company: "St Aloysius (Deemed to be University), Mangalore",
    department: "Dept. of AI & ML, School of Engineering",
    period: "August 2025 - Present",
    description: [
      "Delivering instructions in all the way a student can learn, think, acquire skills and develop innovative ideas.",
      "Training students to follow industry standards on academic works.",
    ],
  },
  {
    role: "Co-Founder and AI Trainer",
    company: "DataNextAI",
    department: "Full Fledged AI Company",
    period: "August 2024 - Present",
    description: [
      "Designing and deploying AI-driven solutions for real-world applications.",
      "Developing and fine-tuning models using cutting-edge NLP and LLM techniques.",
      "Building AI-powered applications and integrating them into business workflows.",
    ],
  },
  {
    role: "Assistant Professor",
    company: "Yenepoya Institute of Technology, Mangalore",
    department: "Department of Artificial Intelligence and Machine Learning",
    period: "Nov 2023 - Jul 2025",
    description: [
      "Industry focused teaching and training students on academic works.",
      "Guiding students in AI, ML, and industry-relevant skill-building.",
    ],
  },
  {
    role: "Senior Research Fellow",
    company: "UGC - Visveshwariah Technological University",
    department: "Awarded by UGC, Government of India",
    period: "2017 - 2020",
    description: [
      "Research in Artificial Intelligence and Machine Learning.",
      "Deep Learning and Augmented Reality research.",
    ],
  },
  {
    role: "Assistant Professor and HOD",
    company: "Karavali Institute of Technology, Mangalore",
    department: "Department of Computer Science and Engineering",
    period: "Oct 2021 - Sep 2022",
    description: ["Lecturer and Project Guide for students.", "Industry Focused Trainer on academic works."],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-foreground mb-12">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-primary mt-1">
                    <Building2 className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{exp.department}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">{exp.period}</span>
              </div>
              <ul className="space-y-2">
                {exp.description.map((item, i) => (
                  <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
