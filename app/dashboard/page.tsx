import { Suspense } from "react"
import { DashboardContent } from "@/components/dashboard/dashboard-content"
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton"

export default function DashboardPage() {
  return (
    <div className="relative container mx-auto p-6 max-w-7xl">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black to-black" />
      <div className="mb-8">
        <h1 className="text-3xl font-serif tracking-tight text-white">Dashboard</h1>
        <p className="text-gray-300 mt-2">Manage your conversations and track your AI usage</p>
      </div>

      <Suspense fallback={<DashboardSkeleton />}>
        <div className="bg-white/5 border border-white/10 rounded-xl backdrop-blur-md p-4">
          <DashboardContent />
        </div>
      </Suspense>
    </div>
  )
}
