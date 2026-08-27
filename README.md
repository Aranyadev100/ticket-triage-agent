# AI Support Ticket Triage Agent

This is an AI-powered Node.js script built as a Backend Agent. It acts as an automated triage system that reads incoming customer support tickets and classifies them by category, urgency, and the correct routing department.

## 🚀 Features
- **Automated Triage:** Analyzes the subject and body of support tickets.
- **Strict JSON Output:** Returns highly structured data including Category, Urgency, Routing, Confidence Score, and Reasoning.
- **Powered by LLM:** Uses the **Qwen 3.8-27b** model via the **Groq SDK** for extremely fast and accurate processing.

## ⚙️ How to Run Locally

If you want to test this code on your local machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Aranyadev100/ticket-triage-agent.git](https://github.com/Aranyadev100/ticket-triage-agent.git)
   Install dependencies:

Bash
npm install dotenv groq-sdk
Setup Environment Variables:

Create a .env file in the root directory.

Add your Groq API Key inside the file like this:
GROQ_API_KEY=your_actual_api_key_here

Run the agent:

Bash
node index.js
The script will process the sample tickets and print the JSON output directly in the terminal.
