import { useChatStore } from "../store/chat-store";

export function useSessionDetail(id: string) {
  const session = useChatStore((s) =>
    s.sessions.find((ses) => ses.id === id)
  );
  return { data: session, isLoading: false };
}
