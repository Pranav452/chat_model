import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function VerifyEmailPage() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center p-6 md:p-10 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/60 to-black/80" />
      <div className="relative w-full max-w-sm">
        <Card className="bg-white/5 backdrop-blur-md border-white/10 text-white">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
              <Mail className="h-6 w-6 text-white" />
            </div>
            <CardTitle className="text-2xl font-serif tracking-tight">Check your email</CardTitle>
            <CardDescription className="text-gray-300">We&apos;ve sent you a verification link to complete your registration</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-gray-300 mb-6">
              Click the link in your email to verify your account and start chatting with AI models.
            </p>
            <Button asChild variant="outline" className="w-full bg-white text-gray-900 hover:bg-gray-100">
              <Link href="/auth/login">Back to login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
