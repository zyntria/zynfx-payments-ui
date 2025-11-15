/**
 * ARC-FX API Client
 * Type-safe API client for the ARC-FX Infrastructure API
 */

// Auto-detect API URL: use localhost if on localhost, otherwise use production
const getAPIUrl = () => {
  // If explicitly set via environment variable, use that
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL
  }
  
  // Check if we're running on localhost (client-side only)
  if (typeof window !== 'undefined') {
    const isLocalhost = window.location.hostname === 'localhost' || 
                       window.location.hostname === '127.0.0.1' ||
                       window.location.hostname === '0.0.0.0'
    
    if (isLocalhost) {
      return 'http://localhost:4000'
    }
  }
  
  // Default to production API
  return 'https://arc-fx-infrastructure-api-production-31b7.up.railway.app'
}

const API_URL = getAPIUrl()
const API_VERSION = process.env.NEXT_PUBLIC_API_VERSION || 'v1'
const BASE_URL = `${API_URL}/${API_VERSION}`

// Export for use in components that need direct fetch calls
export const API_BASE_URL = API_URL

export interface APIResponse<T> {
  data?: T
  error?: string
  details?: string
}

export interface HealthStatus {
  status: string
  timestamp: string
  network: {
    name: string
    chainId: number
    blockNumber: number
    rpcUrl: string
    connected: boolean
  }
  contracts: {
    settlement?: {
      address: string
      totalSettlements: number
    }
    payouts?: {
      address: string
      totalBatches: number
    }
  }
}

export interface Currency {
  symbol: string
  name: string
  decimals: number
  is_stable: boolean
}

export interface ExchangeRates {
  base: string
  rates: Record<string, number>
  source: string
  timestamp: string
  note?: string
}

export interface SwapQuote {
  from_currency: string
  to_currency: string
  amount: number
  estimated_output: number
  exchange_rate: number
  fee: number
  fee_percentage: number
  estimated_gas: string
  estimated_time_ms: number
  quote_id: string
  valid_until: string
}

export interface PayoutRequest {
  funding_currency: string
  funding_wallet: string
  payouts: Array<{
    to_wallet: string
    currency: string
    amount: number
    destination_chain?: 'ARC' | 'ETHEREUM' | 'AVALANCHE' | 'OPTIMISM' | 'ARBITRUM' | 'SOLANA' | 'BASE' | 'POLYGON'
    metadata?: string
  }>
  require_compliance: boolean
}

export interface PayoutResponse {
  job_id: string
  status: 'completed' | 'partial' | 'failed'
  funding_currency: string
  total_funding_used: string
  total_fee: string
  total_gas_cost: string
  payouts_count: number
  same_chain_count: number
  cross_chain_count: number
  successful_count: number
  failed_count: number
  results: Array<{
    to_wallet: string
    currency: string
    amount: number
    destination_chain?: string
    status: string
    tx_hash?: string
    explorer_url?: string
    message_hash?: string
    error?: string
    finality_time_ms?: number
  }>
  network: string
  timestamp: string
  note?: string
}

export interface CCTPTransferRequest {
  amount: number
  from_wallet: string
  to_address: string
  destination_chain: 'ETHEREUM' | 'AVALANCHE' | 'OPTIMISM' | 'ARBITRUM' | 'SOLANA' | 'BASE' | 'POLYGON'
  token?: string
}

export interface CCTPTransferResponse {
  success: boolean
  burnTxHash: string
  messageHash: string
  nonce: string
  destinationChain: string
  estimatedTime: string
  status: string
  instructions: string
}

export interface AuditLog {
  id: string
  timestamp: string
  type: 'swap' | 'payout' | 'compliance' | 'cctp' | 'system'
  action: string
  user_id?: string
  wallet_address?: string
  amount?: number
  currency?: string
  tx_hash?: string
  status: 'success' | 'failed' | 'pending'
  metadata?: Record<string, any>
}

