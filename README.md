# Chatbot AI Agent

### <a href="https://ai-chatbot-mvmmarcus-projects.vercel.app" target="_blank" >Go to live demo ↗</a>

AI Chatbot is a powerful and interactive chatbot application built with Next.js and TypeScript. It leverages modern web technologies to provide a seamless chat experience with support for user sessions, message history, and access to a trained language model’s context. The language model learns from the provided `context.md` file and responds based on its content.

<div align="center">
  <img src="https://img.shields.io/badge/next.js-242424?style=for-the-badge&logo=nextdotjs" alt="Website">
  <img src="https://img.shields.io/badge/React-563D7C?style=for-the-badge&logo=React&logoColor=fff" alt="React">
  <img src="https://img.shields.io/badge/OpenAI-%23412991?logo=openai&logoColor=white&style=for-the-badge" alt="Openai">
  <img src="https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white" alt="GraphQL">
  <img src="https://img.shields.io/badge/Apollo_Client-311C87?style=for-the-badge&logo=apollo-graphql&logoColor=white" alt="Apollo">
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=tanstack&logoColor=white" alt="TanStack">
  <img src="https://img.shields.io/badge/shadcn%2Fui-000?logo=shadcnui&logoColor=fff&style=for-the-badge" alt="ShadcnUI">
  <img src="https://img.shields.io/badge/Tailwind-FEFEFE?style=for-the-badge&logo=tailwindcss" alt="Tailwind">
  <img src="https://img.shields.io/badge/Typescript-007acc?style=for-the-badge&logo=typescript&logoColor=fff" alt="TypeScript">
  <img src="https://img.shields.io/badge/Framer%20Motion-CC6699?style=for-the-badge&logo=framer" alt="Framer Motion">
  <img src="https://img.shields.io/badge/Prettier-242424?style=for-the-badge&logo=prettier" alt="Prettier">
  <img src="https://img.shields.io/badge/eslint-0170FE?style=for-the-badge&logo=eslint" alt="eslint">
  <img src="https://img.shields.io/badge/zod-242424?style=for-the-badge&logo=zod" alt="zod">
  <img src="https://img.shields.io/badge/Jest-323330?style=for-the-badge&logo=Jest&logoColor=white" alt="Jest">
  <img src="https://img.shields.io/badge/-Testing%20Library-%23E33332?&style=for-the-badge&logo=testing-library&logoColor=white" alt="RTL">
</div>

## Demo Video

For a quick overview of the AI Chatbot, watch the demo video below:

<div align="center">
  <video 
    src="public/demo.mp4" 
    width="100%" 
    height="400" 
    controls 
    preload="metadata"
    style="max-width: 800px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);"
  >
    Your browser does not support the video tag.
  </video>
</div>

## Retrieval Augmented Generation (RAG)

In RAG, your data is loaded and prepared for queries or “indexed”. User queries act on the index, which filters your data down to the most relevant context. This context and your query then go to the LLM along with a prompt, and the LLM provides a response.

<img src="public/RAG.png" width="100%" height="400">

### Stages with RAG

- Loading: this refers to getting your data from where it lives – whether it’s text files, PDFs, another website, a database, or an API – into your pipeline. LlamaHub provides hundreds of connectors to choose from.

- Indexing: this means creating a data structure that allows for querying the data. For LLMs this nearly always means creating vector embeddings, numerical representations of the meaning of your data, as well as numerous other metadata strategies to make it easy to accurately find contextually relevant data.

- Storing: Once your data is indexed, you will want to store your index, along with any other metadata, to avoid the need to re-index it.

- Querying: for any given indexing strategy there are many ways you can utilize LLMs and LlamaIndex data structures to query, including sub-queries, multi-step queries and hybrid strategies.

## Features

- **Openai integration**: Make questions to the trained LLM about the provided context.
- **User Sessions**: Manage user sessions with cookies.
- **Message History**: Fetch and display chat history.
- **Context Updates**: Update the chatbot's context dynamically.
- **Admin Page**: A page to view all messages from the logged-in user.

## Technologies Used

- **Openai**: A library to handle AI integrations.
- **Next.js**: A React framework for server-side rendering and static site generation.
- **TypeScript**: A strongly typed programming language that builds on JavaScript.
- **React**: A JavaScript library for building user interfaces.
- **Apollo Client**: A comprehensive state management library for GraphQL.
- **GraphQL**: A query language for APIs that provides a complete description of the data.
- **React Query**: A powerful data synchronization library for React.
- **Jest**: A delightful JavaScript testing framework.
- **Testing Library**: Simple and complete testing utilities that encourage good testing practices.
- **Sonner**: A lightweight toast notification library.

### Project Structure

```sh
├── src
│   ├── api
│   │   ├── chat
│   │   │   ├── create.ts
│   │   │   ├── list.ts
│   │   │   └── update-context.ts
│   │   └── session
│   │       ├── create.ts
│   │       └── ...
│   ├── components
│   │   ├── apollo-provider.tsx
│   │   ├── react-query-provider.tsx
│   │   ├── chat.tsx
│   │   ├── chat-form.tsx
│   │   └── ui
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       └── ...
│   ├── lib
│   │   ├── apollo-client.ts
│   │   ├── queries.ts
│   │   └── api.ts
│   ├── shared
│   │   └── types
│   │       └── chat.ts
│   └── app
│       └── __tests__
│           ├── chat.test.tsx
│           └── ...
├── jest.config.js
├── jest.setup.ts
├── package.json
└── README.md
```

### DB Schema

<img src="public/db.png" width="100%" height="400">

The database is structured to manage user sessions and store messages associated with each session.

- documents: Contains the provided context split into vectors.
- chats: Contains messages from the user and assistant.
- session: Contains users sessions

### Clean Architecture

The project follows clean architecture principles to ensure separation of concerns and maintainability:

- API Layer: Contains all the API endpoints organized by feature (e.g., chat, session). Each endpoint is responsible for handling specific API requests and responses.
- Components Layer: Contains all the React components, organized by feature and UI elements. This layer is responsible for the presentation logic.
- Lib Layer: Contains utility functions and helpers that can be used across the application, including Apollo Client configuration and GraphQL queries.
- Shared Layer: Contains shared types and interfaces used throughout the application.
- App Layer: Contains application-specific logic, including tests and other configurations.

### Data Management Architecture

The application implements a hybrid data management approach:

- **Apollo Client**: Handles GraphQL queries and mutations for chat data, providing efficient caching and real-time updates.
- **React Query**: Manages server state synchronization, providing background updates, caching, and optimistic updates.
- **GraphQL**: Provides a type-safe query language for fetching chat messages and session data from Supabase.
- **Provider Pattern**: Uses ApolloProvider and ReactQueryProvider to wrap the application and provide data access throughout the component tree.

## Getting Started

### Prerequisites

- Envs: `OPENAI_API_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Node.js (v20 or higher)
- npm or yarn

### Installation

Clone the repository:

```sh
git clone https://github.com/mvmmarcus/ai-chatbot
cd ai-chatbot
```

Install dependencies:

```sh
npm install
# or
yarn install
```

#### Running the Development Server

Create a `.env.local` file and add all necessary environment variables.

Start the development server:

```sh
npm dev
# or
yarn dev
```

Open http://localhost:3000 with your browser to see the result.

#### Running Tests

Run the tests with Jest:

```sh
npm test
# or
yarn test
```

Start the production server:

```sh
npm start
# or
yarn start
```
