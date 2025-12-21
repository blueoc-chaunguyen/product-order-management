import StatusBadge from "../../../ui/StatusBadge/StatusBadge";
import { formatCurrency } from "../../../utils/format";
import Button from "../../../ui/Button/Button";
import styles from "./ProductTable.module.css";

function truncate(text, max = 60) {
  const t = String(text || "");
  if (t.length <= max) return t;
  return `${t.slice(0, max)}…`;
}

function stockClass(stock) {
  const s = Number(stock);
  if (s < 10) return styles.stockRed;
  if (s <= 50) return styles.stockOrange;
  return styles.stockGreen;
}

export default function ProductTable({ products, onView, onEdit, onDelete }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <img className={styles.thumb} src={p.imageUrl} alt={p.name} />
              </td>
              <td>
                <button type="button" className={styles.linkBtn} onClick={() => onView(p.id)}>
                  {p.name}
                </button>
              </td>
              <td className={styles.desc}>{truncate(p.description)}</td>
              <td>{formatCurrency(p.price)}</td>
              <td className={stockClass(p.stock)}>{p.stock}</td>
              <td>
                <StatusBadge status={p.status} />
              </td>
              <td>
                <div className={styles.actions}>
                  <Button variant="secondary" onClick={() => onView(p.id)}>
                    View
                  </Button>
                  <Button variant="secondary" onClick={() => onEdit(p.id)}>
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => onDelete(p)}>
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

