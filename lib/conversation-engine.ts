export interface ConversationState {
  currentStep: string
  serviceType?: string
  projectDetails: Record<string, any>
  userInfo: Record<string, any>
  estimateData?: EstimateData
}

export interface EstimateData {
  service: string
  priceRange: string
  details: string[]
  factors: string[]
  nextSteps: string[]
}

export interface ConversationFlow {
  id: string
  trigger: (input: string, state: ConversationState) => boolean
  response: (input: string, state: ConversationState) => ConversationResponse
  nextStep?: string
  updateState?: (input: string, state: ConversationState) => Partial<ConversationState>
}

export interface ConversationResponse {
  content: string
  options?: string[]
  estimate?: EstimateData
  requiresInput?: boolean
  callToAction?: {
    text: string
    action: string
  }
}

// Service-specific pricing data
const PRICING_DATA = {
  plumbing: {
    repair: { min: 150, max: 600, unit: "per repair" },
    installation: { min: 300, max: 1500, unit: "per fixture" },
    drain: { min: 100, max: 400, unit: "per service" },
    repiping: { min: 2000, max: 8000, unit: "per home" },
    waterHeater: { min: 800, max: 2500, unit: "per unit" },
    sewer: { min: 200, max: 1200, unit: "per service" },
    emergency: { min: 200, max: 800, unit: "per call" },
    inspection: { min: 100, max: 300, unit: "per inspection" },
  },
}

// Comprehensive service-specific information requirements
const SERVICE_INFO_REQUIREMENTS = {
  plumbing: {
    required: ["homeAge", "zipCode", "pipeType", "homeSize", "waterPressure"],
    questions: {
      homeAge: "How old is your home? This helps me understand your plumbing system.",
      zipCode: "What's your zip code? (For local codes and water conditions)",
      pipeType: "What type of pipes does your home have, if you know?",
      homeSize: "How many bathrooms and kitchens are in your home?",
      waterPressure: "Have you noticed any water pressure issues?",
    },
    options: {
      pipeType: ["Copper", "PVC", "Galvanized Steel", "PEX", "Cast Iron", "Not Sure"],
      homeAge: ["Built after 2000", "1990-2000", "1970-1990", "1950-1970", "Before 1950", "Not sure"],
      homeSize: ["1 bathroom", "2 bathrooms", "3+ bathrooms", "Multiple kitchens too"],
      waterPressure: ["Yes, low pressure", "Yes, high pressure", "No issues", "Not sure"],
    },
  },
}

const PLUMBING_SERVICES = {
  repairs: ["Leaky faucet", "Running toilet", "Pipe leak", "Water heater repair", "Sewer line clog"],
  installations: [
    "Water heater (tank or tankless)",
    "Sink / Faucet / Toilet / Shower / Bathtub",
    "Dishwasher / Washing machine",
    "Water filtration system",
    "Sprinkler system",
  ],
  maintenance: ["Plumbing inspection", "Drain cleaning", "Pipe flushing", "Sewer camera inspection"],
  emergency: ["Burst pipe", "Clogged main sewer line", "Major leak"],
}

