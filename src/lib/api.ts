type ApiMethods = "GET" | "POST" | "PUT" | "DELETE";

async function request<T>(
  endpoint: string,
  method: ApiMethods,
  data?: unknown
): Promise<T | undefined> {
  const BASE_URL = window.location.origin;

  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: data ? JSON.stringify(data) : undefined,
    });

    return handleResponse<T>(response);
  } catch (error) {
    handleError(error);
  }
}

async function handleResponse<T>(response: Response): Promise<T | undefined> {
  return response.json();
}

function handleError(error: unknown) {
  console.error("API Error:", error);
  throw error;
}

export const apiHelper = {
  async get<T>(endpoint: string): Promise<T | undefined> {
    try {
      return request<T>(endpoint, "GET");
    } catch (error) {
      handleError(error);
    }
  },

  async post(endpoint: string, data: unknown) {
    return request(endpoint, "POST", data);
  },

  async put(endpoint: string, data: unknown) {
    return request(endpoint, "PUT", data);
  },

  async delete(endpoint: string) {
    return request(endpoint, "DELETE");
  },
};
