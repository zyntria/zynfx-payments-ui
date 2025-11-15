'use client'

import { useEffect, useState } from 'react'
import { apiClient, API_BASE_URL } from '@/lib/api-client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Navigation } from '@/components/navigation'
import { DashboardLayout } from '@/components/dashboard-layout'
import {
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Download,
  RefreshCw,
  Filter,
  ExternalLink,
} from 'lucide-react'

interface AuditLog {
  id: string
  timestamp: string
  type: string
  action: string
  status: 'success' | 'failed' | 'pending'
  details: any
  user?: string
  ip_address?: string
  tx_hash?: string
  wallet_address?: string
  amount?: number
  currency?: string
}

export default function AuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  useEffect(() => {
    loadLogs()
  }, [])

  async function loadLogs() {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`${API_BASE_URL}/v1/audit/logs`)
      if (!response.ok) throw new Error('Failed to fetch audit logs')
      const data = await response.json()
      setLogs(data.logs || [])
    } catch (err: any) {
      setError(err.message)
      console.error('Failed to load audit logs:', err)
    } finally {
      setLoading(false)
    }
  }

  async function handleExport() {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/audit/export`)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `audit-logs-${new Date().toISOString()}.csv`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error('Failed to export logs:', err)
    }
  }

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      searchTerm === '' ||
      log.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterType === 'all' || log.type === filterType

    return matchesSearch && matchesFilter
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'destructive' | 'secondary'> = {
      success: 'default',
      failed: 'destructive',
      pending: 'secondary',
    }
    return (
      <Badge variant={variants[status] || 'secondary'}>
        {status}
      </Badge>
    )
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Audit Logs</h1>
            <p className="text-muted-foreground mt-2">
              Complete transaction history and system events
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleExport} variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
            <Button onClick={loadLogs}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Filters</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID, type, or action..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-4 py-2 border rounded-md bg-background"
            >
              <option value="all">All Types</option>
              <option value="swap">Swaps</option>
              <option value="payout">Payouts</option>
              <option value="compliance">Compliance</option>
              <option value="cctp">CCTP Transfer</option>
            </select>
          </CardContent>
        </Card>

        {/* Error State */}
        {error && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Logs List */}
        <Card>
          <CardHeader>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>
              Showing {filteredLogs.length} of {logs.length} total logs
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">
                Loading audit logs...
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No audit logs found. Make some transactions to see them here!
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(log.status)}
                        <span className="font-semibold">{log.action}</span>
                        {getStatusBadge(log.status)}
                        <Badge variant="outline">{log.type}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        <span className="font-mono text-xs">{log.id}</span>
                      </div>
                      {log.details && (
                        <div className="text-sm text-muted-foreground">
                          {log.details.from_currency && log.details.to_currency && (
                            <span>
                              {log.details.from_currency} → {log.details.to_currency}
                              {log.details.amount && ` • ${log.details.amount}`}
                            </span>
                          )}
                          {log.details.destination_chain && (
                            <span> • Destination: {log.details.destination_chain}</span>
                          )}
                        </div>
                      )}
                      {log.wallet_address && (
                        <div className="text-xs text-muted-foreground font-mono mt-1">
                          {log.wallet_address.slice(0, 10)}...{log.wallet_address.slice(-8)}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right text-sm text-muted-foreground">
                        <div>{new Date(log.timestamp).toLocaleDateString()}</div>
                        <div className="text-xs">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      {log.tx_hash && (
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="h-8"
                        >
                          <a
                            href={`https://testnet.arcscan.app/tx/${log.tx_hash}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                          >
                            <ExternalLink className="h-3 w-3" />
                            <span className="text-xs">View on Explorer</span>
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}

