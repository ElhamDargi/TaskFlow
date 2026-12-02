const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function apiClient(
  endpoint: string,
  options?: RequestInit
): Promise<Response> {
  try {
    return await fetch(`${API_BASE_URL}${endpoint}`, options);
  } catch {
    throw new Error("Unable to connect to the server. Please try again.");
  }
}