import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { products } from '@/lib/db/schema';
import { eq, like, or } from 'drizzle-orm';

// GET /api/products - Get all products or search
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const categoryId = searchParams.get('categoryId');

    let query = db.select().from(products);

    // Apply search filter if provided
    if (search) {
      query = query.where(
        or(
          like(products.name, `%${search}%`),
          like(products.barcode, `%${search}%`),
          like(products.sku, `%${search}%`)
        )
      );
    }

    // Apply category filter if provided
    if (categoryId) {
      query = query.where(eq(products.categoryId, parseInt(categoryId)));
    }

    const result = await query;

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products',
      },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.sellingPrice) {
      return NextResponse.json(
        {
          success: false,
          error: 'Name and selling price are required',
        },
        { status: 400 }
      );
    }

    const newProduct = {
      name: body.name,
      barcode: body.barcode || null,
      sku: body.sku || null,
      categoryId: body.categoryId || null,
      description: body.description || null,
      basePrice: body.basePrice || body.sellingPrice,
      sellingPrice: body.sellingPrice,
      cost: body.cost || 0,
      imageUrl: body.imageUrl || null,
      minStock: body.minStock || 10,
    };

    const result = await db.insert(products).values(newProduct).returning();

    return NextResponse.json({
      success: true,
      data: result[0],
    });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create product',
      },
      { status: 500 }
    );
  }
}
