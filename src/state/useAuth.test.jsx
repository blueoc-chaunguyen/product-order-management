import { act, renderHook } from "@testing-library/react";
import React from "react";
import { AuthProvider } from "./AuthContext";
import useAuth from "./useAuth";

function wrapper({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}

beforeEach(() => {
  localStorage.clear();
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test("login success sets user and persists when remember=true", async () => {
  const { result } = renderHook(() => useAuth(), { wrapper });

  await act(async () => {
    const p = result.current.login({ email: "admin@example.com", password: "admin123", remember: true });
    jest.advanceTimersByTime(500);
    await p;
  });

  expect(result.current.isAuthenticated).toBe(true);
  expect(result.current.user.email).toBe("admin@example.com");
  expect(localStorage.getItem("oms.auth.user")).toContain("admin@example.com");
});

test("logout clears user and localStorage", async () => {
  const { result } = renderHook(() => useAuth(), { wrapper });

  await act(async () => {
    const p = result.current.login({ email: "admin@example.com", password: "admin123", remember: true });
    jest.advanceTimersByTime(500);
    await p;
  });

  act(() => {
    result.current.logout();
  });

  expect(result.current.isAuthenticated).toBe(false);
  expect(localStorage.getItem("oms.auth.user")).toBeNull();
});

