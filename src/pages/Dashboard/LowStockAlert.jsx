import { Link } from "react-router-dom";
import Card from "../../ui/Card/Card";
import styles from "./LowStockAlert.module.css";

export default function LowStockAlert({ products }) {
  const low = products
    .filter((p) => Number(p.stock) < 10)
    .sort((a, b) => Number(a.stock) - Number(b.stock));

  return (
    <Card title="Low Stock Alert">
      {low.length === 0 ? (
        <div className={styles.empty}>All products have sufficient stock.</div>
      ) : (
        <div className={styles.list}>
          {low.map((p) => (
            <div key={p.id} className={styles.item}>
              <div className={styles.name}>
                <Link className={styles.link} to={`/products/${p.id}`}>
                  {p.name}
                </Link>
              </div>
              <div className={`${styles.stock} ${Number(p.stock) < 5 ? styles.critical : ""}`}>
                {p.stock}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

