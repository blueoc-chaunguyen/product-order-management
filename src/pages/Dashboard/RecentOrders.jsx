import { Link, useNavigate } from "react-router-dom";
import Card from "../../ui/Card/Card";
import StatusBadge from "../../ui/StatusBadge/StatusBadge";
import styles from "./RecentOrders.module.css";
import { formatCurrency, formatDate } from "../../utils/format";
import Button from "../../ui/Button/Button";

export default function RecentOrders({ orders }) {
  const navigate = useNavigate();
  const recent = [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Card
      title="Recent Orders"
      right={
        <Button variant="secondary" onClick={() => navigate("/orders")}>
          View All Orders
        </Button>
      }
    >
      {recent.length === 0 ? (
        <div className={styles.empty}>No orders yet.</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link className={styles.link} to={`/orders/${o.id}`}>
                      #{o.id}
                    </Link>
                  </td>
                  <td>{o.customerName}</td>
                  <td>{formatCurrency(o.total)}</td>
                  <td>
                    <StatusBadge status={o.status} />
                  </td>
                  <td>{formatDate(o.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

