"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Spinner } from "@/components/ui/spinner"
import { Package, CheckCircle2, XCircle, Truck } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function DeliveryVerification() {
  const [shipmentId, setShipmentId] = useState("")
  const [otp, setOtp] = useState("")
  const [agentName, setAgentName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState<{
    success: boolean
    message: string
    shipmentDetails?: {
      customer_name: string
      shipment_id: string
      delivered_at: string
    }
  } | null>(null)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setResult(null)

    try {
      const response = await fetch("/api/verify-delivery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          shipmentId: shipmentId.trim(),
          otp: otp.trim(),
          agentName: agentName.trim(),
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setResult({
          success: true,
          message: data.message,
          shipmentDetails: data.shipment,
        })
        toast({
          title: "Delivery Confirmed",
          description: `Shipment ${shipmentId} successfully delivered!`,
        })
        // Reset form
        setShipmentId("")
        setOtp("")
      } else {
        setResult({
          success: false,
          message: data.error || "Verification failed",
        })
        toast({
          variant: "destructive",
          title: "Verification Failed",
          description: data.error || "Invalid shipment ID or OTP",
        })
      }
    } catch (error) {
      console.error("[v0] Delivery verification error:", error)
      setResult({
        success: false,
        message: "Network error. Please check your connection and try again.",
      })
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Unable to connect to server",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-8 text-center">
        <div className="mb-4 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Truck className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h2 className="mb-2 text-3xl font-bold text-foreground text-balance">Delivery Confirmation</h2>
        <p className="text-muted-foreground text-pretty">
          Verify shipment delivery using the tracking ID and customer OTP
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Verify Shipment
          </CardTitle>
          <CardDescription>Enter the shipment details to confirm delivery</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="shipment-id">Shipment ID</Label>
              <Input
                id="shipment-id"
                placeholder="e.g., SHIP001"
                value={shipmentId}
                onChange={(e) => setShipmentId(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="otp">Customer OTP</Label>
              <Input
                id="otp"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                disabled={isLoading}
                maxLength={6}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="agent-name">Your Name (Agent)</Label>
              <Input
                id="agent-name"
                placeholder="Enter your name"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Verifying...
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Confirm Delivery
                </>
              )}
            </Button>
          </form>

          {result && (
            <div className="mt-6">
              <Alert
                className={
                  result.success
                    ? "border-success bg-success/10 text-success-foreground"
                    : "border-destructive bg-destructive/10 text-destructive-foreground"
                }
              >
                <div className="flex items-start gap-3">
                  {result.success ? (
                    <CheckCircle2 className="h-5 w-5 text-success mt-0.5" />
                  ) : (
                    <XCircle className="h-5 w-5 text-destructive mt-0.5" />
                  )}
                  <div className="flex-1">
                    <AlertDescription className="font-medium">{result.message}</AlertDescription>
                    {result.shipmentDetails && (
                      <div className="mt-3 space-y-1 text-sm">
                        <p>
                          <span className="font-semibold">Customer:</span> {result.shipmentDetails.customer_name}
                        </p>
                        <p>
                          <span className="font-semibold">Tracking:</span> {result.shipmentDetails.shipment_id}
                        </p>
                        <p>
                          <span className="font-semibold">Delivered at:</span>{" "}
                          {new Date(result.shipmentDetails.delivered_at).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <ol className="list-decimal list-inside space-y-2">
              <li>Enter the shipment tracking ID</li>
              <li>Ask customer for their OTP</li>
              <li>Enter your name as the delivery agent</li>
              <li>Confirm to complete delivery</li>
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Security Notice</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>
              OTPs are single-use codes that ensure secure handoff. Never share your agent credentials. All deliveries
              are logged with timestamps.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
