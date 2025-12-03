import { NextRequest, NextResponse } from 'next/server';
import { getDB } from '@/lib/db/client';
import { guitars } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import { getEnv } from '@/lib/edge-runtime';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const env = getEnv(request);
    const db = getDB(env?.DB);
    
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
