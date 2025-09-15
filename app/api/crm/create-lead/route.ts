import { type NextRequest, NextResponse } from "next/server"
import { CRMManager } from "@/lib/crm-integrations"

const crmManager = new CRMManager()

export async function POST(request: NextRequest) {
  try {
    const { estimateData, contactInfo, preferredCRM } = await request.json()

    if (!estimateData || !contactInfo) {
      return NextResponse.json(
        { success: false, error: "Estimate data and contact info are required" },
        { status: 400 },
      )
    }

    const result = await crmManager.createLeadFromEstimate(estimateData, contactInfo, preferredCRM)

    if (result.success) {
      return NextResponse.json({
        success: true,
        data: result.data,
        message: "Lead created successfully",
      })
    } else {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
