export interface CRMContact {
  id?: string
  firstName: string
  lastName: string
  email: string
  phone: string
  company?: string
  address?: {
    street?: string
    city?: string
    state?: string
    zipCode?: string
  }
  customFields?: Record<string, any>
}

export interface CRMDeal {
  id?: string
  title: string
  amount: number
  stage: string
  contactId: string
  description?: string
  serviceType: string
  projectType: string
  estimateData?: any
  customFields?: Record<string, any>
}

export interface CRMIntegration {
  name: string
  isConnected: boolean
  apiKey?: string
  baseUrl?: string
  customFields?: Record<string, string>
}

export interface CRMResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

// HubSpot Integration
export class HubSpotIntegration {
  private apiKey: string
  private baseUrl = "https://api.hubapi.com"

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async createContact(contact: CRMContact): Promise<CRMResponse<CRMContact>> {
    try {
      const hubspotContact = {
        properties: {
          firstname: contact.firstName,
          lastname: contact.lastName,
          email: contact.email,
          phone: contact.phone,
          company: contact.company,
          address: contact.address?.street,
          city: contact.address?.city,
          state: contact.address?.state,
          zip: contact.address?.zipCode,
          ...contact.customFields,
        },
      }

      const response = await fetch(`${this.baseUrl}/crm/v3/objects/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(hubspotContact),
      })

      if (!response.ok) {
        throw new Error(`HubSpot API error: ${response.statusText}`)
      }

      const data = await response.json()
      return {
        success: true,
        data: {
          id: data.id,
          ...contact,
        },
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  async createDeal(deal: CRMDeal): Promise<CRMResponse<CRMDeal>> {
    try {
      const hubspotDeal = {
        properties: {
          dealname: deal.title,
          amount: deal.amount.toString(),
          dealstage: deal.stage,
          description: deal.description,
          service_type: deal.serviceType,
          project_type: deal.projectType,
          ...deal.customFields,
        },
        associations: [
          {
            to: { id: deal.contactId },
            types: [{ associationCategory: "HUBSPOT_DEFINED", associationTypeId: 3 }],
          },
        ],
      }

      const response = await fetch(`${this.baseUrl}/crm/v3/objects/deals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(hubspotDeal),
      })

      if (!response.ok) {
        throw new Error(`HubSpot API error: ${response.statusText}`)
      }

      const data = await response.json()
      return {
        success: true,
        data: {
          id: data.id,
          ...deal,
        },
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  async testConnection(): Promise<CRMResponse<boolean>> {
    try {
      const response = await fetch(`${this.baseUrl}/crm/v3/objects/contacts?limit=1`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      })

      return {
        success: response.ok,
        data: response.ok,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Connection failed",
      }
    }
  }
}

// GoHighLevel Integration
export class GoHighLevelIntegration {
  private apiKey: string
  private baseUrl = "https://rest.gohighlevel.com/v1"

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async createContact(contact: CRMContact): Promise<CRMResponse<CRMContact>> {
    try {
      const ghlContact = {
        firstName: contact.firstName,
        lastName: contact.lastName,
        email: contact.email,
        phone: contact.phone,
        companyName: contact.company,
        address1: contact.address?.street,
        city: contact.address?.city,
        state: contact.address?.state,
        postalCode: contact.address?.zipCode,
        customFields: contact.customFields,
      }

      const response = await fetch(`${this.baseUrl}/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(ghlContact),
      })

      if (!response.ok) {
        throw new Error(`GoHighLevel API error: ${response.statusText}`)
      }

      const data = await response.json()
      return {
        success: true,
        data: {
          id: data.contact.id,
          ...contact,
        },
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  async createOpportunity(deal: CRMDeal): Promise<CRMResponse<CRMDeal>> {
    try {
      const ghlOpportunity = {
        title: deal.title,
        monetaryValue: deal.amount,
        status: deal.stage,
        contactId: deal.contactId,
        notes: deal.description,
        customFields: {
          service_type: deal.serviceType,
          project_type: deal.projectType,
          ...deal.customFields,
        },
      }

      const response = await fetch(`${this.baseUrl}/opportunities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(ghlOpportunity),
      })

      if (!response.ok) {
        throw new Error(`GoHighLevel API error: ${response.statusText}`)
      }

      const data = await response.json()
      return {
        success: true,
        data: {
          id: data.opportunity.id,
          ...deal,
        },
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      }
    }
  }

  async testConnection(): Promise<CRMResponse<boolean>> {
    try {
      const response = await fetch(`${this.baseUrl}/contacts?limit=1`, {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
      })

      return {
        success: response.ok,
        data: response.ok,
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Connection failed",
      }
    }
  }
}

// CRM Manager - Handles multiple integrations
export class CRMManager {
  private integrations: Map<string, CRMIntegration> = new Map()
  private hubspot?: HubSpotIntegration
  private gohighlevel?: GoHighLevelIntegration

  constructor() {
    // Initialize with default integrations
    this.integrations.set("hubspot", {
      name: "HubSpot",
      isConnected: false,
    })
    this.integrations.set("gohighlevel", {
      name: "GoHighLevel",
      isConnected: false,
    })
  }

