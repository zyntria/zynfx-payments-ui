# Recipients Management Guide

## ✅ Problem Solved!

**Before:** Recipients were only temporary and disappeared when you left the payments page.

**Now:** Recipients are permanently saved in your browser and can be reused across sessions!

## 🎯 Three Ways to Save Recipients

### 1. **Recipients Page** (Recommended)
**Visit:** `http://localhost:3000/recipients`

- Click "Add Recipient" button
- Fill in details (name, wallet, currency, chain, etc.)
- Optionally set a default payment amount
- Click "Save Recipient"
- ✅ **Permanently saved!**

### 2. **From Payments Page - Manual Tab**
**Visit:** `http://localhost:3000/payments` → "Add Manually" tab

- Fill in recipient details
- ✅ **Check the box:** "Save this recipient for future use"
- Click "Add Recipient"
- Recipient is added to current batch AND saved permanently!

### 3. **Import from CSV**
**Visit:** `http://localhost:3000/recipients`

- Click "Import CSV"
- Select your CSV file
- All recipients are saved permanently!

## 📊 How to Use Saved Recipients

### Method 1: From Payments Page
1. Go to `/payments`
2. Click **"Saved Recipients"** tab (first tab!)
3. Browse your saved recipients
4. Click **"Add to Batch"** on any recipient
5. They're instantly added with their saved details!
6. Process payment as usual

### Method 2: From Recipients Page
1. Go to `/recipients`
2. View all your saved recipients
3. Copy wallet addresses
4. Go to `/payments` and select them

## 🎨 Features

### Recipients Page (`/recipients`)
- ✅ **View all** saved recipients
- ✅ **Search** by name, wallet, or email
- ✅ **Export to CSV** (backup your recipients)
- ✅ **Import from CSV** (bulk add)
- ✅ **Delete** recipients you no longer need
- ✅ **Copy** wallet addresses with one click
- ✅ **See details:** currency, chain, default amount, added date

### Payments Page (`/payments`) - New Tab!
- ✅ **"Saved Recipients" tab** shows all saved recipients
- ✅ **Quick add** to payment batch
- ✅ **Prevents duplicates** (can't add same wallet twice)
- ✅ **Shows status** ("Added" if already in batch)
- ✅ **Save checkbox** when manually adding

## 📝 CSV Format

### Export Format
```csv
Name,Wallet Address,Currency,Amount,Chain,Email,Notes
John Doe,"0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0",USDC,1000,ARC,john@example.com,Monthly payroll
Jane Smith,"G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg",USDC,1500,SOLANA,jane@example.com,Contractor payment
```

### Import CSV
- Use the same format
- Email and Notes are optional
- Amount is optional (default amount)
- Wallet and Currency are required

## 🔄 Workflow Example

### Scenario: Paying jon joe monthly

**First Time:**
1. Go to `/payments` → "Add Manually"
2. Enter jon joe's details:
   - Name: jon joe
   - Wallet: G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg
   - Currency: USDC
   - Amount: 1000
   - Chain: SOLANA
3. ✅ **Check "Save this recipient for future use"**
4. Click "Add Recipient"
5. Process payment

**Next Month:**
1. Go to `/payments` → **"Saved Recipients"** tab
2. Find "jon joe"
3. Click "Add to Batch"
4. Done! His details are pre-filled
5. Process payment

## 💾 Data Storage

### Where are recipients saved?
- **LocalStorage** in your browser
- Survives page refreshes and browser restarts
- Specific to your browser and device

### Backup & Restore
1. **Backup:** Click "Export CSV" on `/recipients`
2. **Restore:** Click "Import CSV" and select your backup file

### Multiple Devices?
- Recipients are per-browser
- Use **Export/Import CSV** to sync between devices

## 🎉 Summary

### Your Recipient (jon joe) Is Now Saved!

1. **Go to Recipients Page:**
   ```
   http://localhost:3000/recipients
   ```
   ✅ You'll see jon joe listed there!

2. **Next Payment:**
   ```
   Go to /payments → "Saved Recipients" tab
   Click "Add to Batch" next to jon joe
   Done in 2 clicks!
   ```

3. **No More Re-typing:**
   - Name: Saved ✓
   - Wallet: Saved ✓
   - Currency: Saved ✓
   - Chain: Saved ✓
   - Amount: Saved ✓ (if you set a default)

---

## 🚀 Quick Start

**Right now, to save jon joe permanently:**

1. Visit: `http://localhost:3000/recipients`
2. Click "Add Recipient"
3. Fill in:
   - Name: jon joe
   - Wallet: G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg
   - Currency: USDC
   - Chain: SOLANA
   - Amount: 1 (optional default)
4. Click "Save Recipient"

**Done!** jon joe is now saved permanently and can be reused for all future payments! 🎉

---

**Pro Tip:** Set a default amount for recipients you pay the same amount regularly (like monthly salaries). Then you only need to click "Add to Batch" - no amount entry needed!

