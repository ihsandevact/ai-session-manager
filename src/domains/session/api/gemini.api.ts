import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!apiKey) {
  console.warn("⚠️ Gemini API key not found. Falling back to mock AI.");
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function generateAIResponse(prompt: string): Promise<string> {
  // Fallback to mock if no key or error
  if (!genAI) {
    return mockAIReply(prompt);
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text.trim() || mockAIReply(prompt);
  } catch (err) {
    console.error("Gemini error:", err);
    return mockAIReply(prompt);
  }
}

function mockAIReply(prompt: string): string {
  const replies = [
    `Interesting point! Let’s explore: ${prompt.slice(0, 40)}...`,
    `Here’s a thought: ${prompt.slice(0, 30)}...`,
    `I see what you mean — ${prompt.split(" ").slice(0, 8).join(" ")}...`,
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}
