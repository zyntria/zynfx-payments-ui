"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Shield, Lock, FileCheck, AlertCircle } from "lucide-react"

export function Compliance() {
  const features = [
    {
      icon: Shield,
      title: "Wallet Screening",
      description: "Automated screening of all recipient wallets against global sanctions lists and risk databases.",
    },
    {
      icon: Lock,
      title: "KYC Verification",
      description: "Optional KYC integration for high-value payouts and jurisdictions requiring identity verification.",
    },
    {
      icon: FileCheck,
      title: "Regulatory Compliance",
      description: "Built-in compliance checks for AML, CFT, and local regulations across 190+ countries.",
    },
    {
      icon: AlertCircle,
      title: "Risk Assessment",
      description: "Real-time risk scoring and flagging of suspicious wallets or transaction patterns.",
    },
  ]

  return (
    <section className="relative py-32 px-6 bg-gradient-to-b from-background via-[#14B8A6]/5 to-background">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(#14B8A6 1px, transparent 1px), linear-gradient(90deg, #14B8A6 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Space_Grotesk'] text-5xl md:text-6xl font-bold mb-6">
            <span className="text-[#14B8A6]">Compliance</span> First
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Security and regulatory compliance built into every transaction
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 bg-card/70 border-[#14B8A6]/20 hover:border-[#14B8A6]/50 transition-all duration-300 group h-full backdrop-blur-sm">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#14B8A6]/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-[#14B8A6]" />
                  </div>
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Compliance badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {["AML Compliant", "CFT Certified", "GDPR Ready", "SOC 2 Type II"].map((badge) => (
            <div
              key={badge}
              className="px-6 py-3 rounded-full bg-[#14B8A6]/10 border border-[#14B8A6]/30 text-[#14B8A6] font-semibold"
            >
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
