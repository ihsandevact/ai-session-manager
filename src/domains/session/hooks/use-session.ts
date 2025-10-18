import { useEffect, useState } from "react";
import { getSessions } from "../api/session.api";
import { useChatStore } from "../store/chat-store";

export function useSessions() {
  const sessions = useChatStore((s) => s.sessions);
  const setSessions = useChatStore((s) => s.setSessions);
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    let canceled = false;
    if (sessions.length === 0) {
      setLoading(true);
      getSessions()
        .then((data) => {
          if (!canceled) setSessions(data);
        })
        .finally(() => {
          if (!canceled) setLoading(false);
        });
    }
    return () => {
      canceled = true;
    };
  }, [sessions.length, setSessions]);

  return { data: sessions, isLoading };
}