const CONVERSATION_FLOWS: ConversationFlow[] = [
  // Initial greeting and name collection
  {
    id: "greeting",
    trigger: (input, state) => state.currentStep === "initial",
    response: (input, state) => ({
      content:
        "Hi there! 👋 I'm your AI plumbing assistant. I can give you a quick estimate in under 30 seconds. What's your first name?",
      requiresInput: true,
    }),
    updateState: (input, state) => ({
      currentStep: "collect_name",
    }),
  },

  // Collect first name
  {
    id: "collect_name",
    trigger: (input, state) => state.currentStep === "collect_name",
    response: (input, state) => ({
      content: `Nice to meet you, ${input}! What's your ZIP code? This helps me give you accurate local pricing.`,
      requiresInput: true,
    }),
    updateState: (input, state) => ({
      userInfo: { ...state.userInfo, firstName: input },
      currentStep: "collect_zip",
    }),
  },

  // Collect ZIP code
  {
    id: "collect_zip",
    trigger: (input, state) => state.currentStep === "collect_zip",
    response: (input, state) => ({
      content: `Perfect! Now, what type of plumbing service do you need?`,
      options: ["Repair", "Installation", "Maintenance", "Emergency"],
      requiresInput: false,
    }),
    updateState: (input, state) => ({
      userInfo: { ...state.userInfo, zipCode: input },
      currentStep: "service_type",
    }),
  },

  // Service type selection
  {
    id: "service_type",
    trigger: (input, state) => state.currentStep === "service_type",
    response: (input, state) => {
      const serviceType = input.toLowerCase()
      let options: string[] = []

      if (serviceType === "repair") {
        options = PLUMBING_SERVICES.repairs
      } else if (serviceType === "installation") {
        options = PLUMBING_SERVICES.installations
      } else if (serviceType === "maintenance") {
        options = PLUMBING_SERVICES.maintenance
      } else if (serviceType === "emergency") {
        options = PLUMBING_SERVICES.emergency
      }

      return {
        content: `Got it! What specific ${serviceType} do you need?`,
        options,
        requiresInput: false,
      }
    },
    updateState: (input, state) => ({
      serviceType: input.toLowerCase(),
      currentStep: "specific_issue",
    }),
  },

  // Specific issue selection
  {
    id: "specific_issue",
    trigger: (input, state) => state.currentStep === "specific_issue",
    response: (input, state) => ({
      content: "Where is this located in your home?",
      options: ["Kitchen", "Bathroom", "Basement", "Outdoors", "Other"],
      requiresInput: false,
    }),
    updateState: (input, state) => ({
      projectDetails: { ...state.projectDetails, specificIssue: input },
      currentStep: "location",
    }),
  },

  // Location selection
  {
    id: "location",
    trigger: (input, state) => state.currentStep === "location",
    response: (input, state) => ({
      content: "When do you need this work done?",
      options: ["ASAP", "Today", "This Week", "Flexible"],
      requiresInput: false,
    }),
    updateState: (input, state) => ({
      projectDetails: { ...state.projectDetails, location: input },
      currentStep: "urgency",
    }),
  },

  // Urgency selection
  {
    id: "urgency",
    trigger: (input, state) => state.currentStep === "urgency",
    response: (input, state) => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768

      if (isMobile) {
        return {
          content: "What's your phone number so we can text you the estimate details?",
          requiresInput: true,
        }
      } else {
        return {
          content: "What's your email so we can send you the estimate details?",
          requiresInput: true,
        }
      }
    },
    updateState: (input, state) => ({
      projectDetails: { ...state.projectDetails, urgency: input },
      currentStep: "collect_contact",
    }),
  },

  {
    id: "collect_contact",
    trigger: (input, state) => state.currentStep === "collect_contact",
    response: (input, state) => {
      const firstName = state.userInfo.firstName
      const zipCode = state.userInfo.zipCode
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768
      const contactMethod = input.includes("@") ? "email" : "text"

      if (isMobile) {
        return {
          content: `Great! We've texted your estimate to ${input}. Based on your ZIP code (${zipCode}), we can schedule a licensed plumber to your location within the next hour. Check your messages for the detailed pricing.`,
          options: ["Schedule for today", "Schedule for later", "I have questions"],
          requiresInput: false,
        }
      } else {
        return {
          content: `Excellent! We've sent your estimate to ${input}. Based on your ZIP code (${zipCode}), we can schedule a licensed plumber to your location within the next hour. Check your email for the detailed pricing.`,
          options: ["Schedule for today", "Schedule for later", "I have questions"],
          requiresInput: false,
        }
      }
    },
    updateState: (input, state) => ({
      userInfo: {
        ...state.userInfo,
        contact: input,
        contactMethod: input.includes("@") ? "email" : "phone",
      },
      currentStep: "scheduling",
      estimateData: generateQuickEstimate(state.serviceType!, state.projectDetails),
    }),
  },

  {
    id: "scheduling",
    trigger: (input, state) => state.currentStep === "scheduling",
    response: (input, state) => {
      const firstName = state.userInfo.firstName

      if (input.toLowerCase().includes("today")) {
        return {
          content: `Excellent, ${firstName}! I'm connecting you with our dispatch team to schedule your same-day service. You'll receive a confirmation call within 10 minutes with your plumber's arrival time.`,
          callToAction: {
            text: "Confirm my appointment",
            action: "confirm_appointment",
          },
        }
      } else if (input.toLowerCase().includes("later")) {
        return {
          content: `No problem, ${firstName}! Our scheduling team will call you within the hour to find a convenient time that works for you. Your estimate details are on the way!`,
          callToAction: {
            text: "I'll wait for the call",
            action: "schedule_later",
          },
        }
      } else {
        return {
          content: `I'm here to help, ${firstName}! What questions do you have about the service or scheduling?`,
          requiresInput: true,
        }
      }
    },
    updateState: (input, state) => ({
      projectDetails: { ...state.projectDetails, schedulingPreference: input },
      currentStep: "completed",
    }),
  },
]

// Helper functions
function detectService(input: string): string {
  return "plumbing"
}

