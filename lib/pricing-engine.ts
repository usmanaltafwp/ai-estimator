export interface PricingRule {
  id: string
  name: string
  serviceType: string
  projectType: string
  basePrice: {
    min: number
    max: number
    unit: string
  }
  modifiers: PricingModifier[]
  conditions?: PricingCondition[]
}

export interface PricingModifier {
  id: string
  name: string
  type: "multiplier" | "fixed_add" | "percentage"
  value: number
  condition: string
  description: string
}

export interface PricingCondition {
  field: string
  operator: "contains" | "equals" | "greater_than" | "less_than"
  value: string | number
}

export interface EstimateRequest {
  serviceType: string
  projectType: string
  projectDetails: Record<string, any>
  location?: {
    zipCode?: string
    region?: string
  }
  timeline?: string
  urgency?: "standard" | "urgent" | "emergency"
}

export interface DetailedEstimate {
  service: string
  basePrice: {
    min: number
    max: number
    unit: string
  }
  appliedModifiers: AppliedModifier[]
  finalPrice: {
    min: number
    max: number
  }
  breakdown: PriceBreakdown[]
  confidence: number
  validUntil: Date
  factors: string[]
  nextSteps: string[]
}

export interface AppliedModifier {
  name: string
  description: string
  impact: string
  adjustment: number
}

export interface PriceBreakdown {
  category: string
  description: string
  minCost: number
  maxCost: number
  unit?: string
}

