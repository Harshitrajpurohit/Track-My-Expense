import { NextResponse } from "next/server"

// In-memory storage (replace with database in production)
const expenses = []
let nextId = 1

export async function GET() {
  return NextResponse.json(expenses)
}

export async function POST(request) {
  const body = await request.json()
  const newExpense = {
    id: nextId++,
    ...body,
  }
  expenses.push(newExpense)
  return NextResponse.json(newExpense)
}
