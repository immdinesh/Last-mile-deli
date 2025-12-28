"""
MongoDB Database Seeding Script for LastMile Delivery System

This script creates sample shipment data in the MongoDB database.
It will create multiple shipments with different statuses for testing.

Requirements: pymongo
Install: pip install pymongo
"""

from pymongo import MongoClient
from datetime import datetime, timedelta
import random

# MongoDB connection
MONGODB_URI = "mongodb://localhost:27017"
DB_NAME = "lastmile_delivery"

def seed_database():
    """Seed the database with sample shipment data"""
    print("[v0] Connecting to MongoDB...")
    
    try:
        client = MongoClient(MONGODB_URI)
        db = client[DB_NAME]
        shipments_collection = db.shipments
        
        # Clear existing data (optional - comment out if you want to keep existing data)
        print("[v0] Clearing existing shipments...")
        shipments_collection.delete_many({})
        
        # Sample data
        sample_shipments = [
            {
                "shipment_id": "SHIP001",
                "customer_name": "John Smith",
                "otp_code": "123456",
                "status": "Pending",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now() - timedelta(days=2)
            },
            {
                "shipment_id": "SHIP002",
                "customer_name": "Sarah Johnson",
                "otp_code": "789012",
                "status": "In-Transit",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now() - timedelta(days=1)
            },
            {
                "shipment_id": "SHIP003",
                "customer_name": "Michael Chen",
                "otp_code": "345678",
                "status": "Pending",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now()
            },
            {
                "shipment_id": "SHIP004",
                "customer_name": "Emily Rodriguez",
                "otp_code": "901234",
                "status": "Delivered",
                "delivered_at": datetime.now() - timedelta(hours=5),
                "delivered_by": "Agent Mike",
                "created_at": datetime.now() - timedelta(days=3)
            },
            {
                "shipment_id": "SHIP005",
                "customer_name": "David Williams",
                "otp_code": "567890",
                "status": "In-Transit",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now() - timedelta(hours=12)
            },
            {
                "shipment_id": "SHIP006",
                "customer_name": "Jessica Brown",
                "otp_code": "246810",
                "status": "Pending",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now()
            },
            {
                "shipment_id": "SHIP007",
                "customer_name": "Robert Davis",
                "otp_code": "135791",
                "status": "Pending",
                "delivered_at": None,
                "delivered_by": None,
                "created_at": datetime.now() - timedelta(hours=3)
            },
            {
                "shipment_id": "SHIP008",
                "customer_name": "Amanda Martinez",
                "otp_code": "864209",
                "status": "Delivered",
                "delivered_at": datetime.now() - timedelta(days=1),
                "delivered_by": "Agent Sarah",
                "created_at": datetime.now() - timedelta(days=4)
            },
        ]
        
        # Insert sample data
        print(f"[v0] Inserting {len(sample_shipments)} sample shipments...")
        result = shipments_collection.insert_many(sample_shipments)
        
        print(f"[v0] Successfully inserted {len(result.inserted_ids)} shipments!")
        print("\n[v0] Sample Shipments for Testing:")
        print("-" * 60)
        
        for shipment in sample_shipments:
            if shipment["status"] != "Delivered":
                print(f"Shipment ID: {shipment['shipment_id']}")
                print(f"Customer: {shipment['customer_name']}")
                print(f"OTP: {shipment['otp_code']}")
                print(f"Status: {shipment['status']}")
                print("-" * 60)
        
        # Create indexes for better performance
        print("\n[v0] Creating indexes...")
        shipments_collection.create_index("shipment_id", unique=True)
        shipments_collection.create_index("status")
        
        print("[v0] Database seeding completed successfully!")
        
        client.close()
        
    except Exception as e:
        print(f"[v0] Error seeding database: {str(e)}")
        raise

if __name__ == "__main__":
    seed_database()
