import { NextResponse } from 'next/server';
import { getSubagents } from '@/lib/openclaw';

export async function GET() {
  const agents = await getSubagents();
  
  if (!agents.ok) {
    return NextResponse.json(
      { error: agents.error },
      { status: 503 }
    );
  }
  
  return NextResponse.json(agents.result);
}