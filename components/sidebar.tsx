'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  Send,
  Users,
  FileText,
  Shield,
  Settings,
  Building2,
  Receipt,
  TrendingUp,
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Payments', href: '/payments', icon: Send },
  { name: 'Recipients', href: '/recipients', icon: Users },
  { name: 'Payslips', href: '/payslips', icon: Receipt },
  { name: 'Financials', href: '/financials', icon: TrendingUp },
  { name: 'Audit Logs', href: '/audit', icon: FileText },
  { name: 'Compliance', href: '/compliance', icon: Shield },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b px-6">
        <div className="h-8 w-8 rounded-full bg-primary" />
        <span className="text-xl font-bold text-primary">
          ARC-FX
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
              {isActive && <span className="ml-auto">›</span>}
            </Link>
          )
        })}
      </nav>

      {/* Organization Info */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-lg bg-accent/50 p-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">
              {typeof window !== 'undefined' && localStorage.getItem('organization')
                ? JSON.parse(localStorage.getItem('organization') || '{}').organizationName
                : 'Your Organization'}
            </p>
            <p className="text-xs text-muted-foreground">Organization</p>
          </div>
        </div>
      </div>
    </div>
  )
}

