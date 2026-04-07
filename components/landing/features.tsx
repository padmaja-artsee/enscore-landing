import { Shield, Server, Wrench, BarChart3, Lock, Users } from "lucide-react"

const features = [
  {
    icon: Wrench,
    title: "Fully Customized",
    description: "Every application is designed around your specific scientific workflow and scoring requirements. No generic templates.",
    iconBg: "bg-blue-100 text-blue-600"
  },
  {
    icon: Server,
    title: "Local Deployment",
    description: "Run on your infrastructure. Air-gapped options available. Your proprietary data never leaves your control.",
    iconBg: "bg-green-100 text-green-600"
  },
  {
    icon: Shield,
    title: "Data Sovereignty",
    description: "Full compliance with regulatory requirements. Audit trails, access controls, and encryption at rest and in transit.",
    iconBg: "bg-cyan-100 text-cyan-600"
  },
  {
    icon: BarChart3,
    title: "Rich Visualizations",
    description: "Heatmaps, radar charts, distribution plots, genealogy trees, and custom views tailored to your analysis needs.",
    iconBg: "bg-purple-100 text-purple-600"
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Role-based access, SSO integration, and comprehensive logging for GxP and 21 CFR Part 11 environments.",
    iconBg: "bg-amber-100 text-amber-600"
  },
  {
    icon: Users,
    title: "Collaborative Design",
    description: "Our team works directly with your scientists to understand requirements and iterate until perfect.",
    iconBg: "bg-rose-100 text-rose-600"
  }
]

export function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Why ENSCORE
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Built for Scientific Rigor
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enterprise-grade infrastructure meets scientific precision.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${feature.iconBg}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
