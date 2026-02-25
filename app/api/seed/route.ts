import { NextResponse } from 'next/server'

// Only available in development — run npm run db:seed instead
export async function POST() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Only available in development' }, { status: 403 })
  }
  return NextResponse.json({ message: 'Run: npm run db:seed to seed database' })
}
