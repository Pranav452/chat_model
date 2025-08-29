import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    content:
      "This platform has revolutionized how we approach AI in our development workflow. Being able to compare responses from different models saves us hours of testing.",
    author: "Sarah Chen",
    role: "Senior Developer",
    company: "TechCorp",
    avatar: "/professional-woman-developer.png",
    rating: 5,
  },
  {
    content:
      "The conversation management and analytics features are incredible. We can track which models perform best for different types of queries.",
    author: "Marcus Rodriguez",
    role: "AI Research Lead",
    company: "InnovateLab",
    avatar: "/professional-man-researcher.png",
    rating: 5,
  },
  {
    content:
      "Finally, a tool that lets us leverage the strengths of multiple AI models without switching between different platforms. Game changer!",
    author: "Emily Watson",
    role: "Product Manager",
    company: "StartupXYZ",
    avatar: "/professional-woman-manager.png",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Trusted by developers and teams worldwide
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            See what our users are saying about their experience with multi-model AI chat
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid max-w-xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="bg-card/50 backdrop-blur-sm border-border/50">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-primary fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-base leading-relaxed text-foreground mb-6">
                    "{testimonial.content}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.author} />
                      <AvatarFallback>
                        {testimonial.author
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.author}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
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
