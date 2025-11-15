# ARC-FX Payments UI

Modern Next.js dashboard for cross-chain USDC payments powered by Circle CCTP and ARC Network.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- **Optional**: ARC-FX API running locally on `http://localhost:4000` (or uses production API)

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Configure Environment (Optional)

The app automatically detects the API URL:
- **Local development**: Uses `http://localhost:4000` when running on localhost
- **Production**: Uses `https://arc-fx-infrastructure-api-production-31b7.up.railway.app`

To override, create `.env.local`:

```env
# Optional: Override API URL
NEXT_PUBLIC_API_URL=http://localhost:4000

# Optional: API version (defaults to v1)
NEXT_PUBLIC_API_VERSION=v1

# Optional: Environment identifier
NEXT_PUBLIC_ENVIRONMENT=development
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
arcfx-payments-ui/
├── app/
│   ├── page.tsx              # Landing page
│   ├── dashboard/            # Dashboard with API integration
│   │   └── page.tsx
│   └── layout.tsx            # Root layout
├── components/
│   ├── ui/                   # shadcn/ui components
│   └── *.tsx                 # Page-specific components
├── lib/
│   └── api-client.ts         # Type-safe API client
└── public/                   # Static assets
```

---

## 🎯 Features

### Current
- ✅ Real-time API health monitoring
- ✅ Live exchange rates display
- ✅ Audit statistics dashboard
- ✅ Smart contract status tracking
- ✅ Type-safe API client

### Coming Soon
- 🚧 Send payments UI
- 🚧 Cross-chain transfer interface
- 🚧 Transaction history
- 🚧 Webhook management
- 🚧 Wallet connection (Web3)

---

## 🔧 API Client Usage

The API client is fully typed and ready to use:

```typescript
import { apiClient } from '@/lib/api-client'

// Get API health
const health = await apiClient.getHealth()

// Get exchange rates
const rates = await apiClient.getRates('USDC')

// Create a payout
const result = await apiClient.createPayout({
  funding_currency: 'USDC',
  funding_wallet: '0xYourWallet',
  payouts: [{
    to_wallet: '0xRecipient',
    currency: 'USDC',
    amount: 100,
    destination_chain: 'SOLANA',
  }],
  require_compliance: true,
})
```

---

## 🌐 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with product info |
| `/dashboard` | Live dashboard with API stats |
| `/payments` | (Coming soon) Send payments UI |
| `/audit` | (Coming soon) View transaction history |

---

## 🎨 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Fonts**: Space Grotesk, Inter

---

## 🔗 Connected API Endpoints

The frontend connects to these API endpoints:

### Core
- `GET /v1/health` - API & blockchain status
- `GET /v1/ping` - Quick health check
- `GET /v1/rates` - Real-time FX rates
- `GET /v1/currencies` - Supported currencies

### Payments
- `POST /v1/swap/quote` - Get FX quote
- `POST /v1/swap/execute` - Execute swap
- `POST /v1/payouts` - Batch payouts

### CCTP
- `POST /v1/cctp/transfer` - Cross-chain transfer
- `GET /v1/cctp/status/:hash` - Transfer status
- `GET /v1/cctp/supported-chains` - Chain list

### Audit
- `GET /v1/audit/logs` - Transaction logs
- `GET /v1/audit/stats` - Statistics
- `GET /v1/audit/export` - Export data

### Webhooks
- `POST /v1/webhooks` - Register webhook
- `GET /v1/webhooks` - List webhooks
- `DELETE /v1/webhooks/:id` - Remove webhook

---

## 🧪 Testing

### Test Dashboard Connection

1. Start the API:
```bash
cd ../ARC-FX-Infrastructure-API
npm run dev
```

2. Start the frontend:
```bash
npm run dev
```

3. Visit: http://localhost:3000/dashboard

You should see:
- ✅ Green "Healthy" status
- ✅ Live exchange rates
- ✅ Contract addresses
- ✅ Activity stats

### Test API Calls in Browser Console

```javascript
// Open browser console on dashboard page
const health = await fetch('http://localhost:4000/v1/health').then(r => r.json())
console.log(health)
```

---

## 🛠️ Development

### Add New Page

```bash
# Create new route
mkdir -p app/payments
touch app/payments/page.tsx
```

### Use API Client

```typescript
'use client'

import { useState, useEffect } from 'react'
import { apiClient } from '@/lib/api-client'

export default function PaymentsPage() {
  const [data, setData] = useState(null)

  useEffect(() => {
    apiClient.getRates('USDC')
      .then(setData)
      .catch(console.error)
  }, [])

  return <div>{/* Your UI */}</div>
}
```

### Add shadcn/ui Component

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

---

## 📦 Build for Production

```bash
# Build
npm run build

# Start production server
npm start
```

---

## 🔒 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | API base URL | No (auto-detected) | localhost: `http://localhost:4000`<br/>production: `https://arc-fx-infrastructure-api-production-31b7.up.railway.app` |
| `NEXT_PUBLIC_API_VERSION` | API version | No | `v1` |
| `NEXT_PUBLIC_ENVIRONMENT` | Environment identifier | No | `development` |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | WalletConnect ID (future) | No | - |

---

## 🐛 Troubleshooting

### API Connection Failed

```
Error: Failed to connect to API
```

**Solutions:**
1. **Local development**: Check API is running: `curl http://localhost:4000/v1/health`
2. **Production**: Check production API: `curl https://arc-fx-infrastructure-api-production-31b7.up.railway.app/v1/health`
3. Override with `.env.local` if needed: `NEXT_PUBLIC_API_URL=http://localhost:4000`
4. Check CORS settings in API

### CORS Issues

If you see CORS errors, the API already has CORS enabled. Make sure:
- API is running on port 4000
- Frontend is running on port 3000
- Both are on `localhost`

### Build Errors

```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

---

## 📚 Resources

- **API Documentation (local)**: http://localhost:4000/docs
- **API Documentation (production)**: https://arc-fx-infrastructure-api-production-31b7.up.railway.app/docs
- **Next.js Docs**: https://nextjs.org/docs
- **shadcn/ui Docs**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com/docs
- **ARC Network**: https://docs.arc.network
- **Circle CCTP**: https://developers.circle.com/cctp

---

## 🤝 Contributing

1. Create a new branch
2. Make your changes
3. Test with the API
4. Submit a pull request

---

## 📄 License

Private project - All rights reserved

---

**Built with ❤️ on ARC Network**

For questions or support, check the [API documentation](http://localhost:4000/docs).

