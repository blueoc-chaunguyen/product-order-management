import { renderHook, waitFor } from "@testing-library/react";
import useFetch from "./useFetch";

test("useFetch resolves data", async () => {
  const { result } = renderHook(() => useFetch(async () => ["ok"], []));

  expect(result.current.isLoading).toBe(true);
  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.isLoading).toBe(false);
  expect(result.current.data).toEqual(["ok"]);
  expect(result.current.error).toBe("");
});

test("useFetch sets error on failure", async () => {
  const { result } = renderHook(() =>
    useFetch(async () => {
      throw new Error("Boom");
    }, [])
  );

  await waitFor(() => expect(result.current.isLoading).toBe(false));

  expect(result.current.isLoading).toBe(false);
  expect(result.current.error).toBe("Boom");
});
