import { NextResponse } from 'next/server';
import { getSessions } from '@/lib/openclaw';

export async function GET() {
  const sessions = await getSessions();
  
  if (!sessions.ok) {
    return NextResponse.json(
      { error: sessions.error },
      { status: 503 }
    );
  }
  
  return NextResponse.json(sessions.result);
}
