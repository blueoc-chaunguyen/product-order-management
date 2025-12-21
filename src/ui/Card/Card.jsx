import styles from "./Card.module.css";

export default function Card({ title, right, children, className = "" }) {
  return (
    <section className={`${styles.card} ${className}`}>
      {title ? (
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {right ? <div>{right}</div> : null}
        </header>
      ) : null}
      <div className={styles.body}>{children}</div>
    </section>
  );
}

