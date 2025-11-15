"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Shield, DollarSign, Activity, Bell, FileText } from "lucide-react"

export function KeyApis() {
  const apis = [
    {
      icon: Shield,
      endpoint: "/v1/compliance/check-batch",
      name: "Compliance Check",
      description: "Pre-screen wallets and KYC data to ensure regulatory compliance before processing payouts.",
      method: "POST",
      features: ["Wallet screening", "KYC verification", "Risk assessment"],
    },
    {
      icon: DollarSign,
      endpoint: "/v1/quote",
      name: "FX Quotes",
      description: "Get real-time foreign exchange quotes for automatic USD to local stablecoin conversion.",
      method: "GET",
      features: ["Real-time rates", "Multi-currency", "Low fees"],
    },
    {
      icon: Activity,
      endpoint: "/v1/payouts",
      name: "Execute Payouts",
      description: "Batch process global payouts with sub-second finality and instant confirmation.",
      method: "POST",
      features: ["Batch processing", "Instant settlement", "Status tracking"],
    },
    {
      icon: Code2,
      endpoint: "/v1/swap",
      name: "Currency Swap",
      description: "Auto-convert between stablecoins using optimal routing and minimal slippage.",
      method: "POST",
      features: ["Optimal routing", "Best rates", "Low slippage"],
    },
    {
      icon: Bell,
      endpoint: "/v1/webhooks",
      name: "Webhooks",
      description: "Real-time notifications for payout status updates and transaction confirmations.",
      method: "POST",
      features: ["Real-time updates", "Custom events", "Secure delivery"],
    },
    {
      icon: FileText,
      endpoint: "/v1/audit/logs",
      name: "Audit Logs",
      description: "Export comprehensive audit trails and transaction logs for accounting and compliance.",
      method: "GET",
      features: ["Full history", "CSV export", "Compliance ready"],
    },
  ]

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-background via-[#14B8A6]/5 to-background">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold mb-6">
            Key <span className="text-[#14B8A6]">APIs</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Powerful endpoints that make global payments simple and secure
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {apis.map((api, index) => (
            <motion.div
              key={api.endpoint}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card className="p-6 bg-card/70 border-[#14B8A6]/20 hover:border-[#14B8A6]/50 transition-all duration-300 group h-full backdrop-blur-sm hover:shadow-lg hover:shadow-[#14B8A6]/10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center group-hover:bg-[#14B8A6]/20 transition-colors">
                    <api.icon className="w-6 h-6 text-[#14B8A6]" />
                  </div>
                  <Badge variant="outline" className="border-[#14B8A6]/30 text-[#14B8A6] text-xs">
                    {api.method}
                  </Badge>
                </div>

                <h3 className="font-['Space_Grotesk'] text-xl font-bold mb-2">{api.name}</h3>
                <code className="text-sm text-[#14B8A6]/70 block mb-3 font-mono">{api.endpoint}</code>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{api.description}</p>

                <div className="flex flex-wrap gap-2">
                  {api.features.map((feature) => (
                    <span key={feature} className="text-xs px-2 py-1 rounded bg-[#14B8A6]/5 text-muted-foreground">
                      {feature}
                    </span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
