import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Zap, BarChart3, Shield } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "Multi-Model Support",
    description: "Chat with GPT-4, Gemini Pro, and Claude 3.5 Sonnet all from one interface.",
  },
  {
    icon: Zap,
    title: "Seamless Switching",
    description: "Switch between AI models mid-conversation without losing context.",
  },
  {
    icon: BarChart3,
    title: "Usage Analytics",
    description: "Track your usage, costs, and model preferences with detailed analytics.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your conversations are encrypted and stored securely with full privacy control.",
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose Our Platform?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience the power of multiple AI models with features designed for productivity and insight.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <feature.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