export interface AuditStats {
  total: number
  by_type: Record<string, number>
  by_status: Record<string, number>
  last_24h: number
  timestamp: string
}

class APIClient {
  private baseURL: string

  constructor() {
    this.baseURL = BASE_URL
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`
    
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          error: 'Request failed',
          details: response.statusText,
        }))
        throw new Error(error.error || error.details || 'Request failed')
      }

      return await response.json()
    } catch (error: any) {
      console.error(`API Error [${endpoint}]:`, error)
      throw error
    }
  }

  // Health & Status
  async getHealth(): Promise<HealthStatus> {
    return this.request<HealthStatus>('/health')
  }

  async ping(): Promise<{ status: string; timestamp: string; uptime: number }> {
    return this.request('/ping')
  }

  // Currencies & Rates
  async getCurrencies(): Promise<{ currencies: Currency[] }> {
    return this.request('/currencies')
  }

  async getRates(base: string = 'USDC'): Promise<ExchangeRates> {
    return this.request(`/rates?base=${base}`)
  }

  // Swaps
  async getSwapQuote(
    from_currency: string,
    to_currency: string,
    amount: number
  ): Promise<SwapQuote> {
    return this.request('/swap/quote', {
      method: 'POST',
      body: JSON.stringify({ from_currency, to_currency, amount }),
    })
  }

  async executeSwap(params: {
    from_currency: string
    to_currency: string
    amount: number
    from_wallet: string
    to_wallet: string
    quote_id?: string
  }): Promise<any> {
    return this.request('/swap/execute', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  }

  // Payouts
  async createPayout(request: PayoutRequest): Promise<PayoutResponse> {
    return this.request('/payouts', {
      method: 'POST',
      body: JSON.stringify(request),
    })
  }

  // CCTP Cross-Chain Transfers
  async initiateCCTPTransfer(
    request: CCTPTransferRequest
  ): Promise<CCTPTransferResponse> {
    return this.request('/cctp/transfer', {
      method: 'POST',
      body: JSON.stringify(request),
    })
  }

  async getCCTPStatus(messageHash: string): Promise<any> {
    return this.request(`/cctp/status/${messageHash}`)
  }

  async getSupportedCCTPChains(): Promise<{ chains: any[] }> {
    return this.request('/cctp/supported-chains')
  }

  // Audit & Compliance
  async getAuditLogs(params?: {
    limit?: number
    offset?: number
    type?: string
    from_date?: string
    to_date?: string
  }): Promise<{ logs: AuditLog[]; total: number }> {
    const query = new URLSearchParams(params as any).toString()
    return this.request(`/audit/logs${query ? `?${query}` : ''}`)
  }

  async getAuditStats(): Promise<AuditStats> {
    return this.request('/audit/stats')
  }

  async exportAuditLogs(format: 'json' | 'csv' = 'json'): Promise<string> {
    return this.request(`/audit/export?format=${format}`)
  }

  // Webhooks
  async registerWebhook(params: {
    url: string
    events: string[]
    secret?: string
  }): Promise<any> {
    return this.request('/webhooks', {
      method: 'POST',
      body: JSON.stringify(params),
    })
  }

  async listWebhooks(): Promise<{ webhooks: any[]; total: number }> {
    return this.request('/webhooks')
  }

  async deleteWebhook(webhookId: string): Promise<any> {
    return this.request(`/webhooks/${webhookId}`, {
      method: 'DELETE',
    })
  }

  async testWebhook(webhookId: string): Promise<any> {
    return this.request(`/webhooks/${webhookId}/test`, {
      method: 'POST',
    })
  }
}

// Export singleton instance
export const apiClient = new APIClient()

// Export useful types
export type {
  HealthStatus,
  Currency,
  ExchangeRates,
  SwapQuote,
  PayoutRequest,
  PayoutResponse,
  CCTPTransferRequest,
  CCTPTransferResponse,
  AuditLog,
  AuditStats,
}

