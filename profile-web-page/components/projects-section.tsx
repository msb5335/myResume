import { Bot, Brain, TrendingUp, FileText, Newspaper, ImageIcon } from "lucide-react"

const projects = [
  {
    title: "AI-Powered Chatbot",
    tech: "Python, NLP, OpenAI API",
    description:
      "Developed a chatbot using Generative AI and Natural Language Processing to provide automated responses and recommendations.",
    icon: Bot,
  },
  {
    title: "Deep Learning for Medical Imaging",
    tech: "TensorFlow, Keras, CNN",
    description: "Built a deep learning model for detecting anomalies in medical images using CNN-based architectures.",
    icon: Brain,
  },
  {
    title: "AI-Powered Financial Forecasting",
    tech: "Python, Time Series, LSTMs",
    description: "Designed a deep learning model for predicting stock market trends using historical financial data.",
    icon: TrendingUp,
  },
  {
    title: "AI-Driven Resume Screening",
    tech: "Python, NLP, Scikit-learn",
    description: "Developed an AI system to analyze resumes and rank candidates based on job descriptions using NLP.",
    icon: FileText,
  },
  {
    title: "Personalized AI News Recommender",
    tech: "Machine Learning, NLP, Python",
    description:
      "Built an AI-powered recommendation system that curates news articles based on user preferences and reading history.",
    icon: Newspaper,
  },
  {
    title: "AI-Based Image Captioning",
    tech: "CNN, LSTM, Python",
    description:
      "Developed a deep learning model that generates descriptive captions for images using CNN and LSTM models.",
    icon: ImageIcon,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-foreground mb-4">Projects</h2>
        <p className="text-muted-foreground mb-12 max-w-2xl">
          Selected AI and Machine Learning projects showcasing expertise in deep learning, NLP, and real-world AI
          applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:-translate-y-1"
            >
              <project.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-xs text-primary font-medium mb-3 font-mono">{project.tech}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
