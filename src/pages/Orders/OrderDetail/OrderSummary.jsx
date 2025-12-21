import { formatCurrency } from "../../../utils/format";
import styles from "./OrderSummary.module.css";

export default function OrderSummary({ subtotal, shippingFee, total }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.label}>Subtotal</div>
        <div className={styles.value}>{formatCurrency(subtotal)}</div>
      </div>
      <div className={styles.row}>
        <div className={styles.label}>Shipping</div>
        <div className={styles.value}>{formatCurrency(shippingFee)}</div>
      </div>
      <div className={styles.totalRow}>
        <div className={styles.totalLabel}>Total</div>
        <div className={styles.totalValue}>{formatCurrency(total)}</div>
      </div>
    </div>
  );
}

