"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Play } from "lucide-react"

export function DemoScreens() {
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
            See It In <span className="text-[#14B8A6]">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Experience the future of global payouts
          </p>
        </motion.div>

        {/* Demo preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-16"
        >
          <Card className="p-2 bg-gradient-to-br from-[#14B8A6]/20 to-background/50 border-[#14B8A6]/30 backdrop-blur-sm overflow-hidden">
            <div className="aspect-video bg-black/80 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Placeholder for demo video/screenshot */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/10 to-transparent"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 rounded-full bg-[#14B8A6]/20 border-2 border-[#14B8A6] flex items-center justify-center mb-6 mx-auto hover:bg-[#14B8A6]/30 transition-colors cursor-pointer">
                  <Play className="w-12 h-12 text-[#14B8A6] ml-1" />
                </div>
                <p className="text-2xl font-['Space_Grotesk'] font-bold">Watch Demo</p>
                <p className="text-muted-foreground mt-2">See ARC-Pay in action (2:30)</p>
              </div>

              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(#14B8A6 1px, transparent 1px), linear-gradient(90deg, #14B8A6 1px, transparent 1px)`,
                  backgroundSize: "30px 30px",
                }}
              ></div>
            </div>
          </Card>
        </motion.div>

        {/* Differentiation callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <Card className="p-8 md:p-12 bg-gradient-to-r from-[#14B8A6]/10 to-transparent border-[#14B8A6]/30 backdrop-blur-sm">
            <h3 className="font-['Space_Grotesk'] text-3xl font-bold mb-6">
              Why <span className="text-[#14B8A6]">ARC-Pay?</span>
            </h3>
            <ul className="space-y-4 text-lg text-foreground">
              <li className="flex items-start gap-3">
                <span className="text-[#14B8A6] mt-1">✓</span>
                <span>
                  <strong className="font-semibold">One-click global payroll</strong> in stablecoins — no complex
                  blockchain knowledge required
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#14B8A6] mt-1">✓</span>
                <span>
                  <strong className="font-semibold">Integrated compliance</strong> and deterministic finality built into
                  every transaction
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#14B8A6] mt-1">✓</span>
                <span>
                  <strong className="font-semibold">Ideal for showcasing ARC's vision:</strong> "Economic OS for the
                  Internet"
                </span>
              </li>
            </ul>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
