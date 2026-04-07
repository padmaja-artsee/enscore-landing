import { MessageSquare, Pencil, Rocket, HeadphonesIcon } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Discovery Call",
    description: "We learn about your scientific workflow, data sources, and scoring requirements. Understanding your domain is our first priority.",
    color: "from-blue-100 to-blue-50 border-blue-300"
  },
  {
    number: "02",
    icon: Pencil,
    title: "Collaborative Design",
    description: "Our team works with your scientists to design the scoring framework, visualizations, and user interface. Iterative prototyping until it fits perfectly.",
    color: "from-green-100 to-green-50 border-green-300"
  },
  {
    number: "03",
    icon: Rocket,
    title: "Build & Deploy",
    description: "We develop and deploy the application on your infrastructure. Full testing, documentation, and training for your team.",
    color: "from-purple-100 to-purple-50 border-purple-300"
  },
  {
    number: "04",
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    description: "Continuous refinement as your needs evolve. Feature additions, model updates, and technical support included.",
    color: "from-amber-100 to-amber-50 border-amber-300"
  }
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Process
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How We Work Together
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From initial conversation to deployed solution, we partner with you every step.
          </p>
        </div>

        <div className="mt-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-12 hidden h-px w-full bg-border lg:block" />
                )}
                <div className="relative flex flex-col items-center text-center">
                  <div className={`mb-4 flex h-24 w-24 items-center justify-center rounded-full border-2 bg-gradient-to-br ${step.color}`}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/80">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <span className="mb-2 text-sm font-bold text-primary">{step.number}</span>
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
