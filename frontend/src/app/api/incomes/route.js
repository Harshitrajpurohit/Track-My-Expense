import { NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const incomes = []
let nextId = 1

export async function GET() {
  return NextResponse.json(incomes)
}

export async function POST(request) {
  const body = await request.json()
  const newIncome = {
    id: nextId++,
    ...body,
  }
  incomes.push(newIncome)
  return NextResponse.json(newIncome)
}
