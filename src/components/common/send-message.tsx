"use client";

import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { Button } from "../ui/button";

export function SendMessage({
  sendMessage,
  isLoading,
  isSuccess,
  isError,
  messageError,
  input,
  setInput,
  sessionId,
}: {
  sendMessage: (message: string) => void;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  messageError: string;
  input: string;
  setInput: (input: string) => void;
  sessionId: string;
}) {
  useEffect(() => {
    if (isSuccess) {
      setInput("");
    }
  }, [isSuccess, setInput]);

  console.log(sessionId);

  return (
    <div className={cn("fixed w-full max-w-4xl bottom-0 py-4 max-md:px-4")}>
      <div className="flex gap-2 relative border p-4 border-sidebar-border bg-background rounded-lg">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex gap-2 w-full"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="p-2 flex-1 rounded-md focus:outline-none"
            placeholder="Ask Anything..."
          />
          <Button
            className="h-[40px]"
            type="submit"
            disabled={!input || isLoading}
          >
            Send
          </Button>
        </form>
      </div>
      {isError && <p className="text-red-500 text-sm">Error: {messageError}</p>}
    </div>
  );
}
