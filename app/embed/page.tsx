export default function EmbedPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">Widget Integration Guide</h1>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Quick Setup</h2>
              <p className="text-gray-600 mb-4">Add the AI Estimator widget to your website in just 2 steps:</p>

              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <h3 className="font-semibold mb-2">Step 1: Add the script</h3>
                <pre className="text-sm overflow-x-auto">
                  {`<script src="https://your-domain.com/widget.js"></script>`}
                </pre>
              </div>

              <div className="bg-gray-100 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Step 2: Initialize the widget</h3>
                <pre className="text-sm overflow-x-auto">
                  {`<script>
  AIEstimatorWidget.init({
    companyName: "Your Company Name",
    primaryColor: "#6366f1",
    position: "bottom-right",
    welcomeMessage: "Hi! Get instant estimates for your home services.",
    placeholder: "Type your message..."
  });
</script>`}
                </pre>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Configuration Options</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left">Option</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Type</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Default</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-mono">companyName</td>
                      <td className="border border-gray-300 px-4 py-2">string</td>
                      <td className="border border-gray-300 px-4 py-2">"ServiceEstimator"</td>
                      <td className="border border-gray-300 px-4 py-2">
                        Your company name displayed in the widget header
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-mono">primaryColor</td>
                      <td className="border border-gray-300 px-4 py-2">string</td>
                      <td className="border border-gray-300 px-4 py-2">"#6366f1"</td>
                      <td className="border border-gray-300 px-4 py-2">Primary color for buttons and branding</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-mono">position</td>
                      <td className="border border-gray-300 px-4 py-2">string</td>
                      <td className="border border-gray-300 px-4 py-2">"bottom-right"</td>
                      <td className="border border-gray-300 px-4 py-2">"bottom-right" or "bottom-left"</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-mono">welcomeMessage</td>
                      <td className="border border-gray-300 px-4 py-2">string</td>
                      <td className="border border-gray-300 px-4 py-2">"Hi! I can help..."</td>
                      <td className="border border-gray-300 px-4 py-2">Initial message from the AI assistant</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 font-mono">placeholder</td>
                      <td className="border border-gray-300 px-4 py-2">string</td>
                      <td className="border border-gray-300 px-4 py-2">"Type your message..."</td>
                      <td className="border border-gray-300 px-4 py-2">Placeholder text for the input field</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">🤖 AI-Powered Conversations</h3>
                  <p className="text-gray-600 text-sm">
                    Intelligent conversation flow that guides customers through the estimation process naturally.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">💰 Real-Time Estimates</h3>
                  <p className="text-gray-600 text-sm">
                    Instant pricing calculations based on your custom pricing rules and modifiers.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">🎨 Customizable Design</h3>
                  <p className="text-gray-600 text-sm">
                    Match your brand colors and messaging for a seamless website integration.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">📱 Mobile Responsive</h3>
                  <p className="text-gray-600 text-sm">Works perfectly on desktop, tablet, and mobile devices.</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">🔗 CRM Integration</h3>
                  <p className="text-gray-600 text-sm">
                    Automatically creates leads in your CRM when customers request consultations.
                  </p>
                </div>
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2">📊 Analytics Ready</h3>
                  <p className="text-gray-600 text-sm">
                    Track conversations, estimates, and conversion rates through the admin dashboard.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
