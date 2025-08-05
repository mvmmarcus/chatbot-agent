export interface Message {
  role: "user" | "assistant";
  content: string;
  id?: string;
  session_id?: string;
  user_id?: string;
  created_at?: string;
}

export interface ChatEdge {
  node: Message;
}

export interface ChatsCollection {
  edges: ChatEdge[];
}

export interface GetChatListResponse {
  chatsCollection: ChatsCollection;
}

export interface GetChatListVariables {
  sessionId: string;
}
