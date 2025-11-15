'use client'

import { useState, useEffect } from 'react'
import { API_BASE_URL } from '@/lib/api-client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Download, 
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  PieChart
} from 'lucide-react'

interface FinancialData {
  totalSpending: number
  totalIncome: number
  netBalance: number
  spendingByCurrency: Record<string, number>
  spendingByMonth: Array<{ month: string; amount: number }>
  spendingByChain: Record<string, number>
  transactionCount: number
  averageTransaction: number
}

export default function FinancialsPage() {
  const [data, setData] = useState<FinancialData>({
    totalSpending: 0,
    totalIncome: 0,
    netBalance: 0,
    spendingByCurrency: {},
    spendingByMonth: [],
    spendingByChain: {},
    transactionCount: 0,
    averageTransaction: 0
  })
  const [period, setPeriod] = useState<'month' | 'quarter' | 'year' | 'all'>('month')

  useEffect(() => {
    loadFinancialData()
  }, [period])

  const loadFinancialData = async () => {
    try {
      // Fetch audit logs from API
      const response = await fetch(`${API_BASE_URL}/v1/audit/logs?type=payout&limit=1000`)
      if (!response.ok) {
        console.error('Failed to fetch audit logs')
        return
      }

      const data = await response.json()
      const auditLogs = data.logs || []
      
      const paymentLogs = auditLogs.filter((log: any) => 
        log.type === 'payout' && log.status === 'success'
      )

    // Filter by period
    const now = new Date()
    const filteredLogs = paymentLogs.filter((log: any) => {
      const logDate = new Date(log.timestamp)
      switch (period) {
        case 'month':
          return logDate.getMonth() === now.getMonth() && 
                 logDate.getFullYear() === now.getFullYear()
        case 'quarter':
          const currentQuarter = Math.floor(now.getMonth() / 3)
          const logQuarter = Math.floor(logDate.getMonth() / 3)
          return logQuarter === currentQuarter && 
                 logDate.getFullYear() === now.getFullYear()
        case 'year':
          return logDate.getFullYear() === now.getFullYear()
        default:
          return true
      }
    })

    // Calculate spending
    let totalSpending = 0
    const byCurrency: Record<string, number> = {}
    const byChain: Record<string, number> = {}
    const byMonth: Record<string, number> = {}

    filteredLogs.forEach((log: any) => {
      const amount = log.amount || 0
      const currency = log.currency || 'USDC'
      const chain = log.metadata?.destinations?.[0] || 'ARC'
      const month = new Date(log.timestamp).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

      totalSpending += amount
      byCurrency[currency] = (byCurrency[currency] || 0) + amount
      byChain[chain] = (byChain[chain] || 0) + amount
      byMonth[month] = (byMonth[month] || 0) + amount
    })

    // Convert byMonth to array for charting
    const monthArray = Object.entries(byMonth).map(([month, amount]) => ({
      month,
      amount
    }))

    setData({
      totalSpending,
      totalIncome: 0, // You can add logic for income tracking
      netBalance: -totalSpending, // Negative because it's spending
      spendingByCurrency: byCurrency,
      spendingByMonth: monthArray,
      spendingByChain: byChain,
      transactionCount: filteredLogs.length,
      averageTransaction: filteredLogs.length > 0 ? totalSpending / filteredLogs.length : 0
    })
    } catch (error) {
      console.error('Error loading financial data:', error)
    }
  }

  const exportToCSV = () => {
    const csvContent = [
      ['Financial Report', period.toUpperCase()],
      [''],
      ['Summary'],
      ['Total Spending', data.totalSpending.toFixed(2)],
      ['Total Income', data.totalIncome.toFixed(2)],
      ['Net Balance', data.netBalance.toFixed(2)],
      ['Transaction Count', data.transactionCount],
      ['Average Transaction', data.averageTransaction.toFixed(2)],
      [''],
      ['Spending by Currency'],
      ...Object.entries(data.spendingByCurrency).map(([currency, amount]) => 
        [currency, amount.toFixed(2)]
      ),
      [''],
      ['Spending by Chain'],
      ...Object.entries(data.spendingByChain).map(([chain, amount]) => 
        [chain, amount.toFixed(2)]
      ),
      [''],
      ['Monthly Breakdown'],
      ...data.spendingByMonth.map(({ month, amount }) => 
        [month, amount.toFixed(2)]
      )
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `financial_report_${period}_${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const periodLabels = {
    month: 'This Month',
    quarter: 'This Quarter',
    year: 'This Year',
    all: 'All Time'
  }

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Financial Reports</h1>
            <p className="text-muted-foreground mt-2">
              Track spending, income, and generate balance sheets
            </p>
          </div>
          <div className="flex gap-2">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value as any)}
              className="px-4 py-2 border rounded-md bg-background"
            >
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
              <option value="all">All Time</option>
            </select>
            <Button onClick={exportToCSV}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spending</CardTitle>
              <ArrowDownRight className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">
                ${data.totalSpending.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {periodLabels[period]}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Income</CardTitle>
              <ArrowUpRight className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                ${data.totalIncome.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {periodLabels[period]}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Net Balance</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${data.netBalance >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                ${Math.abs(data.netBalance).toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {data.netBalance >= 0 ? 'Surplus' : 'Deficit'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.transactionCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Avg: ${data.averageTransaction.toFixed(2)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Breakdown */}
        <Tabs defaultValue="breakdown" className="space-y-4">
          <TabsList>
            <TabsTrigger value="breakdown">Breakdown</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="balance-sheet">Balance Sheet</TabsTrigger>
          </TabsList>

          <TabsContent value="breakdown" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              {/* By Currency */}
              <Card>
                <CardHeader>
                  <CardTitle>Spending by Currency</CardTitle>
                  <CardDescription>Breakdown of payments by currency</CardDescription>
                </CardHeader>
                <CardContent>
                  {Object.keys(data.spendingByCurrency).length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No spending data available
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(data.spendingByCurrency).map(([currency, amount]) => {
                        const percentage = (amount / data.totalSpending) * 100
                        return (
                          <div key={currency} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{currency}</Badge>
                                <span className="text-sm text-muted-foreground">
                                  {percentage.toFixed(1)}%
                                </span>
                              </div>
                              <span className="font-semibold">${amount.toFixed(2)}</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* By Chain */}
              <Card>
                <CardHeader>
                  <CardTitle>Spending by Blockchain</CardTitle>
                  <CardDescription>Distribution across different chains</CardDescription>
                </CardHeader>
                <CardContent>
                  {Object.keys(data.spendingByChain).length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No spending data available
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(data.spendingByChain).map(([chain, amount]) => {
                        const percentage = (amount / data.totalSpending) * 100
                        return (
                          <div key={chain} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Badge variant="secondary">{chain}</Badge>
                                <span className="text-sm text-muted-foreground">
                                  {percentage.toFixed(1)}%
                                </span>
                              </div>
                              <span className="font-semibold">${amount.toFixed(2)}</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Spending Trends</CardTitle>
                <CardDescription>Track spending over time</CardDescription>
              </CardHeader>
              <CardContent>
                {data.spendingByMonth.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No trend data available
                  </div>
                ) : (
                  <div className="space-y-4">
                    {data.spendingByMonth.map(({ month, amount }) => (
                      <div key={month} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{month}</span>
                          <span className="font-semibold">${amount.toFixed(2)}</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ 
                              width: `${Math.min((amount / Math.max(...data.spendingByMonth.map(m => m.amount))) * 100, 100)}%` 
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="balance-sheet" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Balance Sheet</CardTitle>
                <CardDescription>{periodLabels[period]} financial statement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Assets */}
                  <div>
                    <h3 className="font-semibold mb-3 text-lg">Assets</h3>
                    <div className="space-y-2 pl-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cash & Equivalents</span>
                        <span className="font-mono">${data.totalIncome.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-semibold">
                        <span>Total Assets</span>
                        <span className="font-mono">${data.totalIncome.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Liabilities */}
                  <div>
                    <h3 className="font-semibold mb-3 text-lg">Liabilities</h3>
                    <div className="space-y-2 pl-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payroll Obligations</span>
                        <span className="font-mono">${data.totalSpending.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-semibold">
                        <span>Total Liabilities</span>
                        <span className="font-mono">${data.totalSpending.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Equity */}
                  <div className="border-t-2 pt-4">
                    <h3 className="font-semibold mb-3 text-lg">Equity</h3>
                    <div className="space-y-2 pl-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Retained Earnings</span>
                        <span className={`font-mono ${data.netBalance >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          ${data.netBalance.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t pt-2 font-semibold text-lg">
                        <span>Total Equity</span>
                        <span className={`font-mono ${data.netBalance >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          ${data.netBalance.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Verification */}
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Assets = Liabilities + Equity</span>
                      <span className="font-mono">
                        ${data.totalIncome.toFixed(2)} = ${data.totalSpending.toFixed(2)} + ${data.netBalance.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

