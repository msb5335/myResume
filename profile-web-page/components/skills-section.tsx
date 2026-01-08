const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Julia", "JavaScript", "SQL", "R", "C++", "MATLAB"],
  },
  {
    title: "AI & Machine Learning",
    skills: [
      "AI Agents",
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "Generative AI",
      "LLMs",
      "Computer Vision",
      "NLP",
      "Transformers",
      "Hugging Face",
    ],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript", "ReactJS", "Node.js", "Flask", "Django"],
  },
  {
    title: "Data Science & Analytics",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Power BI", "Tableau"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Git", "CI/CD"],
  },
  {
    title: "IoT & Edge Computing",
    skills: ["Raspberry Pi", "Arduino", "Edge AI", "IoT Security"],
  },
]

const workshops = [
  "Generative AI and Large Language Models (LLM)",
  "Deep Learning: Neural Networks and CNNs",
  "Julia Programming for Data Analytics",
  "AI and Machine Learning with Open-source Tools",
  "Data Science with Python",
  "AI Replacing the Software Developer: How?",
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-foreground mb-12">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="text-xs bg-secondary text-secondary-foreground px-3 py-1.5 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-foreground mb-6">Workshops Conducted</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {workshops.map((workshop, index) => (
              <div key={index} className="flex items-center gap-3 bg-card border border-border rounded-lg p-4">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-sm text-muted-foreground">{workshop}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
