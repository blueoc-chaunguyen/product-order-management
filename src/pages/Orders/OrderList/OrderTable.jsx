import { Link } from "react-router-dom";
import StatusBadge from "../../../ui/StatusBadge/StatusBadge";
import { formatCurrency, formatDate } from "../../../utils/format";
import Button from "../../../ui/Button/Button";
import styles from "./OrderTable.module.css";

export default function OrderTable({ orders }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>
                <Link className={styles.link} to={`/orders/${o.id}`}>
                  #{o.id}
                </Link>
              </td>
              <td>{o.customerName}</td>
              <td>{formatDate(o.createdAt)}</td>
              <td>{formatCurrency(o.total)}</td>
              <td>
                <StatusBadge status={o.status} />
              </td>
              <td>
                <Link to={`/orders/${o.id}`}>
                  <Button variant="secondary">View</Button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

