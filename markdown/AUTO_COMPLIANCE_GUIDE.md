# Automatic Compliance Checking

## ✅ Feature Overview

Every recipient is automatically checked for compliance when added. No manual compliance checks needed!

## 🔒 How It Works

### When a Recipient is Added:

1. **You enter recipient details** (name, wallet, etc.)
2. **Click "Save Recipient"**
3. **Automatic compliance check runs** (2-3 seconds)
   - Checks against sanctions lists
   - Assesses risk score (0-100)
   - Flags suspicious wallets
4. **Recipient saved with compliance status**
5. **Status displayed in table**

## 🎯 Compliance Statuses

### ✅ Approved (Green)
- ✅ **Safe to use** for payments
- Risk score: 0-30
- No sanctions or fraud flags
- Can be added to payment batches

### ⚠️ Flagged (Yellow)
- ⚠️ **Use with caution**
- Risk score: 31-70
- May require manual review
- Can be added to payment batches with warning

### ❌ Rejected (Red)
- ❌ **Cannot be used** for payments
- Risk score: 71-100
- Sanctions list hit or high-risk wallet
- **Blocked from payment batches**

### 🔍 Unchecked (Gray)
- Recipients added before this feature
- Need to be re-checked manually

## 📊 Visual Indicators

### Recipients Page

```
Name         Wallet          Compliance           Currency
───────────────────────────────────────────────────────
John Doe     G4J0XY...FKNg   ✓ Approved (15)     USDC
Jane Smith   0x742d...bEb0   ⚠ Flagged (45)      USDC  
Bob Wilson   0x9317...2941   ✗ Rejected (85)     USDC
```

### Payments Page (Saved Recipients)

```
✓ John Doe - Can add to batch
⚠ Jane Smith - Warning: Flagged
✗ Bob Wilson - Button disabled: "Rejected"
```

## 🚀 User Experience

### Adding a Recipient

1. Go to `/recipients`
2. Click "Add Recipient"
3. Fill in details:
   ```
   Name: John Doe
   Wallet: G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg
   Currency: USDC
   Chain: SOLANA
   ```
4. Click "Save Recipient"
5. See button change: **"Checking Compliance..."** ⏳
6. After 2-3 seconds: ✅ **Recipient saved with compliance status!**

### Using Recipients for Payments

1. Go to `/payments` → "Saved Recipients" tab
2. See compliance badges next to names:
   - ✅ **Green badge:** Approved - safe to use
   - ⚠️ **Yellow badge:** Flagged - review recommended
   - ❌ **Red badge:** Rejected - cannot add
3. Click "Add to Batch" (if approved/flagged)
4. Rejected recipients show "Rejected" button (disabled)

## 📋 Recipients Table Columns

| Column | Shows |
|--------|-------|
| Name | Recipient name |
| Wallet | Abbreviated wallet address |
| **Compliance** | ✅/⚠️/❌ + Badge + Risk Score |
| Currency | USDC, EURC, USYC |
| Default Amount | Pre-set payment amount |
| Chain | Destination blockchain |
| Added | Date recipient was saved |
| Actions | Delete button |

## 🔄 What Happens During Check

### API Call
```
POST /v1/compliance/check
{
  "wallet_address": "G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg"
}
```

### Response
```json
{
  "wallet": "G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg",
  "status": "approved",
  "risk_score": 15,
  "checks": {
    "sanctions": true,
    "high_risk": false,
    "fraud": false
  },
  "message": "Wallet passed all compliance checks"
}
```

### Saved Data
```json
{
  "id": "1731259200000",
  "name": "John Doe",
  "wallet": "G4JQXYJX2SPokkZMXiCXy5ZMxUxbyByTebmm5K3FFKNg",
  "currency": "USDC",
  "chain": "SOLANA",
  "complianceStatus": "approved",
  "complianceRiskScore": 15,
  "complianceCheckedAt": "2025-11-10T12:00:00.000Z",
  "createdAt": "2025-11-10T12:00:00.000Z"
}
```

## 🛡️ Security Benefits

### 1. **Proactive Prevention**
- Blocks risky wallets before payments are made
- Prevents compliance violations
- Protects your organization

### 2. **Audit Trail**
- Every recipient has compliance record
- Risk scores stored permanently
- Check timestamps recorded

### 3. **Payment Protection**
- Rejected recipients cannot receive payments
- Flagged recipients show warnings
- Reduces fraud and compliance risk

### 4. **Automatic Updates**
- No manual compliance checks needed
- Real-time risk assessment
- Always up-to-date

## 📝 Best Practices

### ✅ Do This:
- Review flagged (⚠️) recipients before sending large amounts
- Re-check old recipients marked as "Unchecked"
- Export recipient lists regularly for backup
- Keep compliance notes in the "Notes" field

### ❌ Don't Do This:
- Don't try to add rejected recipients to payments (system prevents it)
- Don't ignore flagged recipients' warnings
- Don't skip compliance review for high-value payments

## 🔍 Example Scenarios

### Scenario 1: New Contractor
```
1. Add recipient: "Alice Chen"
2. Automatic check runs
3. Result: ✅ Approved (Risk: 12)
4. Safe to add to payroll batch
```

### Scenario 2: Suspicious Wallet
```
1. Add recipient: "Bob Unknown"
2. Automatic check runs
3. Result: ⚠️ Flagged (Risk: 55)
4. Review recommended before payment
5. Check notes, verify identity
6. Proceed with caution or reject
```

### Scenario 3: Blocked Address
```
1. Add recipient: "Scammer"
2. Automatic check runs
3. Result: ❌ Rejected (Risk: 95)
4. Cannot add to payment batch
5. System protects you automatically
```

## 💼 Enterprise Benefits

- ✅ **Regulatory Compliance:** Meet AML/CFT requirements
- ✅ **Risk Management:** Automatic screening
- ✅ **Audit Ready:** Complete compliance records
- ✅ **User Friendly:** No extra steps needed
- ✅ **Real-time:** Instant feedback
- ✅ **Preventive:** Stops bad payments before they happen

## 🎉 Summary

### Before
- ❌ Manual compliance checks required
- ❌ Easy to forget to check
- ❌ Risky wallets could slip through
- ❌ No compliance history

### After
- ✅ Automatic checks on every recipient
- ✅ Impossible to forget
- ✅ Risky wallets blocked immediately
- ✅ Complete compliance audit trail
- ✅ Visual status indicators
- ✅ Payment batch protection

---

**Result:** Enterprise-grade compliance automation built into your workflow! 🛡️

