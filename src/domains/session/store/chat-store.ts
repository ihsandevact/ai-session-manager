import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Session, Message } from "../model/session.types";

interface ChatStore {
  isAITyping: boolean;
  pendingMessage?: string;
  setAITyping: (status: boolean) => void;
  setPendingMessage: (message: string) => void;
  reset: () => void;
  sessions: Session[];
  setSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  addMessage: (sessionId: string, message: Message) => void;
  replaceMessages: (
    sessionId: string,
    updater: (messages: Message[]) => Message[]
  ) => void;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      isAITyping: false,
      pendingMessage: undefined,
      setAITyping: (status) => set({ isAITyping: status }),
      setPendingMessage: (message) => set({ pendingMessage: message }),
      reset: () => set({ isAITyping: false, pendingMessage: undefined }),
      sessions: [],
      setSessions: (sessions) => set({ sessions }),
      addSession: (session) =>
        set((state) => ({ sessions: [...state.sessions, session] })),
      addMessage: (sessionId, message) =>
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId
              ? { ...s, messages: [...s.messages, message] }
              : s
          ),
        })),
      replaceMessages: (sessionId, updater) =>
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === sessionId ? { ...s, messages: updater(s.messages) } : s
          ),
        })),
    }),
    { name: "session-store" }
  )
);
