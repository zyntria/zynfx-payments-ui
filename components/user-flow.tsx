"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Upload, Shield, Eye, Zap, CheckCircle, FileDown } from "lucide-react"

export function UserFlow() {
  const steps = [
    {
      icon: Upload,
      number: "01",
      title: "Upload Payout List",
      description: "Import CSV or connect to Notion/Google Sheet with recipient details.",
    },
    {
      icon: Shield,
      number: "02",
      title: "Compliance Pre-Check",
      description: "Automatic wallet screening via /v1/compliance/check-batch flags risky wallets.",
    },
    {
      icon: Eye,
      number: "03",
      title: "Preview FX Quotes",
      description: "Review real-time currency conversions for each payout via /v1/quote.",
    },
    {
      icon: Zap,
      number: "04",
      title: "Execute Payout",
      description: "Single click triggers /v1/payouts batch call for instant distribution.",
    },
    {
      icon: CheckCircle,
      number: "05",
      title: "View Finality",
      description: "Monitor <1s confirmations in real-time via /v1/payouts/{jobId}.",
    },
    {
      icon: FileDown,
      number: "06",
      title: "Export Audit",
      description: "Download comprehensive CSV logs via /v1/audit/logs for accounting.",
    },
  ]

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold mb-6">
            User <span className="text-[#14B8A6]">Flow</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Six simple steps from upload to audit
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/4 -right-4 w-8 h-px bg-gradient-to-r from-[#14B8A6]/50 to-transparent z-0"></div>
              )}

              <Card className="p-8 bg-card/50 border-[#14B8A6]/20 hover:border-[#14B8A6]/50 transition-all duration-300 group h-full backdrop-blur-sm relative overflow-hidden">
                {/* Number badge */}
                <div className="absolute top-4 right-4 text-6xl font-bold text-[#14B8A6]/10 font-['Space_Grotesk']">
                  {step.number}
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/10 flex items-center justify-center mb-6 group-hover:bg-[#14B8A6]/20 transition-colors">
                    <step.icon className="w-8 h-8 text-[#14B8A6]" />
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
