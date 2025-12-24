import { pgTable, serial, text, numeric, timestamp, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const userRoleEnum = pgEnum('user_role', ['admin', 'kasir', 'owner']);
export const paymentMethodEnum = pgEnum('payment_method', ['cash', 'qris', 'transfer', 'card']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'paid', 'failed', 'refunded']);
export const stockMovementTypeEnum = pgEnum('stock_movement_type', ['in', 'out', 'adjustment']);
export const discountTypeEnum = pgEnum('discount_type', ['percentage', 'fixed']);
export const transactionStatusEnum = pgEnum('transaction_status', ['pending', 'completed', 'cancelled', 'refunded']);

// Branches - Multi cabang
export const branches = pgTable('branches', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  address: text('address'),
  phone: text('phone'),
  email: text('email'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Users - Admin, Kasir, Owner
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  email: text('email').unique(),
  phone: text('phone'),
  role: userRoleEnum('role').notNull().default('kasir'),
  branchId: integer('branch_id').references(() => branches.id),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Customers - Member system
export const customers = pgTable('customers', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull().unique(),
  email: text('email'),
  address: text('address'),
  points: integer('points').notNull().default(0),
  totalSpent: numeric('total_spent', { precision: 15, scale: 2 }).notNull().default('0'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Categories
export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  description: text('description'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Products
export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  barcode: text('barcode').unique(),
  sku: text('sku').unique(),
  categoryId: integer('category_id').references(() => categories.id),
  description: text('description'),
  basePrice: numeric('base_price', { precision: 15, scale: 2 }).notNull(),
  sellingPrice: numeric('selling_price', { precision: 15, scale: 2 }).notNull(),
  cost: numeric('cost', { precision: 15, scale: 2 }).notNull().default('0'),
  imageUrl: text('image_url'),
  isActive: boolean('is_active').notNull().default(true),
  minStock: integer('min_stock').notNull().default(10),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Stock - Stok per cabang
export const stock = pgTable('stock', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  quantity: integer('quantity').notNull().default(0),
  lastRestocked: timestamp('last_restocked'),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Stock Movements - Riwayat stok masuk/keluar
export const stockMovements = pgTable('stock_movements', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  type: stockMovementTypeEnum('type').notNull(),
  quantity: integer('quantity').notNull(),
  referenceId: integer('reference_id'), // ID transaksi atau referensi lain
  referenceType: text('reference_type'), // 'transaction', 'adjustment', 'restock'
  notes: text('notes'),
  userId: integer('user_id').references(() => users.id),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Transactions
export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  transactionNumber: text('transaction_number').notNull().unique(),
  customerId: integer('customer_id').references(() => customers.id),
  branchId: integer('branch_id').notNull().references(() => branches.id),
  userId: integer('user_id').notNull().references(() => users.id),
  subtotal: numeric('subtotal', { precision: 15, scale: 2 }).notNull().default('0'),
  tax: numeric('tax', { precision: 15, scale: 2 }).notNull().default('0'),
  discount: numeric('discount', { precision: 15, scale: 2 }).notNull().default('0'),
  total: numeric('total', { precision: 15, scale: 2 }).notNull().default('0'),
  paid: numeric('paid', { precision: 15, scale: 2 }).notNull().default('0'),
  change: numeric('change', { precision: 15, scale: 2 }).notNull().default('0'),
  status: transactionStatusEnum('status').notNull().default('pending'),
  notes: text('notes'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Transaction Items
export const transactionItems = pgTable('transaction_items', {
  id: serial('id').primaryKey(),
  transactionId: integer('transaction_id').notNull().references(() => transactions.id),
  productId: integer('product_id').notNull().references(() => products.id),
  quantity: integer('quantity').notNull(),
  price: numeric('price', { precision: 15, scale: 2 }).notNull(),
  discount: numeric('discount', { precision: 15, scale: 2 }).notNull().default('0'),
  subtotal: numeric('subtotal', { precision: 15, scale: 2 }).notNull(),
});

// Payments
export const payments = pgTable('payments', {
  id: serial('id').primaryKey(),
  transactionId: integer('transaction_id').notNull().references(() => transactions.id),
  method: paymentMethodEnum('method').notNull(),
  amount: numeric('amount', { precision: 15, scale: 2 }).notNull(),
  status: paymentStatusEnum('status').notNull().default('pending'),
  qrisCode: text('qris_code'),
  qrisExpiry: timestamp('qris_expiry'),
  bankName: text('bank_name'),
  accountNumber: text('account_number'),
  cardNumber: text('card_number'),
  receiptUrl: text('receipt_url'),
  sentTo: text('sent_to'), // 'email', 'whatsapp', 'both'
  sentAt: timestamp('sent_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// Discounts & Promotions
export const discounts = pgTable('discounts', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  type: discountTypeEnum('type').notNull(),
  value: numeric('value', { precision: 15, scale: 2 }).notNull(),
  minPurchase: numeric('min_purchase', { precision: 15, scale: 2 }).notNull().default('0'),
  maxDiscount: numeric('max_discount', { precision: 15, scale: 2 }),
  startDate: timestamp('start_date').notNull(),
  endDate: timestamp('end_date').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Vouchers
export const vouchers = pgTable('vouchers', {
  id: serial('id').primaryKey(),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  type: discountTypeEnum('type').notNull(),
  value: numeric('value', { precision: 15, scale: 2 }).notNull(),
  minPurchase: numeric('min_purchase', { precision: 15, scale: 2 }).notNull().default('0'),
  maxDiscount: numeric('max_discount', { precision: 15, scale: 2 }),
  usageLimit: integer('usage_limit'), // null = unlimited
  usedCount: integer('used_count').notNull().default(0),
  validFrom: timestamp('valid_from').notNull(),
  validUntil: timestamp('valid_until').notNull(),
  branchId: integer('branch_id').references(() => branches.id), // null = all branches
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

// Offline Sync Queue - Untuk mode offline
export const offlineSyncQueue = pgTable('offline_sync_queue', {
  id: serial('id').primaryKey(),
  entityType: text('entity_type').notNull(), // 'transaction', 'stock', 'product', etc.
  entityId: integer('entity_id').notNull(),
  action: text('action').notNull(), // 'create', 'update', 'delete'
  data: text('data'), // JSON string of the data
  branchId: integer('branch_id').references(() => branches.id),
  synced: boolean('synced').notNull().default(false),
  syncedAt: timestamp('synced_at'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// System Settings
export const settings = pgTable('settings', {
  id: serial('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  description: text('description'),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});
