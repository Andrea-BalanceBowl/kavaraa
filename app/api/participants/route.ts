import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const participants = await prisma.participant.findMany({
    include: { metrics: true, programAssignments: true, producePrescriptions: true },
  })
  return NextResponse.json(participants)
}

export async function POST(request: Request) {
  const body = await request.json()
  const participant = await prisma.participant.create({ data: body })
  return NextResponse.json(participant)
}
