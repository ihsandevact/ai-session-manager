"use client";

import { useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import { useChatStore } from "../store/chat-store";

export function ChatMessages({ messages }: { messages: any[] }) {
  const { isAITyping } = useChatStore();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isAITyping]);

  return (
    <div className="space-y-4 max-md:px-4">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`flex ${
            m.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm ${
              m.role === "user"
                ? "bg-blue-500 text-white rounded-br-md"
                : "bg-sidebar text-sidebar-foreground rounded-bl-md"
            }`}
          >
            <p className="whitespace-pre-wrap">{m.content}</p>
          </div>
        </div>
      ))}
      {isAITyping && (
        <div className="flex justify-start items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-gray-800" />
          <p className="text-sm italic text-gray-800">AI is thinking...</p>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  );
}
