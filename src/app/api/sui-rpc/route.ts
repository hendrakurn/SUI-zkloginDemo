// src/app/api/sui-rpc/route.ts
import { NextRequest, NextResponse } from 'next/server';

const SUI_FULLNODE_URL = 'https://fullnode.devnet.sui.io';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(SUI_FULLNODE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('[SUI RPC Proxy] Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
