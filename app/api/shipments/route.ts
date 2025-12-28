import { type NextRequest, NextResponse } from "next/server"
import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "lastmile_delivery"

let cachedClient: MongoClient | null = null

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient
  }

  try {
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    cachedClient = client
    return client
  } catch (error) {
    console.error("[v0] MongoDB connection error:", error)
    throw new Error("Failed to connect to database")
  }
}

// GET all shipments (for testing/admin purposes)
export async function GET(request: NextRequest) {
  try {
    const client = await connectToDatabase()
    const db = client.db(DB_NAME)
    const shipments = await db.collection("shipments").find({}).toArray()

    return NextResponse.json({ shipments })
  } catch (error) {
    console.error("[v0] Error fetching shipments:", error)
    return NextResponse.json({ error: "Failed to fetch shipments" }, { status: 500 })
  }
}

// POST create new shipment (for testing purposes)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { shipment_id, customer_name, otp_code, status = "Pending" } = body

    if (!shipment_id || !customer_name || !otp_code) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const client = await connectToDatabase()
    const db = client.db(DB_NAME)

    const newShipment = {
      shipment_id,
      customer_name,
      otp_code,
      status,
      delivered_at: null,
      delivered_by: null,
      created_at: new Date(),
    }

    const result = await db.collection("shipments").insertOne(newShipment)

    console.log(`[v0] New shipment created: ${shipment_id}`)

    return NextResponse.json({
      message: "Shipment created successfully",
      shipment: { ...newShipment, _id: result.insertedId },
    })
  } catch (error) {
    console.error("[v0] Error creating shipment:", error)
    return NextResponse.json({ error: "Failed to create shipment" }, { status: 500 })
  }
}
