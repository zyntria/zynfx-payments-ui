'use client'

import { useState, useEffect } from 'react'
import { API_BASE_URL } from '@/lib/api-client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Download, 
  FileText, 
  Search, 
  Filter,
  Calendar,
  Printer,
  Mail
} from 'lucide-react'

interface Payslip {
  id: string
  recipientName: string
  recipientWallet: string
  amount: number
  currency: string
  paymentDate: string
  txHash?: string
  chain: string
  payPeriod: string
  companyName: string
}

export default function PayslipsPage() {
  const [payslips, setPayslips] = useState<Payslip[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPeriod, setFilterPeriod] = useState('all')

  useEffect(() => {
    loadPayslips()
  }, [])

  const loadPayslips = async () => {
    try {
      // Fetch audit logs from API
      const response = await fetch(`${API_BASE_URL}/v1/audit/logs?type=payout&limit=1000`)
      if (!response.ok) {
        console.error('Failed to fetch audit logs')
        return
      }

      const data = await response.json()
      const auditLogs = data.logs || []
      
      // Filter for successful payouts
      const paymentLogs = auditLogs.filter((log: any) => 
        log.type === 'payout' && log.status === 'success'
      )
      
      // Get saved recipients for names
      const savedRecipients = localStorage.getItem('recipients')
      const recipients = savedRecipients ? JSON.parse(savedRecipients) : []
      
      // Generate payslips from payment logs
      const generatedPayslips: Payslip[] = paymentLogs.flatMap((log: any) => {
        const details = log.metadata || {}
        const recipientCount = details.recipient_count || 1
        
        // Try to match with saved recipients
        const recipientsList: any[] = []
        for (let i = 0; i < recipientCount; i++) {
          const wallet = log.wallet_address || ''
          const savedRecipient = recipients.find((r: any) => 
            r.wallet.toLowerCase() === wallet.toLowerCase()
          )
          
          recipientsList.push({
            name: savedRecipient?.name || `Recipient ${i + 1}`,
            wallet: wallet,
            amount: log.amount / recipientCount, // Distribute evenly if batch
            currency: log.currency || 'USDC',
            destination_chain: details.destinations?.[0] || 'ARC'
          })
        }
        
        return recipientsList.map((recipient: any, index: number) => ({
          id: `${log.id}_${index}`,
          recipientName: recipient.name,
          recipientWallet: recipient.wallet,
          amount: recipient.amount,
          currency: recipient.currency,
          paymentDate: log.timestamp,
          txHash: log.tx_hash,
          chain: recipient.destination_chain,
          payPeriod: new Date(log.timestamp).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          companyName: 'Your Company Name'
        }))
      })
      
      setPayslips(generatedPayslips)
    } catch (error) {
      console.error('Error loading payslips:', error)
    }
  }

  const generatePayslipPDF = (payslip: Payslip) => {
    // Generate PDF content
    const content = `
PAYSLIP
═══════════════════════════════════════════

Company: ${payslip.companyName}
Pay Period: ${payslip.payPeriod}
Payment Date: ${new Date(payslip.paymentDate).toLocaleDateString()}

RECIPIENT INFORMATION
───────────────────────────────────────────
Name: ${payslip.recipientName}
Wallet: ${payslip.recipientWallet}

PAYMENT DETAILS
───────────────────────────────────────────
Amount: ${payslip.amount} ${payslip.currency}
Blockchain: ${payslip.chain}
${payslip.txHash ? `Transaction: ${payslip.txHash}` : ''}

VERIFICATION
───────────────────────────────────────────
Payment ID: ${payslip.id}
Status: Completed
${payslip.txHash ? `Verify: https://testnet.arcscan.app/tx/${payslip.txHash}` : ''}

═══════════════════════════════════════════
This is an automatically generated payslip.
For questions, contact your HR department.
    `

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `payslip_${payslip.recipientName.replace(/\s+/g, '_')}_${payslip.payPeriod.replace(/\s+/g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const printPayslip = (payslip: Payslip) => {
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payslip - ${payslip.recipientName}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
          h1 { color: #14B8A6; border-bottom: 3px solid #14B8A6; padding-bottom: 10px; }
          h2 { color: #333; margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          .info { margin: 10px 0; }
          .label { font-weight: bold; display: inline-block; width: 150px; }
          .amount { font-size: 24px; color: #14B8A6; font-weight: bold; margin: 20px 0; }
          .footer { margin-top: 40px; padding-top: 20px; border-top: 2px solid #14B8A6; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <h1>PAYSLIP</h1>
        <div class="info"><span class="label">Company:</span> ${payslip.companyName}</div>
        <div class="info"><span class="label">Pay Period:</span> ${payslip.payPeriod}</div>
        <div class="info"><span class="label">Payment Date:</span> ${new Date(payslip.paymentDate).toLocaleDateString()}</div>
        
        <h2>Recipient Information</h2>
        <div class="info"><span class="label">Name:</span> ${payslip.recipientName}</div>
        <div class="info"><span class="label">Wallet Address:</span> ${payslip.recipientWallet}</div>
        
        <h2>Payment Details</h2>
        <div class="amount">${payslip.amount} ${payslip.currency}</div>
        <div class="info"><span class="label">Blockchain:</span> ${payslip.chain}</div>
        ${payslip.txHash ? `<div class="info"><span class="label">Transaction Hash:</span> ${payslip.txHash}</div>` : ''}
        
        <h2>Verification</h2>
        <div class="info"><span class="label">Payment ID:</span> ${payslip.id}</div>
        <div class="info"><span class="label">Status:</span> Completed ✓</div>
        ${payslip.txHash ? `<div class="info"><span class="label">Verify On-Chain:</span> https://testnet.arcscan.app/tx/${payslip.txHash}</div>` : ''}
        
        <div class="footer">
          This is an automatically generated payslip. For questions, contact your HR department.
        </div>
      </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  const filteredPayslips = payslips.filter(payslip => {
    const matchesSearch = 
      payslip.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payslip.recipientWallet.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesPeriod = filterPeriod === 'all' || payslip.payPeriod === filterPeriod

    return matchesSearch && matchesPeriod
  })

  const uniquePeriods = [...new Set(payslips.map(p => p.payPeriod))]

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Payslips</h1>
            <p className="text-muted-foreground mt-2">
              Generate and manage employee payslips
            </p>
          </div>
          <Button onClick={loadPayslips}>
            <FileText className="mr-2 h-4 w-4" />
            Refresh Payslips
          </Button>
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
                  placeholder="Search by name or wallet..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <select
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value)}
              className="px-4 py-2 border rounded-md bg-background"
            >
              <option value="all">All Periods</option>
              {uniquePeriods.map(period => (
                <option key={period} value={period}>{period}</option>
              ))}
            </select>
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Payslips</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{payslips.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {payslips.filter(p => {
                  const payslipDate = new Date(p.paymentDate)
                  const now = new Date()
                  return payslipDate.getMonth() === now.getMonth() && 
                         payslipDate.getFullYear() === now.getFullYear()
                }).length}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {payslips.reduce((sum, p) => sum + p.amount, 0).toFixed(2)} USDC
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payslips List */}
        <Card>
          <CardHeader>
            <CardTitle>Generated Payslips</CardTitle>
            <CardDescription>
              Showing {filteredPayslips.length} of {payslips.length} payslips
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredPayslips.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No payslips found. Process some payments to generate payslips!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPayslips.map((payslip) => (
                  <div
                    key={payslip.id}
                    className="flex items-start justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{payslip.recipientName}</span>
                        <Badge variant="outline">{payslip.payPeriod}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div className="font-mono text-xs">
                          {payslip.recipientWallet.slice(0, 10)}...{payslip.recipientWallet.slice(-8)}
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-primary">
                            {payslip.amount} {payslip.currency}
                          </span>
                          <Badge variant="secondary" className="text-xs">{payslip.chain}</Badge>
                          <span className="text-xs">
                            {new Date(payslip.paymentDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => printPayslip(payslip)}
                        title="Print Payslip"
                      >
                        <Printer className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => generatePayslipPDF(payslip)}
                        title="Download Payslip"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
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

