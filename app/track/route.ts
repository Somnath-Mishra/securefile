import { type NextRequest, NextResponse } from "next/server";

const GA_MEASUREMENT_ID = "G-XXXXXXXXXX"; // replace with your GA4 Measurement ID
const GA_API_SECRET = "YOUR_API_SECRET"; // create in GA4 > Data Streams > Measurement Protocol

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Log the event locally
    console.log("[Analytics Event]", {
      timestamp: new Date().toISOString(),
      ...body,
    });

    // Send to GA4 server-side via Measurement Protocol
    await fetch(
      `https://www.google-analytics.com/mp/collect?measurement_id=${GA_MEASUREMENT_ID}&api_secret=${GA_API_SECRET}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: body.userId, // unique per user
          events: [
            {
              name: body.action, // "encrypt" or "decrypt"
              params: {
                file_type: body.fileType,
                file_size: body.fileSize,
                duration_ms: body.durationMs,
                success: body.success,
              },
            },
          ],
        }),
      }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Analytics Error]", error);
    return NextResponse.json(
      { success: false, error: "Failed to track event" },
      { status: 500 }
    );
  }
}
