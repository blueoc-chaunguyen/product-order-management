import axios from "axios";

export const http = axios.create({
  baseURL: "http://localhost:3001",
  timeout: 8000,
  headers: {
    "Content-Type": "application/json"
  }
});

export function getApiErrorMessage(error) {
  if (!error) return "Unknown error";

  if (error.code === "ECONNABORTED") return "Request timed out. Please try again.";
  if (error.message === "Network Error") return "Network error. Is the API server running?";

  const status = error.response?.status;
  if (status === 404) return "Resource not found (404).";
  if (status >= 500) return "Server error. Please try again later.";

  return error.response?.data?.message || error.message || "Request failed.";
}

