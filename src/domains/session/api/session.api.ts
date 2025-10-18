import type { Message, Session } from "../model/session.types";
import { generateAIResponse } from "./gemini.api";

const sessions: Session[] = [
  {
    id: "1",
    title: "First Chat",
    createdAt: new Date().toISOString(),
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Hello!",
        createdAt: new Date().toISOString(),
      },
      {
        id: "m2",
        role: "ai",
        content: "Hi there! How can I assist you today?",
        createdAt: new Date().toISOString(),
      },
    ],
  },
];

export async function getSessions(): Promise<Session[]> {
  await delay();
  return sessions;
}

export async function getSession(id: string): Promise<Session | undefined> {
  await delay();
  return sessions.find((s) => s.id === id);
}

export async function createSession(title: string): Promise<Session> {
  await delay();
  const newSession: Session = {
    id: crypto.randomUUID(),
    title,
    createdAt: new Date().toISOString(),
    messages: [],
  };
  sessions.push(newSession);
  return newSession;
}

export async function updateSessionTitle(
  sessionId: string,
  title: string
): Promise<void> {
  await delay(); // simulate latency

  const session = sessions.find((s) => s.id === sessionId);
  if (session) {
    session.title = title;
  }
}

export async function sendMessage(
  sessionId: string,
  content: string
): Promise<void> {
  await delay(); // simulate latency

  const userMessage: Message = {
    id: crypto.randomUUID(),
    role: "user",
    content,
    createdAt: new Date().toISOString(),
  };

  const session = sessions.find((s) => s.id === sessionId);
  if (session) {
    session.messages.push(userMessage);
  }
}

export async function fetchAIReply(
  sessionId: string,
  prompt: string
): Promise<Message> {
  const aiResponse = await generateAIResponse(prompt);

  const aiMessage: Message = {
    id: crypto.randomUUID(),
    role: "ai",
    content: aiResponse,
    createdAt: new Date().toISOString(),
  };

  const session = sessions.find((s) => s.id === sessionId);
  if (session) {
    session.messages.push(aiMessage);
  }

  return aiMessage;
}

function delay() {
  return new Promise((res) => setTimeout(res, 400 + Math.random() * 1000));
}