  async connectIntegration(name: string, apiKey: string): Promise<CRMResponse<boolean>> {
    const integration = this.integrations.get(name.toLowerCase())
    if (!integration) {
      return {
        success: false,
        error: "Integration not found",
      }
    }

    try {
      let testResult: CRMResponse<boolean>

      switch (name.toLowerCase()) {
        case "hubspot":
          this.hubspot = new HubSpotIntegration(apiKey)
          testResult = await this.hubspot.testConnection()
          break
        case "gohighlevel":
          this.gohighlevel = new GoHighLevelIntegration(apiKey)
          testResult = await this.gohighlevel.testConnection()
          break
        default:
          return {
            success: false,
            error: "Integration not supported",
          }
      }

      if (testResult.success) {
        integration.isConnected = true
        integration.apiKey = apiKey
        this.integrations.set(name.toLowerCase(), integration)
      }

      return testResult
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Connection failed",
      }
    }
  }

  async disconnectIntegration(name: string): Promise<void> {
    const integration = this.integrations.get(name.toLowerCase())
    if (integration) {
      integration.isConnected = false
      integration.apiKey = undefined
      this.integrations.set(name.toLowerCase(), integration)

      // Clear integration instances
      switch (name.toLowerCase()) {
        case "hubspot":
          this.hubspot = undefined
          break
        case "gohighlevel":
          this.gohighlevel = undefined
          break
      }
    }
  }

  async createLeadFromEstimate(
    estimateData: any,
    contactInfo: Partial<CRMContact>,
    preferredCRM?: string,
  ): Promise<CRMResponse<{ contactId: string; dealId?: string }>> {
    // Determine which CRM to use
    const crmName = preferredCRM || this.getPreferredCRM()
    if (!crmName) {
      return {
        success: false,
        error: "No CRM integration available",
      }
    }

    const integration = this.integrations.get(crmName)
    if (!integration?.isConnected) {
      return {
        success: false,
        error: `${integration?.name || crmName} is not connected`,
      }
    }

    try {
      // Create contact
      const contact: CRMContact = {
        firstName: contactInfo.firstName || "Unknown",
        lastName: contactInfo.lastName || "Prospect",
        email: contactInfo.email || "",
        phone: contactInfo.phone || "",
        company: contactInfo.company,
        address: contactInfo.address,
        customFields: {
          lead_source: "AI Estimator Tool",
          service_interest: estimateData.service,
          estimate_range: estimateData.priceRange,
          ...contactInfo.customFields,
        },
      }

      let contactResult: CRMResponse<CRMContact>
      let dealResult: CRMResponse<CRMDeal> | undefined

      switch (crmName) {
        case "hubspot":
          if (!this.hubspot) throw new Error("HubSpot not initialized")
          contactResult = await this.hubspot.createContact(contact)
          if (contactResult.success && contactResult.data?.id) {
            const deal: CRMDeal = {
              title: `${estimateData.service} - ${contact.firstName} ${contact.lastName}`,
              amount: this.extractAverageAmount(estimateData.priceRange),
              stage: "appointmentscheduled",
              contactId: contactResult.data.id,
              description: `Estimate generated via AI tool: ${estimateData.priceRange}`,
              serviceType: estimateData.service.split(" ")[0].toLowerCase(),
              projectType: estimateData.service.split(" ").slice(1).join(" ").toLowerCase(),
              estimateData,
            }
            dealResult = await this.hubspot.createDeal(deal)
          }
          break

        case "gohighlevel":
          if (!this.gohighlevel) throw new Error("GoHighLevel not initialized")
          contactResult = await this.gohighlevel.createContact(contact)
          if (contactResult.success && contactResult.data?.id) {
            const deal: CRMDeal = {
              title: `${estimateData.service} - ${contact.firstName} ${contact.lastName}`,
              amount: this.extractAverageAmount(estimateData.priceRange),
              stage: "new",
              contactId: contactResult.data.id,
              description: `Estimate generated via AI tool: ${estimateData.priceRange}`,
              serviceType: estimateData.service.split(" ")[0].toLowerCase(),
              projectType: estimateData.service.split(" ").slice(1).join(" ").toLowerCase(),
              estimateData,
            }
            dealResult = await this.gohighlevel.createOpportunity(deal)
          }
          break

        default:
          throw new Error("Unsupported CRM")
      }

      if (contactResult.success) {
        return {
          success: true,
          data: {
            contactId: contactResult.data!.id!,
            dealId: dealResult?.data?.id,
          },
        }
      } else {
        return contactResult as CRMResponse<{ contactId: string; dealId?: string }>
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create lead",
      }
    }
  }

  getConnectedIntegrations(): CRMIntegration[] {
    return Array.from(this.integrations.values()).filter((integration) => integration.isConnected)
  }

  getAllIntegrations(): CRMIntegration[] {
    return Array.from(this.integrations.values())
  }

  private getPreferredCRM(): string | null {
    // Return the first connected CRM
    for (const [name, integration] of this.integrations) {
      if (integration.isConnected) {
        return name
      }
    }
    return null
  }

  private extractAverageAmount(priceRange: string): number {
    // Extract numbers from price range like "$1,500 - $3,000"
    const matches = priceRange.match(/\$?([\d,]+)/g)
    if (matches && matches.length >= 2) {
      const min = Number.parseInt(matches[0].replace(/[$,]/g, ""))
      const max = Number.parseInt(matches[1].replace(/[$,]/g, ""))
      return Math.round((min + max) / 2)
    }
    return 0
  }
}
