# Quick Reference - Sistem Kasir POS

## 🚀 Quick Start Commands

```bash
# Start development server
bun run dev

# Run linter
bun run lint

# Database commands (Drizzle)
bun run drizzle:generate    # Generate migration
bun run drizzle:push        # Push schema to DB
bun run drizzle:studio      # Open Drizzle Studio

# Seed initial data
curl -X POST http://localhost:3000/api/seed
```

## 📦 Available API Routes (Created & Example)

### Products API
```bash
GET    /api/products              # List all products (with optional ?search=term&categoryId=id)
POST   /api/products              # Create new product
GET    /api/products/[id]         # Get single product
PUT    /api/products/[id]         # Update product
DELETE /api/products/[id]         # Delete product
```

### Seed Data API
```bash
GET    /api/seed                  # Check if database is seeded
POST   /api/seed                  # Seed initial data
```

### API Routes Still Needed (To Create)

#### Authentication
```typescript
// src/app/api/auth/login/route.ts
POST /api/auth/login             # User login
POST /api/auth/logout            # User logout
GET  /api/auth/me                # Get current user
```

#### Customers
```typescript
// src/app/api/customers/route.ts
GET    /api/customers            # List customers
POST   /api/customers            # Create customer
GET    /api/customers/[id]       # Get customer
PUT    /api/customers/[id]       # Update customer
DELETE /api/customers/[id]       # Delete customer
```

#### Transactions
```typescript
// src/app/api/transactions/route.ts
GET    /api/transactions         # List transactions
POST   /api/transactions         # Create transaction
GET    /api/transactions/[id]    # Get transaction details
```

#### Stock
```typescript
// src/app/api/stock/route.ts
GET    /api/stock                # Get stock levels
POST   /api/stock                # Stock adjustment
GET    /api/stock/movements      # Stock movement history
```

#### Users
```typescript
// src/app/api/users/route.ts
GET    /api/users                # List users
POST   /api/users                # Create user
GET    /api/users/[id]           # Get user
PUT    /api/users/[id]           # Update user
DELETE /api/users/[id]           # Delete user
```

#### Discounts & Vouchers
```typescript
// src/app/api/discounts/route.ts
GET    /api/discounts            # List discounts
POST   /api/discounts            # Create discount
PUT    /api/discounts/[id]       # Update discount
DELETE /api/discounts/[id]       # Delete discount

// src/app/api/vouchers/route.ts
GET    /api/vouchers             # List vouchers
POST   /api/vouchers             # Create voucher
POST   /api/vouchers/validate    # Validate voucher code
PUT    /api/vouchers/[id]        # Update voucher
DELETE /api/vouchers/[id]        # Delete voucher
```

#### Reports
```typescript
// src/app/api/reports/route.ts
GET /api/reports/daily          # Daily sales report
GET /api/reports/weekly         # Weekly sales report
GET /api/reports/monthly        # Monthly sales report
GET /api/reports/export?format=excel&period=daily  # Export report
```

## 🗃️ Database Schema Quick Reference

### Main Tables

```typescript
branches          // Multi cabang
├── id
├── name
├── address
├── phone
└── isActive

users             // User management
├── id
├── username
├── password (hashed)
├── name
├── email
├── role (admin/kasir/owner)
├── branchId
└── isActive

products          // Produk
├── id
├── name
├── barcode
├── sku
├── categoryId
├── basePrice
├── sellingPrice
├── cost
└── minStock

transactions      // Transaksi
├── id
├── transactionNumber
├── customerId
├── branchId
├── userId (kasir)
├── subtotal
├── tax
├── discount
├── total
└── status

stock             // Stok per cabang
├── id
├── productId
├── branchId
├── quantity
└── lastRestocked

stockMovements    // History stok
├── id
├── productId
├── branchId
├── type (in/out/adjustment)
├── quantity
└── referenceId
```

## 🎨 Component Structure

