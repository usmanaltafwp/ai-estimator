"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { PricingEngine, type PricingRule } from "@/lib/pricing-engine"
import { Settings, Plus, Edit, Trash2, DollarSign, Users, MessageSquare, BarChart3 } from "lucide-react"

interface AdminStats {
  totalConversations: number
  estimatesGenerated: number
  conversionRate: number
  averageEstimate: number
}

export function AdminDashboard() {
  const [pricingEngine] = useState(() => new PricingEngine())
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([])
  const [selectedService, setSelectedService] = useState<string>("all")
  const [isAddRuleOpen, setIsAddRuleOpen] = useState(false)
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null)
  const [stats, setStats] = useState<AdminStats>({
    totalConversations: 247,
    estimatesGenerated: 189,
    conversionRate: 23.5,
    averageEstimate: 2850,
  })

  useEffect(() => {
    loadPricingRules()
  }, [])

  const loadPricingRules = () => {
    const rules = pricingEngine.getAllRules()
    setPricingRules(rules)
  }

  const handleDeleteRule = (ruleId: string) => {
    if (confirm("Are you sure you want to delete this pricing rule?")) {
      pricingEngine.deletePricingRule(ruleId)
      loadPricingRules()
    }
  }

  const filteredRules =
    selectedService === "all" ? pricingRules : pricingRules.filter((rule) => rule.serviceType === selectedService)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your AI estimator tool settings and pricing</p>
        </div>
        <Button>
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="pricing">Pricing Rules</TabsTrigger>
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Conversations</CardTitle>
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalConversations}</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Estimates Generated</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.estimatesGenerated}</div>
                <p className="text-xs text-muted-foreground">+8% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.conversionRate}%</div>
                <p className="text-xs text-muted-foreground">+2.1% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average Estimate</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${stats.averageEstimate.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+5.2% from last month</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest conversations and estimates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">HVAC Repair Estimate</p>
                    <p className="text-sm text-muted-foreground">2 minutes ago</p>
                  </div>
                  <Badge variant="secondary">$450 - $800</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Roof Replacement Quote</p>
                    <p className="text-sm text-muted-foreground">15 minutes ago</p>
                  </div>
                  <Badge variant="secondary">$12,000 - $18,500</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Electrical Panel Upgrade</p>
                    <p className="text-sm text-muted-foreground">1 hour ago</p>
                  </div>
                  <Badge variant="secondary">$1,400 - $2,200</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Service Distribution</CardTitle>
                <CardDescription>Breakdown of estimate requests by service type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">HVAC</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-3/5 h-2 bg-accent rounded-full"></div>
                    </div>
                    <span className="text-sm text-muted-foreground">35%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Roofing</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-1/2 h-2 bg-secondary rounded-full"></div>
                    </div>
                    <span className="text-sm text-muted-foreground">28%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Electrical</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-2/5 h-2 bg-primary rounded-full"></div>
                    </div>
                    <span className="text-sm text-muted-foreground">22%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Plumbing</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-muted rounded-full">
                      <div className="w-1/4 h-2 bg-chart-1 rounded-full"></div>
                    </div>
                    <span className="text-sm text-muted-foreground">15%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="pricing" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Pricing Rules</h2>
              <p className="text-muted-foreground">Manage pricing rules and modifiers for accurate estimates</p>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Services</SelectItem>
                  <SelectItem value="roofing">Roofing</SelectItem>
                  <SelectItem value="hvac">HVAC</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="plumbing">Plumbing</SelectItem>
                </SelectContent>
              </Select>
              <Dialog open={isAddRuleOpen} onOpenChange={setIsAddRuleOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Rule
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Pricing Rule</DialogTitle>
                    <DialogDescription>Create a new pricing rule for service estimates</DialogDescription>
                  </DialogHeader>
                  <PricingRuleForm
                    onSave={(rule) => {
                      pricingEngine.addPricingRule(rule)
                      loadPricingRules()
                      setIsAddRuleOpen(false)
                    }}
                    onCancel={() => setIsAddRuleOpen(false)}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="grid gap-4">
            {filteredRules.map((rule) => (
              <Card key={rule.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{rule.name}</CardTitle>
                      <CardDescription>
                        {rule.serviceType.charAt(0).toUpperCase() + rule.serviceType.slice(1)} • {rule.projectType}
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">
                        ${rule.basePrice.min.toLocaleString()} - ${rule.basePrice.max.toLocaleString()}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => setEditingRule(rule)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteRule(rule.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Base Price: ${rule.basePrice.min.toLocaleString()} - ${rule.basePrice.max.toLocaleString()}{" "}
                      {rule.basePrice.unit}
                    </p>
                    {rule.modifiers.length > 0 && (
                      <div>
                        <p className="text-sm font-medium mb-2">Modifiers:</p>
                        <div className="flex flex-wrap gap-2">
                          {rule.modifiers.map((modifier) => (
                            <Badge key={modifier.id} variant="secondary" className="text-xs">
                              {modifier.name} (
                              {modifier.type === "multiplier"
                                ? `×${modifier.value}`
                                : modifier.type === "fixed_add"
                                  ? `+$${modifier.value}`
                                  : `+${modifier.value}%`}
                              )
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="conversations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Conversations</CardTitle>
              <CardDescription>Monitor and analyze customer interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">HVAC Installation Inquiry</p>
                    <p className="text-sm text-muted-foreground">Started 2 hours ago • Estimate provided</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge>Completed</Badge>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Roof Repair Quote</p>
                    <p className="text-sm text-muted-foreground">Started 4 hours ago • In progress</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">In Progress</Badge>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Electrical Panel Upgrade</p>
                    <p className="text-sm text-muted-foreground">Started yesterday • Consultation scheduled</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">Scheduled</Badge>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>CRM Integrations</CardTitle>
              <CardDescription>Connect with your existing business tools</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <CRMIntegrationCard
                name="HubSpot"
                description="Customer relationship management"
                icon="HS"
                integrationKey="hubspot"
              />
              <CRMIntegrationCard
                name="GoHighLevel"
                description="All-in-one marketing platform"
                icon="GHL"
                integrationKey="gohighlevel"
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {editingRule && (
        <Dialog open={!!editingRule} onOpenChange={() => setEditingRule(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit Pricing Rule</DialogTitle>
              <DialogDescription>Update the pricing rule configuration</DialogDescription>
            </DialogHeader>
            <PricingRuleForm
              rule={editingRule}
              onSave={(rule) => {
                pricingEngine.updatePricingRule(rule.id, rule)
                loadPricingRules()
                setEditingRule(null)
              }}
              onCancel={() => setEditingRule(null)}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

interface PricingRuleFormProps {
  rule?: PricingRule
  onSave: (rule: PricingRule) => void
  onCancel: () => void
}

function PricingRuleForm({ rule, onSave, onCancel }: PricingRuleFormProps) {
  const [formData, setFormData] = useState<Partial<PricingRule>>({
    id: rule?.id || `rule_${Date.now()}`,
    name: rule?.name || "",
    serviceType: rule?.serviceType || "",
    projectType: rule?.projectType || "",
    basePrice: rule?.basePrice || { min: 0, max: 0, unit: "" },
    modifiers: rule?.modifiers || [],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.serviceType && formData.projectType && formData.basePrice) {
      onSave(formData as PricingRule)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Rule Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Basic HVAC Repair"
          />
        </div>
        <div>
          <Label htmlFor="serviceType">Service Type</Label>
          <Select
            value={formData.serviceType}
            onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="roofing">Roofing</SelectItem>
              <SelectItem value="hvac">HVAC</SelectItem>
              <SelectItem value="electrical">Electrical</SelectItem>
              <SelectItem value="plumbing">Plumbing</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="projectType">Project Type</Label>
          <Input
            id="projectType"
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            placeholder="e.g., repair, installation"
          />
        </div>
        <div>
          <Label htmlFor="minPrice">Min Price ($)</Label>
          <Input
            id="minPrice"
            type="number"
            value={formData.basePrice?.min || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                basePrice: { ...formData.basePrice!, min: Number.parseInt(e.target.value) || 0 },
              })
            }
          />
        </div>
        <div>
          <Label htmlFor="maxPrice">Max Price ($)</Label>
          <Input
            id="maxPrice"
            type="number"
            value={formData.basePrice?.max || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                basePrice: { ...formData.basePrice!, max: Number.parseInt(e.target.value) || 0 },
              })
            }
          />
        </div>
      </div>

      <div>
        <Label htmlFor="unit">Unit</Label>
        <Input
          id="unit"
          value={formData.basePrice?.unit || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              basePrice: { ...formData.basePrice!, unit: e.target.value },
            })
          }
          placeholder="e.g., per repair, per installation"
        />
      </div>

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{rule ? "Update Rule" : "Create Rule"}</Button>
      </div>
    </form>
  )
}

interface CRMIntegrationCardProps {
  name: string
  description: string
  icon: string
  integrationKey: string
}

function CRMIntegrationCard({ name, description, icon, integrationKey }: CRMIntegrationCardProps) {
  return (
    <div className="flex items-center justify-between p-4 border rounded-lg">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">{icon}</span>
        </div>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <Button variant="outline">Connect</Button>
    </div>
  )
}