function getServiceOptions(service: string): string[] {
  return [
    "Leak Repair",
    "Drain Cleaning",
    "Fixture Installation",
    "Water Heater",
    "Pipe Replacement",
    "Sewer Line",
    "Emergency Service",
    "Inspection",
  ]
}

import { PricingEngine, type EstimateRequest } from "./pricing-engine"

function generateEstimate(serviceType: string, projectDetails: Record<string, any>): EstimateData {
  const pricingEngine = new PricingEngine()

  const estimateRequest: EstimateRequest = {
    serviceType: serviceType.toLowerCase(),
    projectType: projectDetails.type?.toLowerCase() || "repair",
    projectDetails: {
      ...projectDetails,
      homeSize: projectDetails.homeSize,
      zipCode: projectDetails.zipCode,
      homeAge: projectDetails.homeAge,
      pipeType: projectDetails.pipeType,
      waterPressure: projectDetails.waterPressure,
    },
    timeline: projectDetails.timeline,
    urgency: projectDetails.timeline?.toLowerCase().includes("asap") ? "urgent" : "standard",
  }

  try {
    const detailedEstimate = pricingEngine.generateEstimate(estimateRequest)

    return {
      service: detailedEstimate.service,
      priceRange: `$${detailedEstimate.finalPrice.min.toLocaleString()} - $${detailedEstimate.finalPrice.max.toLocaleString()}`,
      details: [
        `Service type: ${projectDetails.type || "Standard service"}`,
        `Home details: ${getHomeDetailsString(projectDetails)}`,
        `Timeline: ${projectDetails.timeline || "Standard scheduling"}`,
        `Location: ${projectDetails.zipCode || "Local area"}`,
        `Confidence: ${detailedEstimate.confidence}%`,
        ...detailedEstimate.breakdown.map(
          (item) => `${item.category}: $${item.minCost.toLocaleString()} - $${item.maxCost.toLocaleString()}`,
        ),
      ],
      factors: detailedEstimate.factors,
      nextSteps: detailedEstimate.nextSteps,
    }
  } catch (error) {
    return generateSimpleEstimate(serviceType, projectDetails)
  }
}

function generateSimpleEstimate(serviceType: string, projectDetails: Record<string, any>): EstimateData {
  const service = serviceType.toLowerCase()
  const projectType = projectDetails.type?.toLowerCase() || "repair"

  // Get base pricing
  const pricing = PRICING_DATA[service as keyof typeof PRICING_DATA]
  const basePrice = pricing?.[projectType as keyof typeof pricing] ||
    pricing?.repair || { min: 200, max: 800, unit: "per service" }

  // Apply modifiers based on project details
  let minPrice = basePrice.min
  let maxPrice = basePrice.max

  // Size modifiers
  if (projectDetails.size?.toLowerCase().includes("large") || projectDetails.size?.toLowerCase().includes("big")) {
    minPrice *= 1.5
    maxPrice *= 2
  } else if (projectDetails.size?.toLowerCase().includes("small")) {
    minPrice *= 0.7
    maxPrice *= 0.8
  }

  // Timeline modifiers
  if (
    projectDetails.timeline?.toLowerCase().includes("asap") ||
    projectDetails.timeline?.toLowerCase().includes("emergency")
  ) {
    minPrice *= 1.2
    maxPrice *= 1.3
  }

  return {
    service: `${serviceType.charAt(0).toUpperCase() + serviceType.slice(1)} ${projectDetails.type || "Service"}`,
    priceRange: `$${Math.round(minPrice).toLocaleString()} - $${Math.round(maxPrice).toLocaleString()}`,
    details: [
      `Service type: ${projectDetails.type || "Standard service"}`,
      `Timeline: ${projectDetails.timeline || "Standard scheduling"}`,
      "Includes materials and labor",
      "Licensed and insured plumber",
      "Free consultation included",
    ],
    factors: [
      "Exact price depends on specific conditions",
      "Additional issues may affect total cost",
      "All work comes with warranty",
    ],
    nextSteps: ["Schedule free consultation", "Get detailed written estimate", "Book your service"],
  }
}

