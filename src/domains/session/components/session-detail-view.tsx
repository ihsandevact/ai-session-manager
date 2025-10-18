"use client";

import { SendMessage } from "@/components/common/send-message";
import { ErrorBoundaryProvider } from "@/providers/error-boundary-provider";
import { useEffect, useState } from "react";
import { useSendMessage } from "../hooks/use-send-message";
import { useSessionDetail } from "../hooks/use-session-detail";
import { ChatMessages } from "./chat-messages";
import { useChatStore } from "../store/chat-store";

export function SessionDetailView({ sessionId }: { sessionId: string }) {
  return (
    <ErrorBoundaryProvider>
      <SessionDetailContent sessionId={sessionId} />
    </ErrorBoundaryProvider>
  );
}

function SessionDetailContent({ sessionId }: { sessionId: string }) {
  const { data: session, isLoading } = useSessionDetail(sessionId);
  const [input, setInput] = useState("");
  const chatStore = useChatStore();
  const [pendingMessageProcessed, setPendingMessageProcessed] = useState(false);

  const sendMessage = useSendMessage(sessionId);
  // biome-ignore lint/correctness/useExhaustiveDependencies: safe, processed via local guard
  useEffect(() => {
    if (
      !isLoading &&
      session &&
      chatStore.pendingMessage &&
      !pendingMessageProcessed
    ) {
      const messageToSend = chatStore.pendingMessage;

      // Prevent duplication: if an identical user message already exists, do not resend
      const alreadyExists = session.messages.some(
        (m) => m.role === "user" && m.content === messageToSend
      );

      setPendingMessageProcessed(true);

      if (!alreadyExists) {
        chatStore.reset(); // reset before send
        sendMessage.mutate(messageToSend);
        setInput(messageToSend);
      } else {
        chatStore.reset();
      }
    }
  }, [isLoading, session]);

  if (isLoading) {
    return <div className="p-4 text-gray-500">Loading session...</div>;
  }

  if (!session) {
    return <div className="p-4 text-gray-500">No messages found.</div>;
  }

  return (
    <div className="space-y-4 py-4 pb-32 w-full">
      <h2 className="text-xl font-bold max-md:px-4 capitalize">
        {session?.title}
      </h2>
      <ChatMessages messages={session?.messages || []} />

      <SendMessage
        sendMessage={sendMessage.mutate}
        isLoading={sendMessage.isPending}
        isSuccess={sendMessage.isSuccess}
        isError={sendMessage.isError}
        messageError={sendMessage.error?.message || ""}
        input={input}
        setInput={setInput}
        sessionId={sessionId}
      />
    </div>
  );
}
