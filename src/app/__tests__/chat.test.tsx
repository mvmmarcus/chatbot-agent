import { render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { ChatComponent } from "@/components/chat";
import { Message } from "@/shared/types/chat";
import { createMockReadableStream } from "@/app/__mocks__/mockReadableStream";
import { toast } from "sonner";

jest.mock("next/navigation");

jest.mock("remark-gfm");

jest.mock("sonner", () => ({
  toast: {
    error: jest.fn(),
    success: jest.fn(),
  },
}));

Object.assign(navigator, {
  clipboard: {
    writeText: () => Promise.resolve(),
  },
});

describe("ChatComponent", () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  const historyMessages: Message[] = [
    {
      role: "user",
      content: "User question",
      created_at: "2025-02-11 22:21:50.83242",
    },
    {
      role: "assistant",
      content: "Assistant answer",
      created_at: "2025-02-11 22:21:50.83242",
    },
  ];

  test("renders correctly with messages", () => {
    render(<ChatComponent historyMessages={historyMessages} />);

    expect(screen.getByText("User question")).toBeInTheDocument();
    expect(screen.getByText("Assistant answer")).toBeInTheDocument();
  });

  test("renders correctly with no messages", () => {
    render(<ChatComponent historyMessages={[]} />);

    expect(screen.getByText("Ask something about Marcus!")).toBeInTheDocument();
    expect(screen.getByText("Suggestions:")).toBeInTheDocument();
    expect(screen.getByText("Who is Marcus?")).toBeInTheDocument();

    expect(screen.queryByText("User question")).not.toBeInTheDocument();
    expect(screen.queryByText("Assistant answer")).not.toBeInTheDocument();
  });

  test("should ask a question", async () => {
    const mockFetchResponse = {
      body: createMockReadableStream("response text"),
    };

    global.fetch = jest.fn().mockResolvedValue(mockFetchResponse);

    render(<ChatComponent historyMessages={historyMessages} />);

    const input = screen.getByRole("textbox");
    const submitButton = screen.getByLabelText("Send message");

    await userEvent.type(input, "Question");

    await userEvent.click(submitButton);

    const date = new Date();
    date.setMilliseconds(0);

    const newMessage = {
      content: "Question",
      role: "user",
      created_at: date.toISOString(),
    };
    const expectedBody = JSON.stringify({
      messages: [...historyMessages, newMessage],
    });

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith("/api/chat/create", {
      method: "POST",
      body: expectedBody,
    });
  });

  test("should get error asking a question", async () => {
    const mockFetchResponse = {
      body: null,
    };

    global.fetch = jest.fn().mockResolvedValue(mockFetchResponse);

    render(<ChatComponent historyMessages={historyMessages} />);

    const input = screen.getByRole("textbox");
    const submitButton = screen.getByLabelText("Send message");

    await userEvent.type(input, "Question");

    await userEvent.click(submitButton);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        "Failed to generate answer. Try again!"
      );
    });
  });

  test("updates message content correctly until the end of stream", async () => {
    const mockFetchResponse = {
      body: {
        getReader: () => ({
          read: jest
            .fn()
            .mockResolvedValueOnce({
              value: new TextEncoder().encode("response text"),
              done: false,
            })
            .mockResolvedValueOnce({
              value: new TextEncoder().encode(" continued"),
              done: false,
            })
            .mockResolvedValueOnce({
              done: true,
            }),
        }),
      },
    };

    global.fetch = jest.fn().mockResolvedValue(mockFetchResponse);

    render(<ChatComponent historyMessages={historyMessages} />);

    const input = screen.getByRole("textbox");
    const submitButton = screen.getByLabelText("Send message");

    await userEvent.type(input, "Question");
    await userEvent.click(submitButton);

    await waitFor(() => {
      const updatedMessage = screen.getByText("response text continued");
      expect(updatedMessage).toBeInTheDocument();
    });
  });

  test("should update the language model's context", async () => {
    const mockFetchResponse = {
      ok: true,
    };

    global.fetch = jest.fn().mockResolvedValue(mockFetchResponse);

    render(<ChatComponent historyMessages={historyMessages} />);

    const updateButton = screen.getByRole("button", {
      name: "Update context",
    });

    await userEvent.click(updateButton);

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        "Context updated successfully!"
      );
    });
  });

  test("should get error updating the language model's context", async () => {
    const mockFetchResponse = {
      ok: false,
    };

    global.fetch = jest.fn().mockResolvedValue(mockFetchResponse);

    render(<ChatComponent historyMessages={historyMessages} />);

    const updateButton = screen.getByRole("button", {
      name: "Update context",
    });

    await userEvent.click(updateButton);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        "Failed to update context. Try again!"
      );
    });
  });

  test("should copy answer to clipbard", async () => {
    const spy = jest.spyOn(navigator.clipboard, "writeText");

    render(<ChatComponent historyMessages={historyMessages} />);

    const answer = screen.getByText("Assistant answer");

    await userEvent.hover(answer);

    const copyButton = screen.getByLabelText("Copy to clipboard");

    await userEvent.click(copyButton);

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("Assistant answer");
  });
});
