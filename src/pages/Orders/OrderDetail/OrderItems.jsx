import { formatCurrency } from "../../../utils/format";
import styles from "./OrderItems.module.css";

export default function OrderItems({ items }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, idx) => (
            <tr key={`${it.productId}-${idx}`}>
              <td className={styles.product}>
                <img className={styles.thumb} src={it.imageUrl} alt={it.name} />
                <div className={styles.name}>{it.name}</div>
              </td>
              <td>{it.quantity}</td>
              <td>{formatCurrency(it.price)}</td>
              <td>{formatCurrency(Number(it.price) * Number(it.quantity))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

