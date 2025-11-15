'use client'

import { useEffect, useState } from 'react'
import { API_BASE_URL } from '@/lib/api-client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Plus,
  Download,
  Upload,
  Trash2,
  Edit,
  User,
  FileSpreadsheet,
  CheckCircle2,
  Copy,
  AlertTriangle,
  XCircle,
  Shield,
  Loader2,
} from 'lucide-react'

export interface SavedRecipient {
  id: string
  name: string
  wallet: string
  currency: string
  defaultAmount?: number
  chain: string
  email?: string
  notes?: string
  createdAt: string
  complianceStatus?: 'approved' | 'flagged' | 'rejected' | 'pending' | 'unchecked'
  complianceRiskScore?: number
  complianceCheckedAt?: string
}

const STORAGE_KEY = 'arcfx-recipients'

export default function RecipientsPage() {
  const [recipients, setRecipients] = useState<SavedRecipient[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [checkingCompliance, setCheckingCompliance] = useState(false)

  useEffect(() => {
    loadRecipients()
  }, [])

  const loadRecipients = () => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setRecipients(JSON.parse(saved))
      } catch (error) {
        console.error('Failed to load recipients:', error)
      }
    }
  }

  const saveRecipients = (newRecipients: SavedRecipient[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newRecipients))
    setRecipients(newRecipients)
  }

  const checkCompliance = async (wallet: string): Promise<{
    status: 'approved' | 'flagged' | 'rejected'
    riskScore: number
  }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/v1/compliance/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet_address: wallet }),
      })

      const data = await response.json()
      return {
        status: data.status,
        riskScore: data.risk_score,
      }
    } catch (error) {
      console.error('Compliance check failed:', error)
      return { status: 'flagged', riskScore: 50 }
    }
  }

  const handleAddRecipient = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    
    const wallet = formData.get('wallet') as string
    
    setCheckingCompliance(true)
    
    try {
      // Run compliance check
      const compliance = await checkCompliance(wallet)
      
      const newRecipient: SavedRecipient = {
        id: Date.now().toString(),
        name: formData.get('name') as string,
        wallet: wallet,
        currency: formData.get('currency') as string,
        defaultAmount: parseFloat(formData.get('amount') as string) || undefined,
        chain: formData.get('chain') as string,
        email: formData.get('email') as string || undefined,
        notes: formData.get('notes') as string || undefined,
        createdAt: new Date().toISOString(),
        complianceStatus: compliance.status,
        complianceRiskScore: compliance.riskScore,
        complianceCheckedAt: new Date().toISOString(),
      }

      saveRecipients([...recipients, newRecipient])
      setDialogOpen(false)
      
      // Reset form after dialog closes
      setTimeout(() => {
        form.reset()
      }, 100)
    } catch (error) {
      console.error('Failed to add recipient:', error)
    } finally {
      setCheckingCompliance(false)
    }
  }

  const handleDeleteRecipient = (id: string) => {
    if (confirm('Are you sure you want to delete this recipient?')) {
      saveRecipients(recipients.filter(r => r.id !== id))
    }
  }

  const handleExportCSV = () => {
    const header = 'Name,Wallet Address,Currency,Amount,Chain,Email,Notes'
    const rows = recipients.map(r => 
      `${r.name},"${r.wallet}",${r.currency},${r.defaultAmount || ''},${r.chain},${r.email || ''},${r.notes || ''}`
    )
    const csv = [header, ...rows].join('\n')
    
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `recipients-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      const lines = text.split('\n')
      const imported: SavedRecipient[] = []

      // Skip header row
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim()
        if (!line) continue

        const [name, wallet, currency, amount, chain, email, notes] = line.split(',')
        if (wallet && currency) {
          imported.push({
            id: Date.now().toString() + i,
            name: name?.trim() || 'Unknown',
            wallet: wallet.replace(/"/g, '').trim(),
            currency: currency.trim(),
            defaultAmount: amount ? parseFloat(amount.trim()) : undefined,
            chain: chain?.trim() || 'ARC',
            email: email?.trim(),
            notes: notes?.trim(),
            createdAt: new Date().toISOString(),
          })
        }
      }

      saveRecipients([...recipients, ...imported])
    }

    reader.readAsText(file)
    e.target.value = '' // Reset input
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getComplianceIcon = (status?: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case 'flagged':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'pending':
        return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
      default:
        return <Shield className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getComplianceBadge = (status?: string) => {
    const variants: Record<string, 'default' | 'destructive' | 'secondary'> = {
      approved: 'default',
      flagged: 'secondary',
      rejected: 'destructive',
    }
    return (
      <Badge variant={variants[status || 'unchecked'] || 'secondary'} className="capitalize">
        {status || 'Unchecked'}
      </Badge>
    )
  }

  const filteredRecipients = recipients.filter(r =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.wallet.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Recipients</h1>
            <p className="text-muted-foreground mt-2">
              Manage saved payment recipients
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExportCSV} disabled={recipients.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
            <Label htmlFor="import-csv" className="cursor-pointer">
              <Button variant="outline" asChild>
                <span>
                  <Upload className="mr-2 h-4 w-4" />
                  Import CSV
                </span>
              </Button>
              <Input
                id="import-csv"
                type="file"
                accept=".csv"
                onChange={handleImportCSV}
                className="hidden"
              />
            </Label>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Recipient
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Recipient</DialogTitle>
                  <DialogDescription>
                    Save recipient details for quick payments
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddRecipient}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name *</Label>
                        <Input id="name" name="name" placeholder="John Doe" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email (Optional)</Label>
                        <Input id="email" name="email" type="email" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="wallet">Wallet Address *</Label>
                      <Input
                        id="wallet"
                        name="wallet"
                        placeholder="0x... or Solana address"
                        required
                        className="font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency *</Label>
                        <Select name="currency" required defaultValue="USDC">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="USDC">USDC</SelectItem>
                            <SelectItem value="EURC">EURC</SelectItem>
                            <SelectItem value="USYC">USYC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="amount">Default Amount</Label>
                        <Input
                          id="amount"
                          name="amount"
                          type="number"
                          step="0.01"
                          placeholder="100.00"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="chain">Chain *</Label>
                        <Select name="chain" required defaultValue="ARC">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ARC">ARC</SelectItem>
                            <SelectItem value="ETHEREUM">Ethereum</SelectItem>
                            <SelectItem value="AVALANCHE">Avalanche</SelectItem>
                            <SelectItem value="OPTIMISM">Optimism</SelectItem>
                            <SelectItem value="ARBITRUM">Arbitrum</SelectItem>
                            <SelectItem value="SOLANA">Solana</SelectItem>
                            <SelectItem value="BASE">Base</SelectItem>
                            <SelectItem value="POLYGON">Polygon</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="notes">Notes (Optional)</Label>
                      <Input id="notes" name="notes" placeholder="Monthly payroll, contractor, etc." />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" disabled={checkingCompliance}>
                      {checkingCompliance ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Checking Compliance...
                        </>
                      ) : (
                        'Save Recipient'
                      )}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, wallet, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Recipients List */}
        {recipients.length === 0 ? (
          <Card>
            <CardContent className="pt-12 pb-12 text-center">
              <User className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold mb-2">No Recipients Yet</h3>
              <p className="text-muted-foreground mb-6">
                Add recipients to quickly process payments without re-entering details
              </p>
              <Button onClick={() => setDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Recipient
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Saved Recipients ({filteredRecipients.length})</CardTitle>
              <CardDescription>
                Showing {filteredRecipients.length} of {recipients.length} recipients
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Wallet</TableHead>
                    <TableHead>Compliance</TableHead>
                    <TableHead>Currency</TableHead>
                    <TableHead>Default Amount</TableHead>
                    <TableHead>Chain</TableHead>
                    <TableHead>Added</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecipients.map((recipient) => (
                    <TableRow key={recipient.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{recipient.name}</p>
                          {recipient.email && (
                            <p className="text-xs text-muted-foreground">{recipient.email}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        <div className="flex items-center gap-2">
                          <span>
                            {recipient.wallet.slice(0, 6)}...{recipient.wallet.slice(-4)}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => copyToClipboard(recipient.wallet)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getComplianceIcon(recipient.complianceStatus)}
                          {getComplianceBadge(recipient.complianceStatus)}
                          {recipient.complianceRiskScore !== undefined && (
                            <span className="text-xs text-muted-foreground">
                              ({recipient.complianceRiskScore})
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{recipient.currency}</TableCell>
                      <TableCell>
                        {recipient.defaultAmount
                          ? recipient.defaultAmount.toLocaleString()
                          : '-'}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{recipient.chain}</Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(recipient.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteRecipient(recipient.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* Info Alert */}
        <Alert>
          <CheckCircle2 className="h-4 w-4" />
          <AlertDescription>
            Recipients are saved locally in your browser. Use the export feature to create backups.
            Import CSV files to bulk add recipients.
          </AlertDescription>
        </Alert>
      </div>
    </DashboardLayout>
  )
}

