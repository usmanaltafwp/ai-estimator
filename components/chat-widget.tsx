"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, MessageCircle, X, Minimize2, Maximize2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { ConversationEngine, type ConversationResponse } from "@/lib/conversation-engine"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  options?: string[]
  estimate?: {
    service: string
    priceRange: string
    details: string[]
    factors?: string[]
    nextSteps?: string[]
  }
  callToAction?: {
    text: string
    action: string
  }
}

interface ChatWidgetProps {
  companyName?: string
  primaryColor?: string
  position?: "bottom-right" | "bottom-left"
  welcomeMessage?: string
  placeholder?: string
}

export function ChatWidget({
  companyName = "ServiceEstimator",
  primaryColor = "#6366f1",
  position = "bottom-right",
  welcomeMessage = "Hi! I'm your AI estimator assistant. I can help you get instant estimates for home services. What type of service do you need?",
  placeholder = "Type your message...",
}: ChatWidgetProps) {
  const [conversationEngine] = useState(() => new ConversationEngine())
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: welcomeMessage,
      timestamp: new Date(),
      options: ["Roofing", "HVAC", "Electrical", "Plumbing"],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (!isOpen && messages.length > 1) {
      setUnreadCount(messages.filter((m) => m.type === "bot").length - 1)
    } else {
      setUnreadCount(0)
    }
  }, [isOpen, messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(() => {
      const response = conversationEngine.processMessage(content)
      const botMessage = createBotMessage(response)
      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const createBotMessage = (response: ConversationResponse): Message => {
    return {
      id: Date.now().toString(),
      type: "bot",
      content: response.content,
      timestamp: new Date(),
      options: response.options,
      estimate: response.estimate
        ? {
            service: response.estimate.service,
            priceRange: response.estimate.priceRange,
            details: response.estimate.details,
            factors: response.estimate.factors,
            nextSteps: response.estimate.nextSteps,
          }
        : undefined,
      callToAction: response.callToAction,
    }
  }

  const handleOptionClick = (option: string) => {
    handleSendMessage(option)
  }

  const handleCallToAction = async (action: string) => {
    if (action === "schedule") {
      handleSendMessage("I'd like to schedule a consultation")

      // Create lead in CRM if estimate data exists
      const lastEstimate = messages.find((m) => m.estimate)
      if (lastEstimate?.estimate) {
        try {
          await fetch("/api/crm/create-lead", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              estimateData: lastEstimate.estimate,
              contactInfo: {
                firstName: "Website",
                lastName: "Visitor",
                customFields: {
                  lead_source: "Chat Widget",
                  company_name: companyName,
                },
              },
            }),
          })
        } catch (error) {
          console.error("Failed to create lead:", error)
        }
      }
    }
  }

  const positionClasses = {
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
  }

  if (!isOpen) {
    return (
      <div className={cn("fixed z-50", positionClasses[position])}>
        <Button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 relative"
          style={{ backgroundColor: primaryColor }}
        >
          <MessageCircle className="w-6 h-6 text-white" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 flex items-center justify-center text-xs"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </div>
    )
  }

  return (
    <div className={cn("fixed z-50", positionClasses[position])}>
      <Card className={cn("w-80 shadow-2xl transition-all duration-300", isMinimized ? "h-14" : "h-96")}>
        {/* Widget Header */}
        <div
          className="flex items-center justify-between p-3 rounded-t-lg text-white"
          style={{ backgroundColor: primaryColor }}
        >
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <p className="font-medium text-sm">{companyName}</p>
              <p className="text-xs opacity-90">AI Estimator</p>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              className="w-8 h-8 p-0 text-white hover:bg-white/20"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-8 h-8 p-0 text-white hover:bg-white/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 h-64">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn("flex gap-2", message.type === "user" ? "justify-end" : "justify-start")}
                >
                  {message.type === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Bot className="w-3 h-3 text-accent-foreground" />
                    </div>
                  )}

                  <div className={cn("max-w-[75%] space-y-2", message.type === "user" ? "items-end" : "items-start")}>
                    <div
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm",
                        message.type === "user" ? "text-white ml-auto" : "bg-muted text-muted-foreground",
                      )}
                      style={message.type === "user" ? { backgroundColor: primaryColor } : {}}
                    >
                      <p>{message.content}</p>
                    </div>

                    {message.estimate && (
                      <Card className="p-3 bg-accent/5 border-accent/20 text-xs">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium text-foreground text-xs">{message.estimate.service}</h4>
                            <Badge variant="secondary" className="text-xs font-bold">
                              {message.estimate.priceRange}
                            </Badge>
                          </div>
                          <div className="pt-1">
                            <Button
                              className="w-full text-xs h-7"
                              size="sm"
                              style={{ backgroundColor: primaryColor }}
                              onClick={() => message.callToAction && handleCallToAction(message.callToAction.action)}
                            >
                              {message.callToAction?.text || "Schedule Consultation"}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    )}

                    {message.options && (
                      <div className="flex flex-wrap gap-1">
                        {message.options.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleOptionClick(option)}
                            className="text-xs h-6 px-2"
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>

                  {message.type === "user" && (
                    <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-3 h-3 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3 h-3 text-accent-foreground" />
                  </div>
                  <div className="bg-muted rounded-lg px-3 py-2">
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce" />
                      <div
                        className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <div
                        className="w-1 h-1 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-border">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSendMessage(inputValue)
                }}
                className="flex gap-2"
              >
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={placeholder}
                  className="flex-1 text-sm h-8"
                  disabled={isTyping}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={isTyping || !inputValue.trim()}
                  className="h-8 w-8 p-0"
                  style={{ backgroundColor: primaryColor }}
                >
                  <Send className="w-3 h-3" />
                </Button>
              </form>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
