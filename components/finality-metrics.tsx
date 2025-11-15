"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function FinalityMetrics() {
  const metrics = [
    {
      value: "<1s",
      label: "Settlement Finality",
      description: "Sub-second transaction confirmation on ARC Network",
      color: "#14B8A6",
    },
    {
      value: "99.99%",
      label: "Uptime SLA",
      description: "Enterprise-grade reliability for mission-critical payouts",
      color: "#14B8A6",
    },
    {
      value: "$0.001",
      label: "Average Fee",
      description: "Minimal transaction costs for any payout size",
      color: "#14B8A6",
    },
    {
      value: "190+",
      label: "Countries",
      description: "Global coverage with local stablecoin support",
      color: "#14B8A6",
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
            Finality <span className="text-[#14B8A6]">Metrics</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Performance metrics that matter for global payouts
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 bg-gradient-to-br from-[#14B8A6]/10 to-background/50 border-[#14B8A6]/30 hover:border-[#14B8A6]/60 transition-all duration-300 group h-full backdrop-blur-sm text-center relative overflow-hidden">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-[#14B8A6]/5 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>

                <div className="relative z-10">
                  <div className="text-6xl font-bold text-[#14B8A6] mb-4 font-['Space_Grotesk']">{metric.value}</div>
                  <h3 className="font-['Space_Grotesk'] text-xl font-bold mb-3">{metric.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{metric.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card className="p-8 bg-card/50 border-[#14B8A6]/20 inline-block backdrop-blur-sm">
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              <span className="text-[#14B8A6] font-semibold">Deterministic Settlement:</span> Every transaction is
              confirmed on-chain with cryptographic proof, ensuring transparency and auditability for all stakeholders.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
