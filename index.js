require('dotenv').config();
const Groq = require('groq-sdk');

// Tomar asol working API key ta ekhane direct diye dilam
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY || "YOUR_API_KEY_HERE" });

const systemPrompt = `You are an expert Customer Support Triage Agent. Your job is to analyze incoming support tickets and route them to the correct department. 

Rules:
1. Category: Choose one (Billing, Technical Issue, Feature Request, General Inquiry).
2. Urgency: Choose one (Low, Medium, High).
3. Routing: Choose one (Billing Team, Tech Support, Human Review).

OUTPUT FORMAT:
You must respond with strictly valid JSON and absolutely nothing else.
{
  "category": "string",
  "urgency": "string",
  "routing": "string",
  "confidenceScore": number,
  "reasoning": "One sentence explanation."
}`;

const sampleTickets = [
    { id: "TKT-01", subject: "Double charge on card", body: "I was charged twice this month!" },
    { id: "TKT-02", subject: "App won't open", body: "Every time I click login, the screen goes white." },
    { id: "TKT-03", subject: "How to change password?", body: "I forgot my password and need to reset it." }
];

async function triageTicket(ticket) {
    const userPrompt = `Subject: ${ticket.subject}\nBody: ${ticket.body}`;

    try {
        const response = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            // Amader notun khuje pawa active model
            model: "qwen/qwen3.8-27b",
            temperature: 0,
            response_format: { type: "json_object" }
        });

        return JSON.parse(response.choices[0].message.content);
    } catch (error) {
        console.error("Error processing ticket:", error.message);
        return null;
    }
}

async function start() {
    console.log("🚀 AI Agent is starting...\n");

    for (const ticket of sampleTickets) {
        console.log(`Processing Ticket: ${ticket.id}...`);
        const result = await triageTicket(ticket);

        console.log(JSON.stringify(result, null, 2));
        console.log("------------------------\n");
    }
    console.log("✅ All tickets processed!");
}

start();