"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Zap, Users, Globe } from "lucide-react"

export function ExecutiveSummary() {
  const features = [
    {
      icon: Zap,
      title: "Purpose",
      description:
        "Enable instant, compliant payouts to individuals across the world — ideal for hackathon prizes, gig economy earnings, or remote salaries.",
    },
    {
      icon: Users,
      title: "Target Users",
      description: "Hackathon organizers, DAOs, gig platforms, or companies paying remote teams.",
    },
    {
      icon: Globe,
      title: "Goal",
      description:
        'Abstract away blockchain complexity; users simply click "Pay All" and ARC-Pay handles FX, compliance, and deterministic settlement.',
    },
  ]

  return (
    <section className="relative py-32 px-6">
      {/* Glowing frame effect */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#14B8A6] to-transparent"></div>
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
            Executive <span className="text-[#14B8A6]">Summary</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            The economic OS for the internet, built for the future of global payments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-8 bg-card/50 border-[#14B8A6]/20 hover:border-[#14B8A6]/50 transition-all duration-300 group h-full backdrop-blur-sm">
                <div className="w-16 h-16 rounded-2xl bg-[#14B8A6]/10 flex items-center justify-center mb-6 group-hover:bg-[#14B8A6]/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-[#14B8A6]" />
                </div>
                <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
