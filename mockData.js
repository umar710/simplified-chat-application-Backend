// Mock sessions data
const mockSessions = [
  {
    id: "session-1",
    title: "Project Planning Discussion",
    timestamp: "2024-01-15T10:30:00Z",
  },
  {
    id: "session-2",
    title: "Technical Architecture Review",
    timestamp: "2024-01-14T14:20:00Z",
  },
  {
    id: "session-3",
    title: "Team Performance Analysis",
    timestamp: "2024-01-13T09:15:00Z",
  },
  {
    id: "session-4",
    title: "Budget Planning Meeting",
    timestamp: "2024-01-12T16:45:00Z",
  },
];

// Mock conversations for each session
const mockConversations = {
  "session-1": [
    {
      id: "msg-1-1",
      type: "user",
      content: "What are the key milestones for our Q1 project?",
      timestamp: "2024-01-15T10:30:00Z",
    },
    {
      id: "msg-1-2",
      type: "assistant",
      content: "Here are the key milestones for Q1:",
      structuredData: {
        type: "table",
        headers: ["Milestone", "Due Date", "Owner", "Status"],
        rows: [
          ["Project Kickoff", "Jan 15, 2024", "Sarah Chen", "Completed"],
          [
            "Requirements Finalized",
            "Jan 30, 2024",
            "Mike Rodriguez",
            "In Progress",
          ],
          ["Prototype Development", "Feb 28, 2024", "Dev Team", "Pending"],
          ["User Testing", "Mar 15, 2024", "QA Team", "Pending"],
          ["Launch", "Mar 31, 2024", "All Teams", "Pending"],
        ],
      },
      timestamp: "2024-01-15T10:31:00Z",
    },
  ],
  "session-2": [
    {
      id: "msg-2-1",
      type: "user",
      content: "Compare different database technologies for our application",
      timestamp: "2024-01-14T14:20:00Z",
    },
    {
      id: "msg-2-2",
      type: "assistant",
      content: "Here's a comparison of database technologies:",
      structuredData: {
        type: "table",
        headers: [
          "Database",
          "Type",
          "Scalability",
          "Complexity",
          "Best Use Case",
        ],
        rows: [
          [
            "PostgreSQL",
            "Relational",
            "High",
            "Medium",
            "Complex queries, ACID compliance",
          ],
          [
            "MongoDB",
            "Document",
            "High",
            "Low-Medium",
            "Flexible schema, JSON data",
          ],
          ["Redis", "Key-Value", "Very High", "Low", "Caching, real-time data"],
          [
            "Cassandra",
            "Columnar",
            "Very High",
            "High",
            "Time-series, large datasets",
          ],
        ],
      },
      timestamp: "2024-01-14T14:22:00Z",
    },
  ],
  "session-3": [
    {
      id: "msg-3-1",
      type: "user",
      content: "Show me the team performance metrics for last quarter",
      timestamp: "2024-01-13T09:15:00Z",
    },
    {
      id: "msg-3-2",
      type: "assistant",
      content: "Team performance metrics for Q4:",
      structuredData: {
        type: "table",
        headers: [
          "Team Member",
          "Projects Completed",
          "Code Quality",
          "Client Satisfaction",
          "Overall Rating",
        ],
        rows: [
          ["Alice Johnson", "8", "95%", "4.8/5", "Excellent"],
          ["Bob Smith", "6", "88%", "4.5/5", "Good"],
          ["Carol Davis", "7", "92%", "4.7/5", "Very Good"],
          ["David Wilson", "9", "90%", "4.6/5", "Very Good"],
        ],
      },
      timestamp: "2024-01-13T09:17:00Z",
    },
  ],
  "session-4": [
    {
      id: "msg-4-1",
      type: "user",
      content: "Break down the project budget by category",
      timestamp: "2024-01-12T16:45:00Z",
    },
    {
      id: "msg-4-2",
      type: "assistant",
      content: "Project budget breakdown:",
      structuredData: {
        type: "table",
        headers: [
          "Category",
          "Allocated Budget",
          "Spent to Date",
          "Remaining",
          "Utilization %",
        ],
        rows: [
          ["Development", "$50,000", "$32,500", "$17,500", "65%"],
          ["Design", "$15,000", "$12,000", "$3,000", "80%"],
          ["Marketing", "$20,000", "$8,000", "$12,000", "40%"],
          ["Infrastructure", "$25,000", "$18,750", "$6,250", "75%"],
          ["Contingency", "$10,000", "$2,500", "$7,500", "25%"],
        ],
      },
      timestamp: "2024-01-12T16:47:00Z",
    },
  ],
};

// Predefined responses for common queries
const predefinedResponses = {
  "project milestones": {
    content: "Here are the typical project milestones:",
    structuredData: {
      type: "table",
      headers: ["Phase", "Duration", "Key Deliverables", "Success Metrics"],
      rows: [
        [
          "Planning",
          "2 weeks",
          "Project Charter, Requirements Doc",
          "Stakeholder approval",
        ],
        [
          "Design",
          "3 weeks",
          "Wireframes, Architecture Diagram",
          "UX review completion",
        ],
        [
          "Development",
          "6 weeks",
          "MVP, Code Repository",
          "Unit test coverage >80%",
        ],
        ["Testing", "2 weeks", "Test Reports, Bug Fixes", "Zero critical bugs"],
        [
          "Deployment",
          "1 week",
          "Live Application, Documentation",
          "Successful launch",
        ],
      ],
    },
  },
  "team performance": {
    content: "Current team performance overview:",
    structuredData: {
      type: "table",
      headers: ["Metric", "Current", "Target", "Trend"],
      rows: [
        ["Velocity", "32 points", "35 points", "↑ Improving"],
        ["Quality", "94%", "95%", "→ Stable"],
        ["Satisfaction", "4.6/5", "4.5/5", "↑ Improving"],
        ["On-time Delivery", "88%", "90%", "→ Stable"],
      ],
    },
  },
  "budget analysis": {
    content: "Budget analysis summary:",
    structuredData: {
      type: "table",
      headers: ["Department", "Planned", "Actual", "Variance", "Status"],
      rows: [
        ["Engineering", "$100k", "$92k", "+$8k", "Under Budget"],
        ["Marketing", "$50k", "$55k", "-$5k", "Over Budget"],
        ["Operations", "$30k", "$28k", "+$2k", "Under Budget"],
        ["Total", "$180k", "$175k", "+$5k", "On Track"],
      ],
    },
  },
};

module.exports = {
  mockSessions,
  mockConversations,
  predefinedResponses,
};
