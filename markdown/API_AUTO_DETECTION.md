# API Auto-Detection Update

## Summary

Updated the ARC-FX Payments UI to automatically detect and use the correct API URL based on the environment:

- **Local Development**: Automatically uses `http://localhost:4000` when running on localhost
- **Production**: Automatically uses `https://arc-fx-infrastructure-api-production-31b7.up.railway.app`
- **Manual Override**: Can be overridden with `NEXT_PUBLIC_API_URL` environment variable

## Changes Made

### 1. Updated API Client (`lib/api-client.ts`)

Added intelligent URL detection:
```typescript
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
```

Exported `API_BASE_URL` for direct fetch calls:
```typescript
export const API_BASE_URL = API_URL
```

### 2. Updated All Pages to Use Dynamic API URL

Replaced all hardcoded `http://localhost:4000` references with `API_BASE_URL`:

- ✅ `app/dashboard/page.tsx`
- ✅ `app/audit/page.tsx`
- ✅ `app/compliance/page.tsx`
- ✅ `app/recipients/page.tsx`
- ✅ `app/financials/page.tsx`
- ✅ `app/payslips/page.tsx`

### 3. Updated Documentation (`README.md`)

- Updated prerequisites to make local API optional
- Added auto-detection explanation
- Updated environment variables table
- Added production API links
- Updated troubleshooting section

## Usage

### Local Development

```bash
# No configuration needed!
npm run dev
```

The app will automatically detect localhost and use `http://localhost:4000`.

### Production Deployment

```bash
# No configuration needed!
npm run build
npm start
```

The app will automatically use the production API when not on localhost.

### Manual Override

If you need to override the API URL:

```bash
# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:4000" > .env.local

# Or for production
echo "NEXT_PUBLIC_API_URL=https://arc-fx-infrastructure-api-production-31b7.up.railway.app" > .env.local
```

## Testing

### Local Mode
1. Run frontend: `npm run dev`
2. Visit: http://localhost:3000
3. Check console - should connect to `http://localhost:4000`

### Production Mode
1. Deploy to hosting (Vercel, Netlify, etc.)
2. Visit production URL
3. Check console - should connect to Railway production API

### Manual Override
1. Create `.env.local` with custom URL
2. Restart dev server
3. Verify it uses custom URL

## Benefits

1. **Zero Configuration**: Works out of the box in both local and production
2. **Developer Friendly**: Auto-detects local backend for development
3. **Production Ready**: Automatically switches to production API when deployed
4. **Flexible**: Can still override with environment variables if needed
5. **No Hardcoded URLs**: All API calls use dynamic configuration

## API Endpoints

- **Production API**: https://arc-fx-infrastructure-api-production-31b7.up.railway.app
- **Production Docs**: https://arc-fx-infrastructure-api-production-31b7.up.railway.app/docs
- **Local API**: http://localhost:4000
- **Local Docs**: http://localhost:4000/docs

## Next Steps

1. Deploy the frontend to your hosting platform (Vercel, Netlify, etc.)
2. The API will automatically connect to production
3. No additional configuration needed!

## Troubleshooting

### Issue: Frontend still trying to connect to localhost in production

**Solution**: Clear Next.js cache and rebuild
```bash
rm -rf .next
npm run build
```

### Issue: Want to test production API locally

**Solution**: Set environment variable
```bash
NEXT_PUBLIC_API_URL=https://arc-fx-infrastructure-api-production-31b7.up.railway.app npm run dev
```

### Issue: CORS errors in production

**Solution**: Ensure the production API has CORS configured to allow your frontend domain. The API at Railway should already have CORS enabled.

---

**Status**: ✅ Complete and ready to deploy!

