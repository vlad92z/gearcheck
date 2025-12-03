import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';
import { guitars } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // @ts-expect-error - Cloudflare env is available in the edge runtime
    const db = getDB(request.env?.DB);
    
    if (!db) {
      return NextResponse.json(
        { error: 'Database not configured' },
        { status: 500 }
      );
    }

    const guitar = await db
      .select()
      .from(guitars)
      .where(eq(guitars.id, parseInt(id)))
      .limit(1);
    
    if (guitar.length === 0) {
      return NextResponse.json(
        { error: 'Guitar not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ guitar: guitar[0] });
  } catch (error) {
    console.error('Error fetching guitar:', error);
    return NextResponse.json(
      { error: 'Failed to fetch guitar' },
      { status: 500 }
    );
  }
}
