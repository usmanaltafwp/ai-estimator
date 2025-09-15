import { type NextRequest, NextResponse } from "next/server"
import { CRMManager } from "@/lib/crm-integrations"

const crmManager = new CRMManager()

export async function POST(request: NextRequest) {
  try {
    const { integration } = await request.json()

    if (!integration) {
      return NextResponse.json({ success: false, error: "Integration name is required" }, { status: 400 })
    }

    await crmManager.disconnectIntegration(integration)

    return NextResponse.json({
      success: true,
      message: `Successfully disconnected from ${integration}`,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
