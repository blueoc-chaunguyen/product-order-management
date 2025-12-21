import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useDebounce from "../../../hooks/useDebounce";
import useFetch from "../../../hooks/useFetch";
import usePagination from "../../../hooks/usePagination";
import Button from "../../../ui/Button/Button";
import Card from "../../../ui/Card/Card";
import Modal from "../../../ui/Modal/Modal";
import Pagination from "../../../ui/Pagination/Pagination";
import SearchInput from "../../../ui/SearchInput/SearchInput";
import Spinner from "../../../ui/Spinner/Spinner";
import ProductTable from "./ProductTable";
import styles from "./ProductList.module.css";
import { http } from "../../../api/http";

export default function ProductList() {
  const navigate = useNavigate();
  const { data, setData, isLoading, error, refetch } = useFetch(
    (http) => http.get("/products").then((r) => r.data),
    []
  );

  const products = data || [];
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const debouncedSearch = useDebounce(search, 500);
  const isSearching = search !== debouncedSearch;
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return products.filter((p) => {
      const matchName = q ? String(p.name).toLowerCase().includes(q) : true;
      const matchStatus = status === "All" ? true : p.status === status;
      return matchName && matchStatus;
    });
  }, [products, debouncedSearch, status]);

  const pager = usePagination({ totalItems: filtered.length, pageSize: 10, initialPage: 1 });
  const paged = filtered.slice(pager.offset, pager.offset + pager.pageSize);
  const start = filtered.length === 0 ? 0 : pager.offset + 1;
  const end = Math.min(filtered.length, pager.offset + pager.pageSize);

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setNotice("");
    pager.setPage(1);
  };

  const onConfirmDelete = async () => {
    const target = deleteTarget;
    if (!target) return;
    setNotice("");
    try {
      await http.delete(`/products/${target.id}`);
      setData((items) => (items || []).filter((p) => p.id !== target.id));
      setNotice(`Deleted "${target.name}".`);
      setDeleteTarget(null);
    } catch (e) {
      setNotice("Failed to delete product.");
    }
  };

  if (isLoading) return <Spinner label="Loading products..." />;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Products</h1>
          <div className={styles.sub}>Total: {products.length}</div>
        </div>
        <Button onClick={() => navigate("/products/new")}>New Product</Button>
      </div>

      <Card title="Filters" right={<Button variant="secondary" onClick={clearFilters}>Clear</Button>}>
        <div className={styles.filters}>
          <SearchInput
            label="Search by name"
            value={search}
            onChange={(v) => {
              setSearch(v);
              pager.setPage(1);
            }}
            placeholder="Type product name..."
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
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
        </div>
      </Card>

      <Card
        title="Product List"
        right={
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => refetch().catch(() => {})}>
              Refresh
            </Button>
          </div>
        }
      >
        {error ? <div className={styles.error}>{error}</div> : null}
        {notice ? <div className={styles.notice}>{notice}</div> : null}

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div>No products found.</div>
            <Link to="/products/new">
              <Button>Add First Product</Button>
            </Link>
          </div>
        ) : (
          <>
            <ProductTable
              products={paged}
              onView={(id) => navigate(`/products/${id}`)}
              onEdit={(id) => navigate(`/products/${id}/edit`)}
              onDelete={(p) => setDeleteTarget(p)}
            />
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

      {deleteTarget ? (
        <Modal title="Delete product" onClose={() => setDeleteTarget(null)}>
          <div className={styles.modalBody}>
            <div>Are you sure you want to delete "{deleteTarget.name}"?</div>
            <div className={styles.modalActions}>
              <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={onConfirmDelete}>
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
