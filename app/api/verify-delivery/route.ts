import { type NextRequest, NextResponse } from "next/server"
import { MongoClient } from "mongodb"

// MongoDB connection string - users need to add this in environment variables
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
    console.log("[v0] Connected to MongoDB successfully")
    return client
  } catch (error) {
    console.error("[v0] MongoDB connection error:", error)
    throw new Error("Failed to connect to database")
  }
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()

  try {
    const body = await request.json()
    const { shipmentId, otp, agentName } = body

    // Log the attempt
    console.log(`[v0] Delivery verification attempt: ${shipmentId} by ${agentName}`)

    // Validate input
    if (!shipmentId || !otp || !agentName) {
      console.log("[v0] Validation failed: Missing required fields")
      return NextResponse.json({ error: "All fields are required (shipmentId, otp, agentName)" }, { status: 400 })
    }

    // Connect to database
    const client = await connectToDatabase()
    const db = client.db(DB_NAME)
    const shipmentsCollection = db.collection("shipments")

    // Find the shipment
    const shipment = await shipmentsCollection.findOne({
      shipment_id: shipmentId,
    })

    if (!shipment) {
      console.log(`[v0] Shipment not found: ${shipmentId}`)
      return NextResponse.json({ error: "Invalid shipment ID. Shipment not found." }, { status: 404 })
    }

    // Check if already delivered
    if (shipment.status === "Delivered") {
      console.log(`[v0] Shipment already delivered: ${shipmentId}`)
      return NextResponse.json(
        {
          error: "This shipment has already been marked as delivered.",
          deliveredAt: shipment.delivered_at,
          deliveredBy: shipment.delivered_by,
        },
        { status: 409 },
      )
    }

    // Verify OTP
    if (shipment.otp_code !== otp) {
      console.log(`[v0] Invalid OTP for shipment: ${shipmentId}`)
      return NextResponse.json({ error: "Invalid OTP. Please verify the code with the customer." }, { status: 401 })
    }

    // Update shipment status
    const deliveredAt = new Date()
    const updateResult = await shipmentsCollection.updateOne(
      { _id: shipment._id },
      {
        $set: {
          status: "Delivered",
          delivered_at: deliveredAt,
          delivered_by: agentName,
        },
      },
    )

    if (updateResult.modifiedCount === 0) {
      console.error("[v0] Failed to update shipment status")
      return NextResponse.json({ error: "Failed to update delivery status. Please try again." }, { status: 500 })
    }

    const duration = Date.now() - startTime
    console.log(`[v0] Delivery confirmed successfully: ${shipmentId} by ${agentName} (${duration}ms)`)

    return NextResponse.json({
      message: "Delivery confirmed successfully!",
      shipment: {
        shipment_id: shipment.shipment_id,
        customer_name: shipment.customer_name,
        delivered_at: deliveredAt.toISOString(),
        delivered_by: agentName,
      },
    })
  } catch (error) {
    console.error("[v0] Error processing delivery verification:", error)
    return NextResponse.json({ error: "Internal server error. Please try again later." }, { status: 500 })
  }
}
