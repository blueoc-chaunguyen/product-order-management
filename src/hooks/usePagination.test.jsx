import { act, renderHook } from "@testing-library/react";
import usePagination from "./usePagination";

test("usePagination computes pages and offsets", () => {
  const { result } = renderHook(() => usePagination({ totalItems: 25, pageSize: 10, initialPage: 1 }));
  expect(result.current.totalPages).toBe(3);
  expect(result.current.page).toBe(1);
  expect(result.current.offset).toBe(0);
});

test("usePagination next/prev and goTo", () => {
  const { result } = renderHook(() => usePagination({ totalItems: 25, pageSize: 10, initialPage: 1 }));

  act(() => result.current.next());
  expect(result.current.page).toBe(2);
  expect(result.current.offset).toBe(10);

  act(() => result.current.setPage(3));
  expect(result.current.page).toBe(3);
  expect(result.current.offset).toBe(20);

  act(() => result.current.prev());
  expect(result.current.page).toBe(2);
});

