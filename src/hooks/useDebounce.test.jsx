import { act, renderHook } from "@testing-library/react";
import useDebounce from "./useDebounce";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test("useDebounce delays value update", () => {
  const { result, rerender } = renderHook(({ value }) => useDebounce(value, 500), {
    initialProps: { value: "a" }
  });

  expect(result.current).toBe("a");

  rerender({ value: "ab" });
  expect(result.current).toBe("a");

  act(() => {
    jest.advanceTimersByTime(499);
  });
  expect(result.current).toBe("a");

  act(() => {
    jest.advanceTimersByTime(1);
  });
  expect(result.current).toBe("ab");
});

