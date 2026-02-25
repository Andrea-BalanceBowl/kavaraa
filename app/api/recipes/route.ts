import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const tag = searchParams.get('tag')
  const recipes = await prisma.recipe.findMany()
  const filtered = tag ? recipes.filter((r) => r.tags.includes(tag)) : recipes
  return NextResponse.json(filtered)
}
