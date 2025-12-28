# LastMile Delivery Confirmation System

A production-ready 3-tier MERN stack application for secure last-mile delivery verification using shipment IDs and one-time passwords (OTPs).

## 🏗️ System Architecture

### 3-Tier Architecture:

1. **Presentation Tier**: React (Next.js) frontend with Tailwind CSS
2. **Application Tier**: Next.js API Routes (Node.js backend)
3. **Data Tier**: MongoDB database

```
┌─────────────────────────────────────────┐
│     Presentation Tier (Frontend)        │
│  React + Next.js + Tailwind CSS         │
│  - Delivery Agent Interface             │
│  - Form Validation & UX                 │
└──────────────────┬──────────────────────┘
                   │ HTTP/REST
┌──────────────────▼──────────────────────┐
│   Application Tier (Backend API)        │
│  Next.js API Routes (Node.js)           │
│  - Business Logic                       │
│  - OTP Verification                     │
│  - Status Updates                       │
│  - Error Handling & Logging             │
└──────────────────┬──────────────────────┘
                   │ MongoDB Driver
┌──────────────────▼──────────────────────┐
│       Data Tier (Database)              │
│           MongoDB                       │
│  - Shipment Records                     │
│  - Delivery Status                      │
│  - Timestamps & Audit Trail             │
└─────────────────────────────────────────┘
```

## 🚀 Features

- ✅ Secure OTP-based delivery verification
- ✅ Real-time delivery status updates
- ✅ Timestamp tracking for all deliveries
- ✅ Agent identification and logging
- ✅ Prevents duplicate delivery confirmations
- ✅ Professional logistics-themed UI
- ✅ Mobile-first responsive design
- ✅ Comprehensive error handling
- ✅ HTTP status codes (404, 401, 409, 500)
- ✅ Request/response logging

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB 4.4+ (local or MongoDB Atlas)
- Python 3.8+ (for database seeding script)

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install Node.js dependencies
npm install

# Install Python dependencies for seeding
pip install pymongo
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lastmile_delivery

# Optional: Next.js Configuration
NODE_ENV=development
```

### 3. Set Up MongoDB

#### Option A: Local MongoDB
```bash
# Start MongoDB service
mongod --dbpath /path/to/data/directory
```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and update `MONGODB_URI` in `.env.local`

### 4. Seed the Database

```bash
# Run the Python seeding script
python scripts/seed_database.py
```

This creates sample shipments with test data:
- SHIP001: John Smith, OTP: 123456
- SHIP002: Sarah Johnson, OTP: 789012
- SHIP003: Michael Chen, OTP: 345678
- And more...

### 5. Start the Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit `http://localhost:3000` to access the application.

## 📊 Database Schema

### Shipments Collection

| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | MongoDB auto-generated ID |
| `shipment_id` | String | Unique tracking ID (indexed) |
| `customer_name` | String | Recipient name |
| `otp_code` | String | Pre-generated OTP for verification |
| `status` | String | 'Pending', 'In-Transit', or 'Delivered' |
| `delivered_at` | Date/null | Timestamp when marked delivered |
| `delivered_by` | String/null | Name of the delivery agent |
| `created_at` | Date | Shipment creation timestamp |

### Indexes

- `shipment_id`: Unique index for fast lookups
- `status`: Index for filtering by delivery status

## 🔌 API Documentation

### POST `/api/verify-delivery`

Verifies and confirms a delivery.

**Request Body:**
```json
{
  "shipmentId": "SHIP001",
  "otp": "123456",
  "agentName": "John Agent"
}
```

**Success Response (200):**
```json
{
  "message": "Delivery confirmed successfully!",
  "shipment": {
    "shipment_id": "SHIP001",
    "customer_name": "John Smith",
    "delivered_at": "2025-01-15T10:30:00.000Z",
    "delivered_by": "John Agent"
  }
}
```

**Error Responses:**
- `400`: Missing required fields
- `401`: Invalid OTP
- `404`: Shipment not found
- `409`: Already delivered
- `500`: Server error

