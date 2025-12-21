import styles from "./Pagination.module.css";

export default function Pagination({ page, totalPages, pageNumbers, onPrev, onNext, onGoTo, label }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.label}>{label}</div>
      <div className={styles.controls}>
        <button type="button" className={styles.btn} onClick={onPrev} disabled={page <= 1}>
          Previous
        </button>
        <div className={styles.pages}>
          {pageNumbers.map((n) => (
            <button
              key={n}
              type="button"
              className={`${styles.page} ${n === page ? styles.active : ""}`}
              onClick={() => onGoTo(n)}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.btn}
          onClick={onNext}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

