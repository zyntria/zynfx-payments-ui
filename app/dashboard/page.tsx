'use client'

import { useEffect, useState } from 'react'
import { apiClient, API_BASE_URL, type HealthStatus, type ExchangeRates, type AuditStats } from '@/lib/api-client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowRight, CheckCircle2, XCircle, TrendingUp, Activity, Zap, ExternalLink } from 'lucide-react'
import { Navigation } from '@/components/navigation'

interface RecentTransaction {
  id: string
  timestamp: string
  type: string
  action: string
  status: string
  details: any
  tx_hash?: string
  wallet_address?: string
}

export default function DashboardPage() {
  const [health, setHealth] = useState<HealthStatus | null>(null)
  const [rates, setRates] = useState<ExchangeRates | null>(null)
  const [stats, setStats] = useState<AuditStats | null>(null)
  const [recentTxs, setRecentTxs] = useState<RecentTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      setError(null)

      const [healthData, ratesData, statsData, logsData] = await Promise.all([
        apiClient.getHealth(),
        apiClient.getRates('USDC'),
        apiClient.getAuditStats(),
        fetch(`${API_BASE_URL}/v1/audit/logs`).then(r => r.json()).catch(() => ({ logs: [] }))
      ])

      setHealth(healthData)
      setRates(ratesData)
      setStats(statsData)
      setRecentTxs((logsData.logs || []).slice(0, 5))
    } catch (err: any) {
      setError(err.message || 'Failed to load data')
      console.error('Dashboard load error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto p-6 space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to connect to API: {error}
            <br />
            Make sure the API is running at {API_BASE_URL}
          </AlertDescription>
        </Alert>
        <Button onClick={loadData} className="mt-4">
          Retry
        </Button>
      </div>
    )
  }

  return (
    <>
      <Navigation />
      <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">ARC-FX Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Real-time cross-chain payments powered by Circle CCTP
          </p>
        </div>
        <Button onClick={loadData}>
          <Activity className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      {/* Status Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* API Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Status</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              {health?.status === 'healthy' ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold">Healthy</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-2xl font-bold">Down</span>
                </>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {health?.network?.name} - Block #{health?.network?.blockNumber}
            </p>
          </CardContent>
        </Card>

        {/* Total Settlements */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Settlements</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {health?.contracts?.settlement?.totalSettlements || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              On-chain transactions
            </p>
          </CardContent>
        </Card>

        {/* Total Batches */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Batch Payouts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {health?.contracts?.payouts?.totalBatches || 0}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Multi-recipient payouts
            </p>
          </CardContent>
        </Card>

        {/* 24h Activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">24h Activity</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.last_24h || 0}</div>
            <p className="text-xs text-muted-foreground mt-2">
              API requests
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Exchange Rates */}
      <Card>
        <CardHeader>
          <CardTitle>Live Exchange Rates</CardTitle>
          <CardDescription>
            Real-time rates from {rates?.source} • Updated: {new Date(rates?.timestamp || '').toLocaleTimeString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {rates && Object.entries(rates.rates).slice(0, 8).map(([currency, rate]) => (
              <div key={currency} className="flex items-center justify-between p-3 rounded-lg border">
                <div>
                  <p className="font-semibold">{currency}</p>
                  <p className="text-sm text-muted-foreground">{rates.base}</p>
                </div>
                <p className="text-xl font-bold">{typeof rate === 'number' ? rate.toFixed(4) : rate}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>Latest activity across all endpoints</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <a href="/audit">View All</a>
          </Button>
        </CardHeader>
        <CardContent>
          {recentTxs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No transactions yet. Make a payment to see activity here!
            </div>
          ) : (
            <div className="space-y-3">
              {recentTxs.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-start justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      {tx.status === 'success' ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : tx.status === 'failed' ? (
                        <XCircle className="h-4 w-4 text-red-500" />
                      ) : null}
                      <span className="font-semibold text-sm">{tx.action}</span>
                      <Badge variant="outline" className="text-xs">{tx.type}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {tx.id}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-muted-foreground">
                      {new Date(tx.timestamp).toLocaleTimeString()}
                    </div>
                    {tx.tx_hash && (
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="h-7 px-2"
                      >
                        <a
                          href={`https://testnet.arcscan.app/tx/${tx.tx_hash}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1"
                          title="View on ARC Explorer"
                        >
                          <ExternalLink className="h-3 w-3" />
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

      {/* Audit Statistics */}
      {stats && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Activity by Type</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(stats.by_type).map(([type, count]) => (
                  <div key={type} className="flex items-center justify-between">
                    <span className="capitalize">{type}</span>
                    <Badge variant="secondary">{count}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(stats.by_status).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="capitalize">{status}</span>
                    <Badge
                      variant={status === 'success' ? 'default' : status === 'failed' ? 'destructive' : 'secondary'}
                    >
                      {count}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button className="w-full justify-between" asChild>
            <a href="/payments">
              New Payment
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
          <Button className="w-full justify-between" variant="outline" asChild>
            <a href="/recipients">
              Manage Recipients
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </CardContent>
      </Card>

    </div>
    </>
  )
}

