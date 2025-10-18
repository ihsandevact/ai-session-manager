"use client";

import { SendMessage } from "@/components/common/send-message";
import { createSession } from "@/domains/session/api/session.api";
import { useSendMessage } from "@/domains/session/hooks/use-send-message";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useChatStore } from "../store/chat-store";
import {
  fetchAIReply,
  sendMessage as sendMessageApi,
} from "@/domains/session/api/session.api";

export default function HomeView() {
  const router = useRouter();
  const [sessionId, setSessionId] = useState<string>("");
  const [input, setInput] = useState("");
  const chatStore = useChatStore();

  const createSessionMutation = useMutation({
    mutationFn: createSession,
    onSuccess: (newSession) => {
      chatStore.addSession(newSession);
      setSessionId(newSession.id);
      router.push(`/session/${newSession.id}`);
    },
  });

  const sendMessage = useSendMessage(sessionId);

  const handleSend = async (message: string) => {
    if (sessionId === "") {
      const newSession = await createSessionMutation.mutateAsync(
        message.split(" ").slice(0, 3).join(" ") || "New Session"
      );

      // Add user message optimistically to store
      chatStore.addMessage(newSession.id, {
        id: crypto.randomUUID(),
        role: "user",
        content: message,
        createdAt: new Date().toISOString(),
      });
      chatStore.setAITyping(true);

      // Send to API so dummy data side stays in sync
      await sendMessageApi(newSession.id, message);
      const aiReply = await fetchAIReply(newSession.id, message);

      // Add AI reply to store
      chatStore.replaceMessages(newSession.id, (msgs) => msgs.concat(aiReply));
      chatStore.setAITyping(false);

      router.push(`/session/${newSession.id}`);
    } else {
      sendMessage.mutate(message);
    }
  };

  return (
    <div className="space-y-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
      <h1 className="text-3xl font-bold">Hello, What can I help you with?</h1>
      <SendMessage
        sendMessage={handleSend}
        isLoading={sendMessage.isPending || createSessionMutation.isPending}
        isSuccess={sendMessage.isSuccess}
        isError={sendMessage.isError || createSessionMutation.isError}
        messageError={
          sendMessage.error?.message ||
          createSessionMutation.error?.message ||
          ""
        }
        input={input}
        setInput={setInput}
        sessionId={sessionId}
      />
    </div>
  );
}
