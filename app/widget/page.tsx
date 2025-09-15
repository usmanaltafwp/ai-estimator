import { ChatWidget } from "@/components/chat-widget"

export default function WidgetDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Estimator Widget Demo</h1>
          <p className="text-xl text-gray-600 mb-8">See how the chat widget looks and works on your website</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Widget Features</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Customizable company branding and colors
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Intelligent conversation flow with AI
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Real-time pricing estimates
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Automatic CRM lead creation
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Mobile-responsive design
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Minimize/maximize functionality
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Integration Code</h2>
            <p className="text-gray-600 mb-4">Add this code to your website to embed the widget:</p>
            <div className="bg-gray-100 rounded-lg p-4 text-sm font-mono overflow-x-auto">
              <pre>{` AI Estimator Widget 
<script src="https://your-domain.com/widget.js"></script>
<script>
  AIEstimatorWidget.init({
    companyName: "Your Company",
    primaryColor: "#6366f1",
    position: "bottom-right",
    welcomeMessage: "Hi! Get instant estimates..."
  });
</script>`}</pre>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Try the Widget</h2>
          <p className="text-gray-600 mb-4">
            Click the chat button in the bottom-right corner to test the AI estimator widget. Try asking for estimates
            for different home services like roofing, HVAC, electrical, or plumbing.
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-800 text-sm">
              <strong>Note:</strong> This is a demo environment. In production, the widget would integrate with your
              actual CRM and pricing data.
            </p>
          </div>
        </div>
      </div>

      {/* Widget Component */}
      <ChatWidget
        companyName="Demo Company"
        primaryColor="#6366f1"
        position="bottom-right"
        welcomeMessage="Hi! I'm your AI estimator assistant. I can help you get instant estimates for home services. What type of service do you need?"
        placeholder="Type your message..."
      />
    </div>
  )
}
