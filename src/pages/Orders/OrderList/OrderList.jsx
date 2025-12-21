import { useMemo, useState } from "react";
import useDebounce from "../../../hooks/useDebounce";
import useFetch from "../../../hooks/useFetch";
import usePagination from "../../../hooks/usePagination";
import Card from "../../../ui/Card/Card";
import SearchInput from "../../../ui/SearchInput/SearchInput";
import Spinner from "../../../ui/Spinner/Spinner";
import Pagination from "../../../ui/Pagination/Pagination";
import Button from "../../../ui/Button/Button";
import OrderTable from "./OrderTable";
import styles from "./OrderList.module.css";

export default function OrderList() {
  const { data, isLoading, error, refetch } = useFetch((http) => http.get("/orders").then((r) => r.data), []);
  const orders = data || [];

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const debouncedSearch = useDebounce(search, 500);
  const isSearching = search !== debouncedSearch;

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const byStatus = (o) => (status === "All" ? true : o.status === status);
    const bySearch = (o) => {
      if (!q) return true;
      const idMatch = String(o.id).toLowerCase().includes(q);
      const nameMatch = String(o.customerName || "").toLowerCase().includes(q);
      return idMatch || nameMatch;
    };
    return [...orders]
      .filter((o) => byStatus(o) && bySearch(o))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [orders, debouncedSearch, status]);

  const pager = usePagination({ totalItems: filtered.length, pageSize: 10, initialPage: 1 });
  const paged = filtered.slice(pager.offset, pager.offset + pager.pageSize);
  const start = filtered.length === 0 ? 0 : pager.offset + 1;
  const end = Math.min(filtered.length, pager.offset + pager.pageSize);

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    pager.setPage(1);
  };

  if (isLoading) return <Spinner label="Loading orders..." />;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Orders</h1>
          <div className={styles.sub}>Total: {orders.length}</div>
        </div>
        <div className={styles.headerActions}>
          <Button variant="secondary" onClick={clearFilters}>
            Clear Filters
          </Button>
          <Button variant="secondary" onClick={() => refetch().catch(() => {})}>
            Refresh
          </Button>
        </div>
      </div>

      <Card title="Filters">
        <div className={styles.filters}>
          <SearchInput
            label="Search by Order ID or Customer"
            value={search}
            onChange={(v) => {
              setSearch(v);
              pager.setPage(1);
            }}
            placeholder="e.g. 1002 or Nguyen..."
            right={isSearching ? <span className={styles.searching}>searching...</span> : null}
          />
          <label className={styles.selectWrap}>
            <div className={styles.selectLabel}>Status</div>
            <select
              className={styles.select}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                pager.setPage(1);
              }}
            >
              <option value="All">All</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </label>
        </div>
      </Card>

      <Card title="Order List">
        {error ? <div className={styles.error}>{error}</div> : null}
        {filtered.length === 0 ? (
          <div className={styles.empty}>No orders found.</div>
        ) : (
          <>
            <OrderTable orders={paged} />
            <Pagination
              page={pager.page}
              totalPages={pager.totalPages}
              pageNumbers={pager.pageNumbers}
              onPrev={pager.prev}
              onNext={pager.next}
              onGoTo={pager.setPage}
              label={`Showing ${start}-${end} of ${filtered.length}`}
            />
          </>
        )}
      </Card>
    </div>
  );
}

