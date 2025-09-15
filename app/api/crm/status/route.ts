import { NextResponse } from "next/server"
import { CRMManager } from "@/lib/crm-integrations"

const crmManager = new CRMManager()

export async function GET() {
  try {
    const integrations = crmManager.getAllIntegrations()
    const connectedIntegrations = crmManager.getConnectedIntegrations()

    return NextResponse.json({
      success: true,
      data: {
        all: integrations,
        connected: connectedIntegrations,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
