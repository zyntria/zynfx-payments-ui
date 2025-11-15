'use client'

import { useState } from 'react'
import { API_BASE_URL } from '@/lib/api-client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Navigation } from '@/components/navigation'
import { DashboardLayout } from '@/components/dashboard-layout'
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Shield,
  Search,
  Info,
} from 'lucide-react'

interface ComplianceResult {
  wallet: string
  status: 'approved' | 'flagged' | 'rejected'
  risk_score: number
  checks: {
    sanctions: boolean
    high_risk: boolean
    fraud: boolean
  }
  message: string
}

export default function CompliancePage() {
  const [walletAddress, setWalletAddress] = useState('')
  const [walletList, setWalletList] = useState('')
  const [result, setResult] = useState<ComplianceResult | null>(null)
  const [batchResults, setBatchResults] = useState<ComplianceResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function checkSingleWallet() {
    if (!walletAddress.trim()) {
      setError('Please enter a wallet address')
      return
    }

    try {
      setLoading(true)
      setError(null)
      setResult(null)

      const response = await fetch(`${API_BASE_URL}/v1/compliance/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet_address: walletAddress }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Compliance check failed')

      setResult(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function checkBatchWallets() {
    const wallets = walletList
      .split('\n')
      .map((w) => w.trim())
      .filter((w) => w.length > 0)

    if (wallets.length === 0) {
      setError('Please enter at least one wallet address')
      return
    }

    try {
      setLoading(true)
      setError(null)
      setBatchResults([])

      const response = await fetch(`${API_BASE_URL}/v1/compliance/check-batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallets }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Batch compliance check failed')

      setBatchResults(data.results || [])
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case 'flagged':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'destructive' | 'secondary'> = {
      approved: 'default',
      flagged: 'secondary',
      rejected: 'destructive',
    }
    return <Badge variant={variants[status] || 'secondary'}>{status}</Badge>
  }

  const getRiskColor = (score: number) => {
    if (score <= 30) return 'text-green-500'
    if (score <= 70) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold">Compliance Checks</h1>
          <p className="text-muted-foreground mt-2">
            Verify wallet addresses against sanctions lists and risk databases
          </p>
        </div>

        {/* Info Alert */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            All recipient wallets are automatically screened before payments are processed.
            Use this tool to manually check addresses.
          </AlertDescription>
        </Alert>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Single Wallet Check */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Single Wallet Check
            </CardTitle>
            <CardDescription>
              Check a single wallet address for compliance issues
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter wallet address (0x... or base58)"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                className="flex-1 font-mono"
              />
              <Button onClick={checkSingleWallet} disabled={loading}>
                <Search className="mr-2 h-4 w-4" />
                Check
              </Button>
            </div>

            {result && (
              <div className="p-4 rounded-lg border bg-card space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(result.status)}
                    <span className="font-semibold">Compliance Status</span>
                  </div>
                  {getStatusBadge(result.status)}
                </div>

                <div className="text-sm text-muted-foreground font-mono break-all">
                  {result.wallet}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm">Risk Score:</span>
                  <span className={`text-lg font-bold ${getRiskColor(result.risk_score)}`}>
                    {result.risk_score}/100
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-medium">Checks:</div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex items-center gap-2 text-sm">
                      {result.checks.sanctions ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-500" />
                      )}
                      <span>Sanctions</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      {result.checks.high_risk ? (
                        <XCircle className="h-4 w-4 text-red-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                      <span>Risk Level</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      {result.checks.fraud ? (
                        <XCircle className="h-4 w-4 text-red-500" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      )}
                      <span>Fraud</span>
                    </div>
                  </div>
                </div>

                <Alert>
                  <AlertDescription>{result.message}</AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Batch Wallet Check */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Batch Wallet Check
            </CardTitle>
            <CardDescription>
              Check multiple wallet addresses at once (one per line)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Enter wallet addresses, one per line&#10;0x1234...&#10;0x5678...&#10;ABcd..."
              value={walletList}
              onChange={(e) => setWalletList(e.target.value)}
              className="font-mono min-h-[150px]"
            />
            <Button onClick={checkBatchWallets} disabled={loading} className="w-full">
              <Shield className="mr-2 h-4 w-4" />
              Check Batch
            </Button>

            {batchResults.length > 0 && (
              <div className="space-y-2">
                <div className="font-semibold">
                  Results ({batchResults.length} wallets checked)
                </div>
                {batchResults.map((result, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg border bg-card flex items-center justify-between"
                  >
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(result.status)}
                        <span className="text-sm font-mono truncate">
                          {result.wallet}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Risk Score: <span className={getRiskColor(result.risk_score)}>
                          {result.risk_score}/100
                        </span>
                      </div>
                    </div>
                    {getStatusBadge(result.status)}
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