```typescript
// POS Module
PointOfSale           // Main cashier interface
├── ProductSearch      // Search by name/barcode
├── ProductGrid        // Product cards
├── Cart              // Shopping cart
├── PaymentDialog     // Payment method selection
└── ReceiptDialog     // Receipt preview & print

// Products Module
Products              // Product management
├── ProductTable      // Product list
├── ProductDialog     // Add/Edit form
└── Filters           // Search & category filter

// Reports Module
Reports               // Sales reports
├── StatsCards        // Revenue metrics
├── TransactionTable  // Transaction history
└── ExportButtons     // Excel/PDF export
```

## 🔐 Default Credentials (After Seed)

```json
{
  "admin": {
    "username": "admin",
    "password": "password123",
    "role": "admin",
    "access": "all branches"
  },
  "kasir": {
    "username": "kasir1",
    "password": "password123",
    "role": "kasir",
    "access": "Cabang Utama"
  },
  "owner": {
    "username": "owner",
    "password": "password123",
    "role": "owner",
    "access": "all branches (read-only)"
  }
}
```

## 📝 Example API Requests

### Create Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Es Kopi Susu",
    "barcode": "999888777",
    "sku": "KOP-002",
    "categoryId": 1,
    "sellingPrice": 18000,
    "cost": 12000,
    "minStock": 15
  }'
```

### Get Products with Search
```bash
curl http://localhost:3000/api/products?search=kopi
```

### Update Product
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "sellingPrice": 20000,
    "minStock": 20
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## 🛠️ Troubleshooting

### "Module not found" error
```bash
rm -rf .next
bun run dev
```

### Database connection error
```bash
# Check .env.local
cat .env.local

# Verify DATABASE_URL format
# postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres
```

### Drizzle push error
```bash
# Check drizzle config
cat drizzle.config.ts

# Regenerate migration
bun run drizzle:generate
bun run drizzle:push
```

## 📚 Documentation Files

- **README_POS.md** - Complete system documentation
- **SETUP_GUIDE.md** - Step-by-step setup instructions
- **IMPLEMENTATION_SUMMARY.md** - What's done & what's next
- **this file** - Quick reference guide

## 🎯 Development Checklist

### Phase 1: Setup (Current)
- [x] Install dependencies
- [x] Create UI components
- [x] Define database schema
- [x] Create example API routes
- [ ] Setup Supabase project
- [ ] Configure environment variables
- [ ] Run database migrations
- [ ] Seed initial data

### Phase 2: Backend Development
- [ ] Authentication system
- [ ] Product API (example done)
- [ ] Customer API
- [ ] Transaction API
- [ ] Stock API
- [ ] User API
- [ ] Discount & Voucher API
- [ ] Report API

### Phase 3: Integration
- [ ] Connect UI to APIs
- [ ] Implement loading states
- [ ] Add error handling
- [ ] Add form validation
- [ ] Add optimistic updates

### Phase 4: Advanced Features
- [ ] QRIS integration
- [ ] Email notifications
- [ ] WhatsApp integration
- [ ] Offline sync worker
- [ ] Export functionality
- [ ] Analytics dashboard

## 📞 Helpful Links

- **Next.js Docs**: https://nextjs.org/docs
- **Drizzle Docs**: https://orm.drizzle.team
- **Supabase Docs**: https://supabase.com/docs
- **shadcn/ui**: https://ui.shadcn.com
- **Tailwind CSS**: https://tailwindcss.com/docs

## 🎨 Color Scheme (Tailwind)

```css
/* Primary Colors */
emerald-600  → Primary actions (buttons, highlights)
emerald-50   → Light backgrounds
emerald-900  → Dark mode accents

/* Status Colors */
red-600      → Destructive actions, errors
orange-600   → Warnings, low stock
amber-500    → Alerts
blue-600     → Information
purple-600   → Owner role

/* Role Colors */
red-600      → Admin
blue-600     → Kasir
purple-600   → Owner
```

---

**Happy Coding! 🚀**
