import { useMemo, useState } from "react";

export default function usePagination({ totalItems, pageSize = 10, initialPage = 1 }) {
  const [page, setPage] = useState(initialPage);

  const totalPages = Math.max(1, Math.ceil((totalItems || 0) / pageSize));

  const safePage = Math.min(Math.max(1, page), totalPages);
  const offset = (safePage - 1) * pageSize;

  const pageNumbers = useMemo(() => {
    const nums = [];
    for (let i = 1; i <= totalPages; i += 1) nums.push(i);
    return nums;
  }, [totalPages]);

  const goTo = (nextPage) => setPage(Number(nextPage));
  const next = () => setPage((p) => Math.min(totalPages, p + 1));
  const prev = () => setPage((p) => Math.max(1, p - 1));

  return {
    page: safePage,
    pageSize,
    totalPages,
    offset,
    pageNumbers,
    setPage: goTo,
    next,
    prev
  };
}

