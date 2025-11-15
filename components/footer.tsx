export function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-[#14B8A6]/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold mb-4">
              ARC<span className="text-[#14B8A6]">-Pay</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Instant, compliant payouts to individuals across the world. The economic OS for the internet.
            </p>
          </div>

          <div>
            <h4 className="font-['Space_Grotesk'] font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  API Docs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Space_Grotesk'] font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Status
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-['Space_Grotesk'] font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#14B8A6] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#14B8A6]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2025 ARC-Pay. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-[#14B8A6] transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-[#14B8A6] transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-[#14B8A6] transition-colors">
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
