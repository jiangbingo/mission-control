import { NextResponse } from 'next/server';
import { getSystemStatus } from '@/lib/openclaw';

export async function GET() {
  const status = await getSystemStatus();
  
  if (!status.ok) {
    return NextResponse.json(
      { error: status.error },
      { status: 503 }
    );
  }
  
  return NextResponse.json(status.result);
}