// Comprehensive pricing rules database
const PRICING_RULES: PricingRule[] = [
  // Plumbing Leak Repair
  {
    id: "plumbing_leak_repair",
    name: "Leak Repair",
    serviceType: "plumbing",
    projectType: "leak repair",
    basePrice: { min: 150, max: 600, unit: "per repair" },
    modifiers: [
      {
        id: "access_difficult",
        name: "Difficult Access",
        type: "multiplier",
        value: 1.4,
        condition: "access_difficult",
        description: "Hard-to-reach pipes require additional time and specialized tools",
      },
      {
        id: "emergency_leak",
        name: "Emergency Service",
        type: "multiplier",
        value: 1.5,
        condition: "timeline_urgent",
        description: "Emergency leak repairs require immediate response",
      },
      {
        id: "multiple_leaks",
        name: "Multiple Leak Points",
        type: "multiplier",
        value: 1.3,
        condition: "multiple_issues",
        description: "Multiple leak locations increase repair complexity",
      },
    ],
  },

  // Drain Cleaning
  {
    id: "plumbing_drain_cleaning",
    name: "Drain Cleaning",
    serviceType: "plumbing",
    projectType: "drain cleaning",
    basePrice: { min: 100, max: 400, unit: "per service" },
    modifiers: [
      {
        id: "main_line_blockage",
        name: "Main Sewer Line",
        type: "multiplier",
        value: 1.8,
        condition: "main_line_issue",
        description: "Main sewer line blockages require specialized equipment",
      },
      {
        id: "tree_root_removal",
        name: "Tree Root Removal",
        type: "fixed_add",
        value: 200,
        condition: "tree_roots",
        description: "Tree root removal requires hydro-jetting or cutting",
      },
      {
        id: "camera_inspection",
        name: "Video Inspection",
        type: "fixed_add",
        value: 150,
        condition: "inspection_needed",
        description: "Camera inspection to locate blockage source",
      },
    ],
  },

  // Fixture Installation
  {
    id: "plumbing_fixture_installation",
    name: "Fixture Installation",
    serviceType: "plumbing",
    projectType: "fixture installation",
    basePrice: { min: 300, max: 1500, unit: "per fixture" },
    modifiers: [
      {
        id: "new_plumbing_lines",
        name: "New Plumbing Lines",
        type: "fixed_add",
        value: 400,
        condition: "new_lines_needed",
        description: "Installing new water and drain lines",
      },
      {
        id: "luxury_fixture",
        name: "High-End Fixture",
        type: "multiplier",
        value: 1.3,
        condition: "luxury_fixture",
        description: "Premium fixtures require specialized installation",
      },
      {
        id: "tile_work_needed",
        name: "Tile/Flooring Work",
        type: "fixed_add",
        value: 300,
        condition: "flooring_work",
        description: "Additional work for tile or flooring modifications",
      },
    ],
  },

  // Water Heater
  {
    id: "plumbing_water_heater",
    name: "Water Heater Service",
    serviceType: "plumbing",
    projectType: "water heater",
    basePrice: { min: 800, max: 2500, unit: "per unit" },
    modifiers: [
      {
        id: "tankless_installation",
        name: "Tankless Water Heater",
        type: "multiplier",
        value: 1.4,
        condition: "tankless_type",
        description: "Tankless units require specialized installation and venting",
      },
      {
        id: "gas_line_work",
        name: "Gas Line Installation",
        type: "fixed_add",
        value: 500,
        condition: "gas_line_needed",
        description: "New gas line installation for gas water heaters",
      },
      {
        id: "electrical_upgrade",
        name: "Electrical Upgrade",
        type: "fixed_add",
        value: 400,
        condition: "electrical_upgrade",
        description: "Electrical panel upgrade for high-capacity electric units",
      },
      {
        id: "permit_required",
        name: "Permits and Inspection",
        type: "fixed_add",
        value: 150,
        condition: "permits_required",
        description: "Required permits and inspections for water heater installation",
      },
    ],
  },

  // Pipe Replacement/Repiping
  {
    id: "plumbing_pipe_replacement",
    name: "Pipe Replacement",
    serviceType: "plumbing",
    projectType: "pipe replacement",
    basePrice: { min: 2000, max: 8000, unit: "per home" },
    modifiers: [
      {
        id: "whole_house_repipe",
        name: "Whole House Repiping",
        type: "multiplier",
        value: 1.8,
        condition: "whole_house",
        description: "Complete home repiping requires extensive work",
      },
      {
        id: "multi_story_home",
        name: "Multi-Story Home",
        type: "multiplier",
        value: 1.4,
        condition: "stories_multiple",
        description: "Multi-story homes require more complex piping work",
      },
      {
        id: "galvanized_replacement",
        name: "Galvanized Pipe Replacement",
        type: "multiplier",
        value: 1.2,
        condition: "galvanized_pipes",
        description: "Galvanized pipes require careful removal and disposal",
      },
      {
        id: "wall_repair",
        name: "Drywall Repair",
        type: "fixed_add",
        value: 800,
        condition: "wall_access",
        description: "Drywall repair and painting after pipe access",
      },
    ],
  },

  // Sewer Line Service
  {
    id: "plumbing_sewer_line",
    name: "Sewer Line Service",
    serviceType: "plumbing",
    projectType: "sewer line",
    basePrice: { min: 200, max: 1200, unit: "per service" },
    modifiers: [
      {
        id: "sewer_line_replacement",
        name: "Full Line Replacement",
        type: "multiplier",
        value: 3.0,
        condition: "line_replacement",
        description: "Complete sewer line replacement from house to street",
      },
      {
        id: "trenchless_repair",
        name: "Trenchless Repair",
        type: "multiplier",
        value: 1.6,
        condition: "trenchless_method",
        description: "Trenchless repair methods reduce excavation but require specialized equipment",
      },
      {
        id: "city_permit",
        name: "City Permits",
        type: "fixed_add",
        value: 300,
        condition: "city_permits",
        description: "City permits required for sewer line work",
      },
    ],
  },

  // Emergency Plumbing
  {
    id: "plumbing_emergency",
    name: "Emergency Plumbing Service",
    serviceType: "plumbing",
    projectType: "emergency service",
    basePrice: { min: 200, max: 800, unit: "per call" },
    modifiers: [
      {
        id: "after_hours",
        name: "After Hours Service",
        type: "multiplier",
        value: 1.5,
        condition: "after_hours",
        description: "Evening, weekend, and holiday emergency service",
      },
      {
        id: "water_damage_risk",
        name: "Water Damage Prevention",
        type: "fixed_add",
        value: 150,
        condition: "water_damage_risk",
        description: "Additional measures to prevent water damage",
      },
    ],
  },

  // Plumbing Inspection
  {
    id: "plumbing_inspection",
    name: "Plumbing Inspection",
    serviceType: "plumbing",
    projectType: "inspection",
    basePrice: { min: 100, max: 300, unit: "per inspection" },
    modifiers: [
      {
        id: "whole_house_inspection",
        name: "Whole House Inspection",
        type: "multiplier",
        value: 1.8,
        condition: "whole_house_inspection",
        description: "Complete plumbing system inspection",
      },
      {
        id: "camera_inspection",
        name: "Video Camera Inspection",
        type: "fixed_add",
        value: 200,
        condition: "camera_inspection",
        description: "Video camera inspection of drain and sewer lines",
      },
    ],
  },
]

// Regional pricing adjustments
const REGIONAL_MULTIPLIERS: Record<string, number> = {
  high_cost: 1.3, // CA, NY, WA major cities
  medium_cost: 1.1, // TX, FL, CO major cities
  standard_cost: 1.0, // Most areas
  low_cost: 0.85, // Rural areas, lower cost regions
}