function generateQuickEstimate(serviceType: string, projectDetails: Record<string, any>): EstimateData {
  const issue = projectDetails.specificIssue?.toLowerCase() || ""
  const urgency = projectDetails.urgency?.toLowerCase() || ""

  let service = "Plumbing Service"

  // Quick pricing based on service type and specific issue
  if (serviceType === "repair") {
    if (issue.includes("faucet")) {
      service = "Faucet Repair"
    } else if (issue.includes("toilet")) {
      service = "Toilet Repair"
    } else if (issue.includes("pipe leak")) {
      service = "Pipe Leak Repair"
    } else if (issue.includes("water heater")) {
      service = "Water Heater Repair"
    } else if (issue.includes("sewer")) {
      service = "Sewer Line Repair"
    }
  } else if (serviceType === "installation") {
    if (issue.includes("water heater")) {
      service = "Water Heater Installation"
    } else if (issue.includes("sink") || issue.includes("faucet")) {
      service = "Fixture Installation"
    } else if (issue.includes("toilet")) {
      service = "Toilet Installation"
    } else if (issue.includes("shower") || issue.includes("bathtub")) {
      service = "Bathroom Installation"
    }
  } else if (serviceType === "maintenance") {
    if (issue.includes("inspection")) {
      service = "Plumbing Inspection"
    } else if (issue.includes("drain cleaning")) {
      service = "Drain Cleaning"
    } else if (issue.includes("camera")) {
      service = "Sewer Camera Inspection"
    }
  } else if (serviceType === "emergency") {
    service = "Emergency Plumbing"
    if (issue.includes("burst pipe")) {
      service = "Emergency Pipe Repair"
    }
  }

  // Urgency modifier
  if (urgency === "asap" || urgency === "today") {
    // No price modification needed for quick estimate
  }

  return {
    service,
    priceRange: "Estimate will be provided via email/text",
    details: [
      `${service} in ${projectDetails.location || "your home"}`,
      `Timeline: ${projectDetails.urgency || "Standard scheduling"}`,
      "Licensed and insured plumber available",
      "Free consultation included",
      "Detailed pricing sent separately",
    ],
    factors: [
      "Exact price depends on specific conditions",
      "All work comes with warranty",
      "Same-day service available in your area",
    ],
    nextSteps: ["Receive detailed estimate", "Schedule consultation", "Book your service"],
  }
}

// Helper function to format home details
function getHomeDetailsString(projectDetails: Record<string, any>): string {
  const details = []
  if (projectDetails.homeSize) details.push(`${projectDetails.homeSize} sq ft`)
  if (projectDetails.stories) details.push(projectDetails.stories)
  if (projectDetails.roofType) details.push(projectDetails.roofType)
  if (projectDetails.systemType) details.push(projectDetails.systemType)
  if (projectDetails.homeAge) details.push(`Built ${projectDetails.homeAge}`)
  if (projectDetails.pipeType) details.push(projectDetails.pipeType)
  if (projectDetails.waterPressure) details.push(projectDetails.waterPressure)
  return details.join(", ") || "Standard home"
}

// Main conversation engine class
export class ConversationEngine {
  private state: ConversationState

  constructor() {
    this.state = {
      currentStep: "initial",
      projectDetails: {},
      userInfo: {},
    }
  }

  processMessage(input: string): ConversationResponse {
    // Find matching conversation flow
    const flow = CONVERSATION_FLOWS.find((f) => f.trigger(input, this.state))

    if (flow) {
      // Update state if needed
      if (flow.updateState) {
        const stateUpdate = flow.updateState(input, this.state)
        this.state = { ...this.state, ...stateUpdate }
      }

      // Generate response
      return flow.response(input, this.state)
    }

    // Default fallback response
    return this.getDefaultResponse(input)
  }

  private getDefaultResponse(input: string): ConversationResponse {
    if (input.toLowerCase().includes("help")) {
      return {
        content:
          "I'm here to help you get estimates for plumbing services! I can assist with leak repair, drain cleaning, fixture installation, water heater, pipe replacement, sewer line, emergency service, and inspections. What type of service do you need?",
        options: [
          "Leak Repair",
          "Drain Cleaning",
          "Fixture Installation",
          "Water Heater",
          "Pipe Replacement",
          "Sewer Line",
          "Emergency Service",
          "Inspection",
        ],
      }
    }

    if (input.toLowerCase().includes("price") || input.toLowerCase().includes("cost")) {
      return {
        content:
          "I'd be happy to provide pricing information! First, let me know what type of plumbing service you're looking for:",
        options: [
          "Leak Repair",
          "Drain Cleaning",
          "Fixture Installation",
          "Water Heater",
          "Pipe Replacement",
          "Sewer Line",
          "Emergency Service",
          "Inspection",
        ],
      }
    }

    return {
      content: "I'd be happy to help you with your plumbing needs! What type of project are you planning?",
      options: [
        "Leak Repair",
        "Drain Cleaning",
        "Fixture Installation",
        "Water Heater",
        "Pipe Replacement",
        "Sewer Line",
        "Emergency Service",
        "Inspection",
      ],
    }
  }

  getState(): ConversationState {
    return { ...this.state }
  }

  resetConversation(): void {
    this.state = {
      currentStep: "initial",
      projectDetails: {},
      userInfo: {},
    }
  }
}
