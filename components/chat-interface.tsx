"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, User, Droplets } from "lucide-react"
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

export function ChatInterface() {
  const [conversationEngine] = useState(() => new ConversationEngine())
  const [userInfo, setUserInfo] = useState<{ name?: string; email?: string; phone?: string }>({})
  const [showContactForm, setShowContactForm] = useState(false)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content:
        "👋 Hi! I'm your plumbing estimator assistant. I'll help you get an instant, accurate estimate for your plumbing project in just a few quick questions. What plumbing issue can I help you with today?",
      timestamp: new Date(),
      options: [
        "🚰 Leak Repair",
        "🔧 Drain Cleaning",
        "🛁 Fixture Installation",
        "🔥 Water Heater",
        "🚿 Pipe Replacement",
        "🚽 Sewer Line",
        "🚨 Emergency Service",
        "🔍 Inspection",
      ],
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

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

      if (response.estimate && !userInfo.name) {
        const contactMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: "bot",
          content:
            "Perfect! I've got your plumbing estimate ready. Just in case we get disconnected, could you quickly share your name and best contact info? This way I can send you the details and our licensed plumber can follow up if needed.",
          timestamp: new Date(),
        }

        const botMessage = createBotMessage(response)
        setMessages((prev) => [...prev, botMessage, contactMessage])
        setShowContactForm(true)
      } else {
        const botMessage = createBotMessage(response)
        setMessages((prev) => [...prev, botMessage])
      }

      setIsTyping(false)
    }, 1200) // Faster response time for better UX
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

  const handleCallToAction = (action: string) => {
    if (action === "schedule") {
      handleSendMessage("I'd like to schedule a consultation")
    }
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const formData = new FormData(form)

    const contactInfo = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
    }

    setUserInfo(contactInfo)
    setShowContactForm(false)

    const confirmMessage: Message = {
      id: Date.now().toString(),
      type: "bot",
      content: `Thanks ${contactInfo.name}! I've got your info. Your plumbing estimate is ready above, and I'll make sure our licensed plumber has everything they need to help you. Any other questions about your plumbing project?`,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, confirmMessage])
  }

  return (
    <Card className="w-full max-w-4xl mx-auto h-[600px] flex flex-col">
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
            <Droplets className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="font-medium text-card-foreground">AI Plumbing Estimator</span>
            <p className="text-xs text-muted-foreground">Get instant plumbing estimates • Licensed professionals</p>
          </div>
          <Badge variant="secondary" className="ml-auto bg-green-100 text-green-700">
            ● Online
          </Badge>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={cn("flex gap-3", message.type === "user" ? "justify-end" : "justify-start")}>
            {message.type === "bot" && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Droplets className="w-4 h-4 text-white" />
              </div>
            )}

            <div className={cn("max-w-[85%] space-y-2", message.type === "user" ? "items-end" : "items-start")}>
              <div
                className={cn(
                  "rounded-2xl px-4 py-3", // More modern rounded corners
                  message.type === "user"
                    ? "bg-blue-600 text-white ml-auto shadow-sm"
                    : "bg-gray-50 text-gray-800 border border-gray-100",
                )}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
              </div>

              {message.estimate && (
                <Card className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200 shadow-sm">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900 text-lg">{message.estimate.service} Estimate</h4>
                      <Badge variant="secondary" className="text-xl font-bold bg-blue-100 text-blue-700 px-3 py-1">
                        {message.estimate.priceRange}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h5 className="text-sm font-medium text-gray-700 mb-2">What's included:</h5>
                        <ul className="space-y-1.5 text-sm text-gray-600">
                          {message.estimate.details.map((detail, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {message.estimate.factors && (
                        <div>
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Pricing factors:</h5>
                          <ul className="space-y-1.5 text-sm text-gray-600">
                            {message.estimate.factors.map((factor, index) => (
                              <li key={index} className="flex items-start space-x-2">
                                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0" />
                                <span>{factor}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      {message.callToAction ? (
                        <Button
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5"
                          onClick={() => handleCallToAction(message.callToAction!.action)}
                        >
                          {message.callToAction.text}
                        </Button>
                      ) : (
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5">
                          Get Free Plumbing Consultation
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              )}

              {message.options && (
                <div className="flex flex-wrap gap-2">
                  {message.options.map((option, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleOptionClick(option)}
                      className="text-sm border-gray-200 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 rounded-full px-4"
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {message.type === "user" && (
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {showContactForm && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <Card className="p-4 bg-blue-50 border-blue-200 max-w-[85%]">
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                  <Input
                    name="name"
                    placeholder="Your name"
                    required
                    className="border-blue-200 focus:border-blue-400"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      name="email"
                      type="email"
                      placeholder="Email"
                      required
                      className="border-blue-200 focus:border-blue-400"
                    />
                    <Input
                      name="phone"
                      type="tel"
                      placeholder="Phone"
                      required
                      className="border-blue-200 focus:border-blue-400"
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Continue →
                </Button>
              </form>
            </Card>
          </div>
        )}

        {isTyping && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <div className="bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-100 bg-gray-50/50">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSendMessage(inputValue)
          }}
          className="flex gap-3"
        >
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe your plumbing issue or what you need fixed..."
            className="flex-1 border-gray-200 focus:border-blue-400 rounded-full px-4"
            disabled={isTyping}
          />
          <Button
            type="submit"
            size="icon"
            disabled={isTyping || !inputValue.trim()}
            className="rounded-full bg-blue-600 hover:bg-blue-700 w-10 h-10"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Get instant plumbing estimates • Licensed professionals • Real pricing
        </p>
      </div>
    </Card>
  )
}
