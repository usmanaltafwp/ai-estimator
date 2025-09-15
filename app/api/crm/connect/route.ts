import { type NextRequest, NextResponse } from "next/server"
import { CRMManager } from "@/lib/crm-integrations"

const crmManager = new CRMManager()

export async function POST(request: NextRequest) {
  try {
    const { integration, apiKey } = await request.json()

    if (!integration || !apiKey) {
      return NextResponse.json({ success: false, error: "Integration name and API key are required" }, { status: 400 })
    }

    const result = await crmManager.connectIntegration(integration, apiKey)

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Successfully connected to ${integration}`,
      })
    } else {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
