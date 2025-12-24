# Quick Setup Guide - Sistem Kasir POS

## Langkah 1: Setup Supabase Account

1. Buka [https://supabase.com](https://supabase.com)
2. Sign up atau login
3. Klik "New Project"
4. Isi project details:
   - Name: `pos-system`
   - Database Password: (catat password ini!)
   - Region: pilih region terdekat (Singapore/Indonesia)
5. Tunggu project dibuat (2-3 menit)

## Langkah 2: Dapatkan Credentials

Setelah project ready:

1. Masuk ke project dashboard
2. Buka **Settings** → **API**
3. Catat informasi berikut:
   ```
   Project URL: https://xxxxx.supabase.co
   anon/public key: eyJhbGciOiJIUzI1NiIs...
   service_role key: eyJhbGciOiJIUzI1NiIs...
   ```

## Langkah 3: Configure Environment Variables

Buat file `.env.local` di root project:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIs...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...

# Database Connection
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres

# JWT Secret (generate random string)
JWT_SECRET=some-long-random-string-min-32-chars

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Tips:**
- Copy dari Supabase dashboard Settings → API
- Database URL format: `postgresql://postgres:[password]@db.[project-ref].supabase.co:5432/postgres`
- Password dari langkah 1 saat create project

## Langkah 4: Setup Database

### Option A: Use Drizzle Kit (Recommended)

```bash
# Install drizzle-kit if not already installed
bun add -d drizzle-kit

# Create drizzle.config.ts if not exists
# Already created in your project

# Generate migration
bun run drizzle-kit generate

# Push schema to database
bun run drizzle-kit push
```

### Option B: Run SQL Directly di Supabase

1. Buka Supabase Dashboard
2. Masuk ke **SQL Editor**
3. Copy-paste schema dari `/src/lib/db/schema.ts` (convert to SQL)

Quick SQL commands:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types (contoh)
CREATE TYPE user_role AS ENUM ('admin', 'kasir', 'owner');
CREATE TYPE payment_method AS ENUM ('cash', 'qris', 'transfer', 'card');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'failed', 'refunded');
CREATE TYPE stock_movement_type AS ENUM ('in', 'out', 'adjustment');
CREATE TYPE discount_type AS ENUM ('percentage', 'fixed');
CREATE TYPE transaction_status AS ENUM ('pending', 'completed', 'cancelled', 'refunded');

-- Create tables (lihat schema.ts untuk lengkapnya)
-- ...
```

## Langkah 5: Verify Connection

Test database connection:

```bash
# Add simple test script
cat > test-db.js << 'EOF'
import { db } from './src/lib/db'

async function test() {
  try {
    const result = await db.execute('SELECT NOW()')
    console.log('✅ Database connected:', result)
  } catch (error) {
    console.error('❌ Database connection failed:', error)
  }
}

test()
EOF

bun run test-db.js
```

## Langkah 6: Run Development Server

```bash
# Restart dev server
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Langkah 7: Seed Initial Data (Optional)

Buat API route untuk seed data:

```bash
mkdir -p src/app/api/seed
```

Buat `src/app/api/seed/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { users, products, categories, branches } from '@/lib/db/schema';

export async function POST() {
  try {
    // Insert default branch
    await db.insert(branches).values({
      name: 'Cabang Utama',
      address: 'Jl. Contoh No. 123',
      phone: '021-12345678',
    });

    // Insert admin user
    await db.insert(users).values({
      username: 'admin',
      password: 'hashed_password_here', // Use bcrypt!
      name: 'Admin',
      email: 'admin@pos.com',
      role: 'admin',
    });

    // Insert categories
    await db.insert(categories).values([
      { name: 'Minuman' },
      { name: 'Makanan' },
      { name: 'Snack' },
    ]);

    // Insert products
    await db.insert(products).values([
      {
        name: 'Kopi Susu',
        barcode: '123456789',
        sku: 'KOP-001',
        categoryId: 1,
        basePrice: 10000,
        sellingPrice: 15000,
        cost: 8000,
        minStock: 10,
      },
      // ... more products
    ]);

    return NextResponse.json({ success: true, message: 'Data seeded successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
```

Run seed:

```bash
curl -X POST http://localhost:3000/api/seed
```

## Troubleshooting

### Error: "Module not found"
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules bun.lockb
bun install

# Restart dev server
bun run dev
```

### Error: "Database connection failed"
- Check DATABASE_URL in .env.local
- Verify password di Supabase
- Check network/firewall settings

### Error: "Supabase not configured"
- Verify NEXT_PUBLIC_SUPABASE_URL
- Verify NEXT_PUBLIC_SUPABASE_ANON_KEY
- Check that project is active di Supabase dashboard

## Next Steps

1. ✅ Setup Supabase complete
2. ✅ Database schema deployed
3. ✅ Development server running
4. ⏳ Create API routes
5. ⏳ Implement authentication
6. ⏳ Connect UI to real data

## Useful Commands

```bash
# Drizzle commands
bun run drizzle-kit generate    # Generate migration
bun run drizzle-kit push        # Push schema to DB
bun run drizzle-kit studio      # Open Drizzle Studio

# Development
bun run dev                     # Start dev server
bun run lint                    # Check code quality

# Database
bun run db:push                 # Push schema (Prisma)
bun run db:generate             # Generate client
```

## Need Help?

- Drizzle Docs: https://orm.drizzle.team/docs/overview
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs

Good luck! 🚀
