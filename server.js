const express = require("express");
const cors = require("cors");
const {
  mockSessions,
  mockConversations,
  predefinedResponses,
} = require("./mockData");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to generate unique session ID
let sessionCounter = mockSessions.length + 1;
function generateSessionId() {
  return `session-${sessionCounter++}`;
}

// API Routes

// Get all sessions for sidebar
app.get("/api/sessions", (req, res) => {
  try {
    res.json({
      success: true,
      sessions: mockSessions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch sessions",
    });
  }
});

// Create a new chat session
app.get("/api/new-chat", (req, res) => {
  try {
    const newSessionId = generateSessionId();
    const newSession = {
      id: newSessionId,
      title: "New Conversation",
      timestamp: new Date().toISOString(),
    };

    // In a real app, you'd save this to a database
    mockSessions.unshift(newSession);
    mockConversations[newSessionId] = [];

    res.json({
      success: true,
      sessionId: newSessionId,
      session: newSession,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to create new chat",
    });
  }
});

// Get conversation history for a specific session
app.get("/api/session/:id", (req, res) => {
  try {
    const sessionId = req.params.id;
    const conversation = mockConversations[sessionId] || [];

    res.json({
      success: true,
      sessionId,
      messages: conversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: "Failed to fetch session data",
    });
  }
});

// Handle new chat messages
app.post("/api/chat/:id", (req, res) => {
  try {
    const sessionId = req.params.id;
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        error: "Message is required",
      });
    }

    // Add user message to conversation
    const userMessage = {
      id: `msg-${Date.now()}-user`,
      type: "user",
      content: message,
      timestamp: new Date().toISOString(),
    };

    // Initialize conversation if it doesn't exist
    if (!mockConversations[sessionId]) {
      mockConversations[sessionId] = [];
    }

    mockConversations[sessionId].push(userMessage);

    // Generate AI response based on message content
    let responseContent =
      "I understand your question. Here's some structured information:";
    let structuredData = null;

    // Check for keywords to provide relevant responses
    const lowerMessage = message.toLowerCase();

    if (
      lowerMessage.includes("milestone") ||
      lowerMessage.includes("timeline")
    ) {
      responseContent = predefinedResponses["project milestones"].content;
      structuredData = predefinedResponses["project milestones"].structuredData;
    } else if (
      lowerMessage.includes("performance") ||
      lowerMessage.includes("metric")
    ) {
      responseContent = predefinedResponses["team performance"].content;
      structuredData = predefinedResponses["team performance"].structuredData;
    } else if (
      lowerMessage.includes("budget") ||
      lowerMessage.includes("cost")
    ) {
      responseContent = predefinedResponses["budget analysis"].content;
      structuredData = predefinedResponses["budget analysis"].structuredData;
    } else {
      // Default response with sample data
      responseContent = "Based on your query, here's some relevant data:";
      structuredData = {
        type: "table",
        headers: ["Item", "Value", "Status", "Notes"],
        rows: [
          ["Data Point 1", "125 units", "Active", "Within expected range"],
          ["Data Point 2", "78%", "Stable", "Meeting targets"],
          ["Data Point 3", "$45,200", "On track", "Below budget"],
          ["Data Point 4", "24/7", "Optimal", "No downtime this month"],
        ],
      };
    }

    // Update session title based on first message
    if (mockConversations[sessionId].length === 1) {
      const session = mockSessions.find((s) => s.id === sessionId);
      if (session && session.title === "New Conversation") {
        session.title =
          message.length > 30 ? message.substring(0, 30) + "..." : message;
      }
    }

    // Create AI response
    const aiMessage = {
      id: `msg-${Date.now()}-ai`,
      type: "assistant",
      content: responseContent,
      structuredData: structuredData,
      timestamp: new Date().toISOString(),
    };

    mockConversations[sessionId].push(aiMessage);

    res.json({
      success: true,
      message: aiMessage,
    });
  } catch (error) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({
      success: false,
      error: "Failed to process message",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
