;(() => {
  // AI Estimator Widget Loader
  window.AIEstimatorWidget = {
    init: (config) => {
      config = config || {}

      // Default configuration
      const defaultConfig = {
        companyName: "ServiceEstimator",
        primaryColor: "#6366f1",
        position: "bottom-right",
        welcomeMessage: "Hi! I can help you get instant estimates for home services. What type of service do you need?",
        placeholder: "Type your message...",
        apiEndpoint: window.location.origin,
      }

      // Merge configurations
      const widgetConfig = Object.assign({}, defaultConfig, config)

      // Create widget container
      const widgetContainer = document.createElement("div")
      widgetContainer.id = "ai-estimator-widget"
      widgetContainer.style.cssText = `
        position: fixed;
        ${widgetConfig.position.includes("right") ? "right: 16px;" : "left: 16px;"}
        bottom: 16px;
        z-index: 9999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      `

      // Widget HTML structure
      widgetContainer.innerHTML = `
        <div id="widget-button" style="
          width: 56px;
          height: 56px;
          background-color: ${widgetConfig.primaryColor};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          transition: all 0.2s ease;
        ">
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
          </svg>
          <div id="unread-badge" style="
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: #ef4444;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
          "></div>
        </div>
        
        <div id="widget-chat" style="
          width: 320px;
          height: 400px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
          display: none;
          flex-direction: column;
          margin-bottom: 16px;
          overflow: hidden;
        ">
          <div id="widget-header" style="
            background-color: ${widgetConfig.primaryColor};
            color: white;
            padding: 12px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
          ">
            <div style="display: flex; align-items: center; gap: 8px;">
              <div style="
                width: 32px;
                height: 32px;
                background: rgba(255,255,255,0.2);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
              ">
                <svg width="16" height="16" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <div style="font-weight: 600; font-size: 14px;">${widgetConfig.companyName}</div>
                <div style="font-size: 12px; opacity: 0.9;">AI Estimator</div>
              </div>
            </div>
            <button id="close-widget" style="
              background: none;
              border: none;
              color: white;
              cursor: pointer;
              padding: 4px;
              border-radius: 4px;
            ">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
              </svg>
            </button>
          </div>
          
          <div id="widget-messages" style="
            flex: 1;
            padding: 16px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 12px;
          ">
            <div class="bot-message" style="
              display: flex;
              gap: 8px;
              align-items: flex-start;
            ">
              <div style="
                width: 24px;
                height: 24px;
                background-color: ${widgetConfig.primaryColor};
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
              ">
                <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div style="
                background-color: #f3f4f6;
                padding: 8px 12px;
                border-radius: 12px;
                max-width: 80%;
                font-size: 14px;
                line-height: 1.4;
              ">
                ${widgetConfig.welcomeMessage}
              </div>
            </div>
            <div id="service-options" style="
              display: flex;
              flex-wrap: wrap;
              gap: 6px;
              margin-left: 32px;
            ">
              <button class="option-btn" data-option="Roofing">Roofing</button>
              <button class="option-btn" data-option="HVAC">HVAC</button>
              <button class="option-btn" data-option="Electrical">Electrical</button>
              <button class="option-btn" data-option="Plumbing">Plumbing</button>
            </div>
          </div>
          
          <div id="widget-input" style="
            padding: 16px;
            border-top: 1px solid #e5e7eb;
            display: flex;
            gap: 8px;
          ">
            <input type="text" id="message-input" placeholder="${widgetConfig.placeholder}" style="
              flex: 1;
              padding: 8px 12px;
              border: 1px solid #d1d5db;
              border-radius: 20px;
              outline: none;
              font-size: 14px;
            ">
            <button id="send-btn" style="
              background-color: ${widgetConfig.primaryColor};
              color: white;
              border: none;
              border-radius: 50%;
              width: 36px;
              height: 36px;
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
            ">
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
              </svg>
            </button>
          </div>
        </div>
      `

      // Add CSS for option buttons
      const style = document.createElement("style")
      style.textContent = `
        .option-btn {
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 16px;
          padding: 4px 12px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .option-btn:hover {
          background-color: ${widgetConfig.primaryColor};
          color: white;
          border-color: ${widgetConfig.primaryColor};
        }
        #widget-button:hover {
          transform: scale(1.05);
        }
        #widget-messages::-webkit-scrollbar {
          width: 4px;
        }
        #widget-messages::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        #widget-messages::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 2px;
        }
      `
      document.head.appendChild(style)

      // Append to body
      document.body.appendChild(widgetContainer)

      // Widget functionality
      const widgetButton = document.getElementById("widget-button")
      const widgetChat = document.getElementById("widget-chat")
      const closeWidget = document.getElementById("close-widget")
      const messageInput = document.getElementById("message-input")
      const sendBtn = document.getElementById("send-btn")
      const messagesContainer = document.getElementById("widget-messages")

      let isOpen = false

      // Toggle widget
      widgetButton.addEventListener("click", () => {
        isOpen = !isOpen
        widgetButton.style.display = isOpen ? "none" : "flex"
        widgetChat.style.display = isOpen ? "flex" : "none"
      })

      closeWidget.addEventListener("click", () => {
        isOpen = false
        widgetButton.style.display = "flex"
        widgetChat.style.display = "none"
      })

      // Handle option clicks
      document.addEventListener("click", (e) => {
        if (e.target.classList.contains("option-btn")) {
          const option = e.target.getAttribute("data-option")
          addUserMessage(option)
          e.target.parentElement.style.display = "none"

          // Simulate bot response
          setTimeout(() => {
            addBotMessage(`Great! I can help with ${option} services. What specific type of work do you need?`)
          }, 1000)
        }
      })

      // Send message
      function sendMessage() {
        const message = messageInput.value.trim()
        if (message) {
          addUserMessage(message)
          messageInput.value = ""

          // Simulate bot response
          setTimeout(() => {
            addBotMessage("Thanks for your message! I'm processing your request...")
          }, 1000)
        }
      }

      sendBtn.addEventListener("click", sendMessage)
      messageInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          sendMessage()
        }
      })

      // Add message functions
      function addUserMessage(text) {
        const messageDiv = document.createElement("div")
        messageDiv.style.cssText = `
          display: flex;
          justify-content: flex-end;
          gap: 8px;
          align-items: flex-start;
        `
        messageDiv.innerHTML = `
          <div style="
            background-color: ${widgetConfig.primaryColor};
            color: white;
            padding: 8px 12px;
            border-radius: 12px;
            max-width: 80%;
            font-size: 14px;
            line-height: 1.4;
          ">${text}</div>
          <div style="
            width: 24px;
            height: 24px;
            background-color: #6b7280;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          ">
            <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
        `
        messagesContainer.appendChild(messageDiv)
        messagesContainer.scrollTop = messagesContainer.scrollHeight
      }

      function addBotMessage(text) {
        const messageDiv = document.createElement("div")
        messageDiv.style.cssText = `
          display: flex;
          gap: 8px;
          align-items: flex-start;
        `
        messageDiv.innerHTML = `
          <div style="
            width: 24px;
            height: 24px;
            background-color: ${widgetConfig.primaryColor};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          ">
            <svg width="12" height="12" fill="white" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
          <div style="
            background-color: #f3f4f6;
            padding: 8px 12px;
            border-radius: 12px;
            max-width: 80%;
            font-size: 14px;
            line-height: 1.4;
          ">${text}</div>
        `
        messagesContainer.appendChild(messageDiv)
        messagesContainer.scrollTop = messagesContainer.scrollHeight
      }
    },
  }
})()