export class PricingEngine {
  private rules: PricingRule[]
  private regionalMultipliers: Record<string, number>

  constructor() {
    this.rules = PRICING_RULES
    this.regionalMultipliers = REGIONAL_MULTIPLIERS
  }

  generateEstimate(request: EstimateRequest): DetailedEstimate {
    // Find matching pricing rule
    const rule = this.findMatchingRule(request.serviceType, request.projectType)
    if (!rule) {
      throw new Error(`No pricing rule found for ${request.serviceType} ${request.projectType}`)
    }

    // Start with base price
    let minPrice = rule.basePrice.min
    let maxPrice = rule.basePrice.max
    const appliedModifiers: AppliedModifier[] = []

    // Apply modifiers based on project details
    for (const modifier of rule.modifiers) {
      if (this.shouldApplyModifier(modifier, request)) {
        const adjustment = this.calculateModifierAdjustment(modifier, minPrice, maxPrice)

        appliedModifiers.push({
          name: modifier.name,
          description: modifier.description,
          impact: this.getModifierImpact(modifier),
          adjustment: adjustment.average,
        })

        minPrice = adjustment.newMin
        maxPrice = adjustment.newMax
      }
    }

    // Apply regional adjustments
    const regionalMultiplier = this.getRegionalMultiplier(request.location?.region)
    minPrice *= regionalMultiplier
    maxPrice *= regionalMultiplier

    if (regionalMultiplier !== 1.0) {
      appliedModifiers.push({
        name: "Regional Adjustment",
        description: "Pricing adjusted for local market conditions",
        impact: regionalMultiplier > 1 ? "increases" : "decreases",
        adjustment: (regionalMultiplier - 1) * 100,
      })
    }

    // Generate detailed breakdown
    const breakdown = this.generatePriceBreakdown(rule, request, minPrice, maxPrice)

    // Calculate confidence score
    const confidence = this.calculateConfidence(request, appliedModifiers.length)

    return {
      service: `${this.capitalizeFirst(request.serviceType)} ${this.capitalizeFirst(request.projectType)}`,
      basePrice: rule.basePrice,
      appliedModifiers,
      finalPrice: {
        min: Math.round(minPrice),
        max: Math.round(maxPrice),
      },
      breakdown,
      confidence,
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      factors: this.generatePricingFactors(rule, request),
      nextSteps: this.generateNextSteps(request),
    }
  }

  private findMatchingRule(serviceType: string, projectType: string): PricingRule | null {
    return (
      this.rules.find(
        (rule) => rule.serviceType === serviceType.toLowerCase() && rule.projectType === projectType.toLowerCase(),
      ) || null
    )
  }

  private shouldApplyModifier(modifier: PricingModifier, request: EstimateRequest): boolean {
    const condition = modifier.condition.toLowerCase()
    const details = request.projectDetails
    const timeline = request.timeline?.toLowerCase() || ""

    // Size conditions
    if (condition.includes("size") && condition.includes("large")) {
      return (
        details.size?.toLowerCase().includes("large") ||
        details.size?.toLowerCase().includes("big") ||
        details.area?.toLowerCase().includes("large")
      )
    }

    // Timeline conditions
    if (condition.includes("timeline_urgent") || condition.includes("emergency")) {
      return (
        request.urgency === "urgent" ||
        request.urgency === "emergency" ||
        timeline.includes("asap") ||
        timeline.includes("emergency")
      )
    }

    if (condition.includes("weekend")) {
      return timeline.includes("weekend") || timeline.includes("holiday")
    }

    // Material conditions
    if (condition.includes("materials_premium")) {
      return (
        details.materials?.toLowerCase().includes("premium") || details.materials?.toLowerCase().includes("high-end")
      )
    }

    // Complexity conditions
    if (condition.includes("complexity_high")) {
      return details.complexity?.toLowerCase().includes("complex") || details.design?.toLowerCase().includes("complex")
    }

    // Default conditions that might apply
    if (condition.includes("permits_required")) {
      return true // Most electrical/plumbing work requires permits
    }

    return false
  }

  private calculateModifierAdjustment(
    modifier: PricingModifier,
    currentMin: number,
    currentMax: number,
  ): { newMin: number; newMax: number; average: number } {
    let newMin = currentMin
    let newMax = currentMax

    switch (modifier.type) {
      case "multiplier":
        newMin *= modifier.value
        newMax *= modifier.value
        break
      case "fixed_add":
        newMin += modifier.value
        newMax += modifier.value
        break
      case "percentage":
        const percentageAdd = modifier.value / 100
        newMin *= 1 + percentageAdd
        newMax *= 1 + percentageAdd
        break
    }

    const average = (newMin + newMax) / 2 - (currentMin + currentMax) / 2
    return { newMin, newMax, average }
  }

