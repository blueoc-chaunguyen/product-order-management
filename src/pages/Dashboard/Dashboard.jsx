import useFetch from "../../hooks/useFetch";
import Card from "../../ui/Card/Card";
import Spinner from "../../ui/Spinner/Spinner";
import styles from "./Dashboard.module.css";
import StatsCard from "./StatsCard";
import RecentOrders from "./RecentOrders";
import LowStockAlert from "./LowStockAlert";
import Button from "../../ui/Button/Button";
import { formatCurrency } from "../../utils/format";

export default function Dashboard() {
  const productsQuery = useFetch((http) => http.get("/products").then((r) => r.data), []);
  const ordersQuery = useFetch((http) => http.get("/orders").then((r) => r.data), []);

  const isLoading = productsQuery.isLoading || ordersQuery.isLoading;
  const error = productsQuery.error || ordersQuery.error;

  const products = productsQuery.data || [];
  const orders = ordersQuery.data || [];

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "Pending").length;
  const revenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  const refresh = () => {
    productsQuery.refetch().catch(() => {});
    ordersQuery.refetch().catch(() => {});
  };

  if (isLoading) return <Spinner label="Loading dashboard..." />;

  if (error) {
    return (
      <Card
        title="Dashboard"
        right={
          <Button variant="secondary" onClick={refresh}>
            Refresh
          </Button>
        }
      >
        <div className={styles.error}>{error}</div>
      </Card>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <Button variant="secondary" onClick={refresh}>
          Refresh
        </Button>
      </div>

      <div className={styles.stats}>
        <StatsCard title="Total Products" value={totalProducts} icon="◼︎" />
        <StatsCard title="Total Orders" value={totalOrders} icon="≡" />
        <StatsCard title="Pending Orders" value={pendingOrders} icon="…" variant="warning" />
        <StatsCard title="Revenue" value={formatCurrency(revenue)} icon="$" />
      </div>

      <div className={styles.grid}>
        <RecentOrders orders={orders} />
        <LowStockAlert products={products} />
      </div>
    </div>
  );
}

