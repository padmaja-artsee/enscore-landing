import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FlaskConical, Dna, Activity, Microscope, Brain, TestTubeDiagonal } from "lucide-react"

const useCases = [
  {
    icon: FlaskConical,
    title: "Molecule Scoring",
    description: "Multi-parameter optimization pipelines for drug discovery teams. Score compounds against custom assay weights and pharmacophore models.",
    example: "MPO scoring with SAR heatmaps",
    color: "from-blue-50 to-transparent border-l-4 border-l-blue-400"
  },
  {
    icon: Dna,
    title: "Genetic Variant Analysis",
    description: "Prioritize variants with customizable scoring frameworks. Integrate pathogenicity predictors and population frequency data.",
    example: "ACMG-based variant classification",
    color: "from-green-50 to-transparent border-l-4 border-l-green-400"
  },
  {
    icon: Activity,
    title: "Biomarker Ranking",
    description: "Identify and rank biomarkers across multi-omic datasets. Statistical scoring with cross-validation and feature importance.",
    example: "Diagnostic panel optimization",
    color: "from-cyan-50 to-transparent border-l-4 border-l-cyan-400"
  },
  {
    icon: Microscope,
    title: "Cell Line Comparison",
    description: "Compare phenotypic responses across cell models. Aggregate assay results into composite sensitivity scores.",
    example: "Oncology panel profiling",
    color: "from-purple-50 to-transparent border-l-4 border-l-purple-400"
  },
  {
    icon: Brain,
    title: "Target Prioritization",
    description: "Score therapeutic targets using druggability, genetic association, and expression data. Weighted multi-criteria ranking.",
    example: "Rare disease target discovery",
    color: "from-amber-50 to-transparent border-l-4 border-l-amber-400"
  },
  {
    icon: TestTubeDiagonal,
    title: "Assay Development",
    description: "Optimize assay parameters with automated scoring of Z-prime, signal-to-noise, and reproducibility metrics.",
    example: "HTS assay qualification",
    color: "from-rose-50 to-transparent border-l-4 border-l-rose-400"
  }
]

export function UseCases() {
  return (
    <section id="use-cases" className="border-t border-border bg-card py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Use Cases
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Scoring Solutions for Every Challenge
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Wherever complex data meets decision-making, ENSCORE delivers clarity.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => (
            <Card key={useCase.title} className={`border-border bg-gradient-to-br ${useCase.color} transition-shadow hover:shadow-lg`}>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <useCase.icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{useCase.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {useCase.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Example:</span>
                  <span className="font-medium text-foreground">{useCase.example}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