  private getModifierImpact(modifier: PricingModifier): string {
    if (modifier.type === "multiplier") {
      return modifier.value > 1 ? "increases" : "decreases"
    }
    return modifier.value > 0 ? "increases" : "decreases"
  }

  private getRegionalMultiplier(region?: string): number {
    if (!region) return this.regionalMultipliers.standard_cost
    return this.regionalMultipliers[region.toLowerCase()] || this.regionalMultipliers.standard_cost
  }

  private generatePriceBreakdown(
    rule: PricingRule,
    request: EstimateRequest,
    totalMin: number,
    totalMax: number,
  ): PriceBreakdown[] {
    const breakdown: PriceBreakdown[] = []

    // Labor (typically 50-70% of total cost for plumbing)
    const laborMin = totalMin * 0.5
    const laborMax = totalMax * 0.7
    breakdown.push({
      category: "Labor",
      description: "Licensed plumber service and installation",
      minCost: Math.round(laborMin),
      maxCost: Math.round(laborMax),
    })

    // Materials (typically 25-40% of total cost)
    const materialsMin = totalMin * 0.25
    const materialsMax = totalMax * 0.4
    breakdown.push({
      category: "Materials & Parts",
      description: "Quality pipes, fittings, and fixtures",
      minCost: Math.round(materialsMin),
      maxCost: Math.round(materialsMax),
    })

    // Permits and fees (always applicable for plumbing)
    breakdown.push({
      category: "Permits & Fees",
      description: "Required permits and inspections",
      minCost: 100,
      maxCost: 300,
    })

    // Equipment and disposal (for larger jobs)
    if (request.projectType === "pipe replacement" || request.projectType === "sewer line") {
      breakdown.push({
        category: "Equipment & Disposal",
        description: "Specialized equipment and waste disposal",
        minCost: 150,
        maxCost: 400,
      })
    }

    return breakdown
  }

  private calculateConfidence(request: EstimateRequest, modifiersApplied: number): number {
    let confidence = 85 // Base confidence

    // More details provided = higher confidence
    const detailsCount = Object.keys(request.projectDetails).length
    confidence += Math.min(detailsCount * 2, 10)

    // More modifiers applied = slightly lower confidence (more variables)
    confidence -= modifiersApplied * 2

    // Location info helps confidence
    if (request.location?.zipCode) confidence += 5

    return Math.max(70, Math.min(95, confidence))
  }

  private generatePricingFactors(rule: PricingRule, request: EstimateRequest): string[] {
    const factors = [
      "Final price depends on specific plumbing conditions found on-site",
      "Additional issues discovered during service may affect total cost",
      "All work performed by licensed, insured plumbing professionals",
      "Permits and inspections included where required by local codes",
    ]

    if (request.projectType === "leak repair") {
      factors.push("Hidden damage behind walls may require additional repair work")
    }

    if (request.projectType === "pipe replacement") {
      factors.push("Drywall repair and repainting included for wall access points")
    }

    if (request.projectType === "sewer line") {
      factors.push("City permits and street access coordination included")
    }

    if (request.urgency === "emergency") {
      factors.push("Emergency service rates apply for after-hours calls")
    }

    return factors
  }

  private generateNextSteps(request: EstimateRequest): string[] {
    const steps = [
      "Schedule free on-site plumbing assessment",
      "Receive detailed written estimate with warranty information",
      "Review timeline and scheduling options that work for you",
    ]

    if (request.urgency === "emergency") {
      steps.unshift("Emergency plumber dispatched within 1 hour")
    } else {
      steps.push("Book your plumbing service appointment")
    }

    return steps
  }

  private capitalizeFirst(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  // Admin methods for managing pricing rules
  addPricingRule(rule: PricingRule): void {
    this.rules.push(rule)
  }

  updatePricingRule(ruleId: string, updates: Partial<PricingRule>): boolean {
    const index = this.rules.findIndex((rule) => rule.id === ruleId)
    if (index === -1) return false

    this.rules[index] = { ...this.rules[index], ...updates }
    return true
  }

  deletePricingRule(ruleId: string): boolean {
    const index = this.rules.findIndex((rule) => rule.id === ruleId)
    if (index === -1) return false

    this.rules.splice(index, 1)
    return true
  }

  getAllRules(): PricingRule[] {
    return [...this.rules]
  }

  getRulesByService(serviceType: string): PricingRule[] {
    return this.rules.filter((rule) => rule.serviceType === serviceType.toLowerCase())
  }
}
