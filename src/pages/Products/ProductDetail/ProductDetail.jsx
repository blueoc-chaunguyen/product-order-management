import { Link, useNavigate, useParams } from "react-router-dom";
import { useMemo } from "react";
import useFetch from "../../../hooks/useFetch";
import Breadcrumbs from "../../../ui/Breadcrumbs/Breadcrumbs";
import Button from "../../../ui/Button/Button";
import Card from "../../../ui/Card/Card";
import Spinner from "../../../ui/Spinner/Spinner";
import StatusBadge from "../../../ui/StatusBadge/StatusBadge";
import { formatCurrency, formatDate } from "../../../utils/format";
import { http, getApiErrorMessage } from "../../../api/http";
import styles from "./ProductDetail.module.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const query = useFetch((client) => client.get(`/products/${id}`).then((r) => r.data), [id]);

  const crumbs = useMemo(
    () => [
      { label: "Home", to: "/dashboard" },
      { label: "Products", to: "/products" },
      { label: query.data?.name || `#${id}` }
    ],
    [id, query.data?.name]
  );

  const onDelete = async () => {
    if (!query.data) return;
    const ok = window.confirm(`Are you sure you want to delete "${query.data.name}"?`);
    if (!ok) return;
    try {
      await http.delete(`/products/${id}`);
      navigate("/products", { replace: true });
    } catch (e) {
      window.alert(getApiErrorMessage(e));
    }
  };

  if (query.isLoading) return <Spinner label="Loading product..." />;

  if (query.error) {
    return (
      <Card title="Product Detail">
        <div className={styles.notFound}>{query.error}</div>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={() => navigate("/products")}>
            Back to Products
          </Button>
        </div>
      </Card>
    );
  }

  const p = query.data;

  return (
    <div className={styles.page}>
      <Breadcrumbs items={crumbs} />

      <Card
        title={p.name}
        right={
          <div className={styles.headerActions}>
            <Button variant="secondary" onClick={() => navigate("/products")}>
              Back
            </Button>
            <Link to={`/products/${id}/edit`}>
              <Button variant="secondary">Edit</Button>
            </Link>
            <Button variant="danger" onClick={onDelete}>
              Delete
            </Button>
          </div>
        }
      >
        <div className={styles.content}>
          <img className={styles.image} src={p.imageUrl} alt={p.name} />
          <div className={styles.info}>
            <div className={styles.price}>{formatCurrency(p.price)}</div>
            <div className={styles.row}>
              <div className={styles.label}>Stock</div>
              <div className={styles.value}>{p.stock}</div>
            </div>
            <div className={styles.row}>
              <div className={styles.label}>Status</div>
              <div className={styles.value}>
                <StatusBadge status={p.status} />
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.label}>Created</div>
              <div className={styles.value}>{formatDate(p.createdAt)}</div>
            </div>
            <div className={styles.desc}>{p.description}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

