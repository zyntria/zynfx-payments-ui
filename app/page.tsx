import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { ExecutiveSummary } from "@/components/executive-summary"
import { UserFlow } from "@/components/user-flow"
import { Compliance } from "@/components/compliance"
import { FinalityMetrics } from "@/components/finality-metrics"
import { DemoScreens } from "@/components/demo-screens"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background text-foreground overflow-hidden">
        <Hero />
        <ExecutiveSummary />
        <UserFlow />
        <Compliance />
        <FinalityMetrics />
        <DemoScreens />
        <Footer />
      </main>
    </>
  )
}