### GET `/api/shipments`

Retrieves all shipments (admin/testing endpoint).

**Response (200):**
```json
{
  "shipments": [
    {
      "_id": "...",
      "shipment_id": "SHIP001",
      "customer_name": "John Smith",
      "otp_code": "123456",
      "status": "Pending",
      "delivered_at": null,
      "delivered_by": null,
      "created_at": "2025-01-13T08:00:00.000Z"
    }
  ]
}
```

### POST `/api/shipments`

Creates a new shipment (testing endpoint).

**Request Body:**
```json
{
  "shipment_id": "SHIP999",
  "customer_name": "Test Customer",
  "otp_code": "999999",
  "status": "Pending"
}
```

## 🔒 Security Features

1. **OTP Verification**: Single-use codes prevent unauthorized deliveries
2. **Data Integrity**: Already-delivered shipments cannot be re-processed
3. **Input Validation**: All fields validated before processing
4. **Status Tracking**: Complete audit trail with timestamps
5. **Error Handling**: Secure error messages without exposing system details
6. **Connection Pooling**: Efficient database connection management

## 🧪 Testing

### Manual Testing

1. **Valid Delivery**:
   - Shipment ID: `SHIP001`
   - OTP: `123456`
   - Agent: `Test Agent`
   - Expected: Success ✅

2. **Invalid OTP**:
   - Shipment ID: `SHIP001`
   - OTP: `000000`
   - Expected: 401 Error ❌

3. **Non-existent Shipment**:
   - Shipment ID: `INVALID`
   - Expected: 404 Error ❌

4. **Already Delivered**:
   - Shipment ID: `SHIP004`
   - Expected: 409 Error ❌

## 🤖 How AI Was Used

This project leveraged AI assistance in the following ways:

1. **Architecture Design**: AI helped structure the 3-tier architecture and database schema
2. **Code Generation**: AI generated boilerplate code for API routes and React components
3. **Error Handling**: AI suggested comprehensive error scenarios and HTTP status codes
4. **UI/UX Design**: AI provided design inspiration for logistics-themed interface
5. **Documentation**: AI assisted in creating comprehensive README and code comments
6. **Best Practices**: AI recommended MongoDB indexes, connection pooling, and security measures

## 📁 Project Structure

```
lastmile-delivery-system/
├── app/
│   ├── api/
│   │   ├── verify-delivery/
│   │   │   └── route.ts          # Main delivery verification endpoint
│   │   └── shipments/
│   │       └── route.ts          # Shipment CRUD operations
│   ├── layout.tsx                # Root layout with theming
│   ├── page.tsx                  # Home page
│   └── globals.css               # Tailwind configuration
├── components/
│   ├── delivery-verification.tsx # Main delivery form component
│   └── ui/                       # Reusable UI components
├── scripts/
│   └── seed_database.py          # Database seeding script
├── package.json
├── README.md
└── .env.local                    # Environment variables (create this)
```

## 🎨 Technology Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS v4
- **Backend**: Next.js API Routes (Node.js)
- **Database**: MongoDB 6.11
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Type Safety**: TypeScript 5

## 📝 Logging

All delivery attempts are logged with:
- Timestamp
- Shipment ID
- Agent name
- Success/failure status
- Processing duration

Check server logs for detailed information:
```bash
# Development logs
npm run dev

# Example log output:
[v0] Delivery verification attempt: SHIP001 by John Agent
[v0] Delivery confirmed successfully: SHIP001 by John Agent (45ms)
```

## 🔄 Future Enhancements

- [ ] Role-based authentication for agents
- [ ] SMS OTP delivery to customers
- [ ] Real-time shipment tracking
- [ ] Analytics dashboard for managers
- [ ] Mobile app (React Native)
- [ ] Geolocation verification
- [ ] Digital signature capture
- [ ] Photo proof of delivery

## 📧 Support

For issues or questions, please refer to the system logs and API documentation above.

## 📄 License

This project is created for educational purposes as part of a technical assignment.

---

Built with ❤️ using the MERN stack and Next.js
