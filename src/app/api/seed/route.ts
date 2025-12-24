import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import {
  branches,
  users,
  customers,
  categories,
  products,
  discounts,
  vouchers,
} from '@/lib/db/schema';
import { hash } from 'bcryptjs';

// POST /api/seed - Seed initial data
export async function POST() {
  try {
    console.log('🌱 Starting database seed...');

    // 1. Create branches
    console.log('Creating branches...');
    const [mainBranch] = await db
      .insert(branches)
      .values([
        {
          name: 'Cabang Utama',
          address: 'Jl. Contoh No. 123, Jakarta',
          phone: '021-12345678',
          email: 'main@pos.com',
          isActive: true,
        },
        {
          name: 'Cabang 2',
          address: 'Jl. Contoh No. 456, Bandung',
          phone: '022-12345678',
          email: 'branch2@pos.com',
          isActive: true,
        },
      ])
      .returning();

    // 2. Create users (password is 'password123')
    console.log('Creating users...');
    const hashedPassword = await hash('password123', 10);

    const [adminUser] = await db
      .insert(users)
      .values([
        {
          username: 'admin',
          password: hashedPassword,
          name: 'Super Admin',
          email: 'admin@pos.com',
          phone: '081234567890',
          role: 'admin',
          branchId: null, // Access to all branches
          isActive: true,
        },
        {
          username: 'kasir1',
          password: hashedPassword,
          name: 'Budi Santoso',
          email: 'budi@pos.com',
          phone: '081234567891',
          role: 'kasir',
          branchId: mainBranch.id,
          isActive: true,
        },
        {
          username: 'owner',
          password: hashedPassword,
          name: 'Pemilik Toko',
          email: 'owner@pos.com',
          phone: '081234567892',
          role: 'owner',
          branchId: null,
          isActive: true,
        },
      ])
      .returning();

    // 3. Create categories
    console.log('Creating categories...');
    const [minumanCat, makananCat, snackCat] = await db
      .insert(categories)
      .values([
        {
          name: 'Minuman',
          description: 'Berbagai macam minuman segar',
        },
        {
          name: 'Makanan',
          description: 'Makanan lezat dan bergizi',
        },
        {
          name: 'Snack',
          description: 'Camilan dan kudapan',
        },
      ])
      .returning();

    // 4. Create products
    console.log('Creating products...');
    await db.insert(products).values([
      {
        name: 'Kopi Susu',
        barcode: '123456789',
        sku: 'KOP-001',
        categoryId: minumanCat.id,
        description: 'Kopi susu creamy yang nikmat',
        basePrice: 10000,
        sellingPrice: 15000,
        cost: 8000,
        minStock: 10,
        isActive: true,
      },
      {
        name: 'Es Teh Manis',
        barcode: '123456790',
        sku: 'TEH-001',
        categoryId: minumanCat.id,
        description: 'Es teh manis segar',
        basePrice: 5000,
        sellingPrice: 8000,
        cost: 4000,
        minStock: 20,
        isActive: true,
      },
      {
        name: 'Nasi Goreng',
        barcode: '123456791',
        sku: 'NAS-001',
        categoryId: makananCat.id,
        description: 'Nasi goreng spesial',
        basePrice: 18000,
        sellingPrice: 25000,
        cost: 18000,
        minStock: 10,
        isActive: true,
      },
      {
        name: 'Mie Goreng',
        barcode: '123456792',
        sku: 'MIE-001',
        categoryId: makananCat.id,
        description: 'Mie goreng lezat',
        basePrice: 15000,
        sellingPrice: 20000,
        cost: 15000,
        minStock: 10,
        isActive: true,
      },
      {
        name: 'Ayam Bakar',
        barcode: '123456793',
        sku: 'AYM-001',
        categoryId: makananCat.id,
        description: 'Ayam bakar bumbu rempah',
        basePrice: 22000,
        sellingPrice: 30000,
        cost: 22000,
        minStock: 10,
        isActive: true,
      },
      {
        name: 'Jus Jeruk',
        barcode: '123456794',
        sku: 'JUS-001',
        categoryId: minumanCat.id,
        description: 'Jus jeruk segar',
        basePrice: 8000,
        sellingPrice: 12000,
        cost: 7000,
        minStock: 15,
        isActive: true,
      },
      {
        name: 'Kentang Goreng',
        barcode: '123456795',
        sku: 'KEN-001',
        categoryId: snackCat.id,
        description: 'Kentang goreng renyah',
        basePrice: 10000,
        sellingPrice: 15000,
        cost: 10000,
        minStock: 15,
        isActive: true,
      },
      {
        name: 'Es Krim',
        barcode: '123456796',
        sku: 'ESK-001',
        categoryId: snackCat.id,
        description: 'Es krim vanilla',
        basePrice: 8000,
        sellingPrice: 12000,
        cost: 7000,
        minStock: 15,
        isActive: true,
      },
    ]);

    // 5. Create customers
    console.log('Creating customers...');
    await db.insert(customers).values([
      {
        name: 'John Doe',
        phone: '081234567890',
        email: 'john@example.com',
        address: 'Jakarta Selatan',
        points: 150,
        totalSpent: 1500000,
      },
      {
        name: 'Jane Smith',
        phone: '081234567891',
        email: 'jane@example.com',
        address: 'Jakarta Pusat',
        points: 300,
        totalSpent: 3000000,
      },
      {
        name: 'Ahmad Fauzi',
        phone: '081234567892',
        email: 'ahmad@example.com',
        address: 'Bogor',
        points: 50,
        totalSpent: 500000,
      },
    ]);

    // 6. Create discounts
    console.log('Creating discounts...');
    const now = new Date();
    const endOfYear = new Date(now.getFullYear(), 11, 31);

    await db.insert(discounts).values([
      {
        name: 'Diskon Weekend',
        type: 'percentage',
        value: 20,
        minPurchase: 100000,
        maxDiscount: 50000,
        startDate: now,
        endDate: endOfYear,
        isActive: true,
      },
      {
        name: 'Potongan Rp 10.000',
        type: 'fixed',
        value: 10000,
        minPurchase: 50000,
        startDate: now,
        endDate: endOfYear,
        isActive: true,
      },
    ]);

    // 7. Create vouchers
    console.log('Creating vouchers...');
    await db.insert(vouchers).values([
      {
        code: 'HEMAT20',
        name: 'Diskon Hemat 20%',
        type: 'percentage',
        value: 20,
        minPurchase: 100000,
        maxDiscount: 20000,
        usageLimit: 100,
        usedCount: 45,
        validFrom: now,
        validUntil: endOfYear,
        isActive: true,
      },
      {
        code: 'WELCOME10',
        name: 'Welcome Bonus',
        type: 'fixed',
        value: 10000,
        minPurchase: 50000,
        usageLimit: 500,
        usedCount: 125,
        validFrom: now,
        validUntil: new Date(now.getFullYear(), 5, 30),
        isActive: true,
      },
      {
        code: 'MEMBER15',
        name: 'Member Discount 15%',
        type: 'percentage',
        value: 15,
        minPurchase: 75000,
        maxDiscount: 30000,
        usageLimit: null,
        usedCount: 0,
        validFrom: now,
        validUntil: endOfYear,
        isActive: true,
      },
    ]);

    console.log('✅ Database seed completed successfully!');

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        branches: 2,
        users: 3,
        categories: 3,
        products: 8,
        customers: 3,
        discounts: 2,
        vouchers: 3,
      },
    });
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to seed database',
        details: (error as Error).message,
      },
      { status: 500 }
    );
  }
}

// GET /api/seed - Check seed status
export async function GET() {
  try {
    // Check if data exists
    const [productCount, userCount, customerCount] = await Promise.all([
      db.select().from(products).then((r) => r.length),
      db.select().from(users).then((r) => r.length),
      db.select().from(customers).then((r) => r.length),
    ]);

    const isSeeded = productCount > 0 && userCount > 0;

    return NextResponse.json({
      success: true,
      seeded: isSeeded,
      data: {
        products: productCount,
        users: userCount,
        customers: customerCount,
      },
      message: isSeeded
        ? 'Database is already seeded'
        : 'Database is not seeded yet',
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to check seed status',
      },
      { status: 500 }
    );
  }
}
