import { ChatInterface } from "@/components/chat-interface"
import { Header } from "@/components/header"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">Get Your Home Service Estimate</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chat with our AI assistant to get instant, accurate estimates for roofing, HVAC, plumbing, and electrical
              services.
            </p>
          </div>
          <ChatInterface />
        </div>
      </main>
    </div>
  )
}
