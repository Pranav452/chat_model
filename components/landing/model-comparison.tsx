import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star } from "lucide-react"

const models = [
  {
    name: "OpenAI GPT-4",
    description: "Advanced reasoning and complex problem solving",
    strengths: ["Code generation", "Mathematical reasoning", "Creative writing", "Analysis"],
    badge: "Most Popular",
    color: "bg-green-500",
  },
  {
    name: "Google Gemini",
    description: "Multimodal AI with vision and text capabilities",
    strengths: ["Image analysis", "Multimodal tasks", "Real-time information", "Research"],
    badge: "Multimodal",
    color: "bg-blue-500",
  },
  {
    name: "Anthropic Claude",
    description: "Helpful, harmless, and honest AI assistant",
    strengths: ["Safety-focused", "Long conversations", "Ethical reasoning", "Detailed analysis"],
    badge: "Safety First",
    color: "bg-purple-500",
  },
]

export function ModelComparison() {
  return (
    <section className="py-20 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Compare AI Models Side by Side
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            Each AI model has unique strengths. Use them together to get comprehensive insights.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {models.map((model) => (
              <Card
                key={model.name}
                className="relative overflow-hidden border-2 hover:border-primary/50 transition-colors"
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`h-3 w-3 rounded-full ${model.color}`} />
                    <Badge variant="outline" className="text-xs">
                      {model.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    {model.name}
                    {model.badge === "Most Popular" && <Star className="h-4 w-4 text-primary fill-current" />}
                  </CardTitle>
                  <CardDescription className="text-base">{model.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm text-foreground">Key Strengths:</h4>
                    <ul className="space-y-2">
                      {model.strengths.map((strength) => (
                        <li key={strength} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-primary flex-shrink-0" />
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
