import { NextResponse } from 'next/server';
import { initialProducts } from '../../../data/products';

export async function GET() {
  return NextResponse.json(initialProducts);
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ success: true, product: body }, { status: 201 });
}
