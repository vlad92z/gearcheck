import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';
import { guitars } from '@/drizzle/schema';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  try {
    // @ts-expect-error - Cloudflare env is available in the edge runtime
    const db = getDB(request.env?.DB);
    
    if (!db) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }

    const allGuitars = await db.select().from(guitars);
    
    return NextResponse.json({ guitars: allGuitars });
  } catch (error) {
    console.error('Error fetching guitars:', error);
    return NextResponse.json(
      { error: 'Failed to fetch guitars' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // @ts-expect-error - Cloudflare env is available in the edge runtime
    const db = getDB(request.env?.DB);
    
    if (!db) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }

    const body = await request.json();
    
    const newGuitar = await db.insert(guitars).values(body).returning();
    
    return NextResponse.json({ guitar: newGuitar[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating guitar:', error);
    return NextResponse.json(
      { error: 'Failed to create guitar' },
      { status: 500 }
    );
  }
}
