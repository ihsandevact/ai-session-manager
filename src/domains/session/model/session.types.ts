export type MessageRole = "user" | "ai";

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
};

export type Session = {
  id: string;
  title: string;
  createdAt: string;
  messages: Message[];
};
