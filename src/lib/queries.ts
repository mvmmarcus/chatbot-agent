import { gql } from "@apollo/client";

export const GET_CHAT_LIST = gql`
  query GetChatList {
    chatsCollection(orderBy: [{ created_at: AscNullsLast }]) {
      edges {
        node {
          role
          content
          id
          user_id
          session_id
          created_at
        }
      }
    }
  }
`;

export const GET_CHAT_LIST_BY_SESSION = gql`
  query GetChatListBySession($sessionId: String!) {
    chatsCollection(
      filter: { session_id: { eq: $sessionId } }
      orderBy: [{ created_at: AscNullsLast }]
    ) {
      edges {
        node {
          role
          content
          id
          user_id
          session_id
          created_at
        }
      }
    }
  }
`;
