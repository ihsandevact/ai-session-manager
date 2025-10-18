import { useMutation } from "@tanstack/react-query";
import type { Message } from "../model/session.types";
import { useChatStore } from "../store/chat-store";
import { fetchAIReply, sendMessage } from "../api/session.api";

export function useSendMessage(sessionId: string) {
  const { setAITyping, reset, addMessage, replaceMessages } = useChatStore();

  return useMutation({
    mutationFn: async (content: string) => {
      setAITyping(true);
      await sendMessage(sessionId, content);
      const aiReply = await fetchAIReply(sessionId, content);
      return aiReply;
    },

    onMutate: async (content) => {
      const optimisticUserMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content,
        createdAt: new Date().toISOString(),
      };
      addMessage(sessionId, optimisticUserMessage);
    },

    onSuccess: (aiMessage) => {
      replaceMessages(sessionId, (messages) => messages.concat(aiMessage));
      reset();
      setAITyping(false);
    },

    onError: () => {
      setAITyping(false);
    },
  });
}
