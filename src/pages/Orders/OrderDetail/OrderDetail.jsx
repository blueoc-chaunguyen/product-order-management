import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useFetch from "../../../hooks/useFetch";
import Breadcrumbs from "../../../ui/Breadcrumbs/Breadcrumbs";
import Card from "../../../ui/Card/Card";
import Spinner from "../../../ui/Spinner/Spinner";
import StatusBadge from "../../../ui/StatusBadge/StatusBadge";
import Button from "../../../ui/Button/Button";
import { formatDate } from "../../../utils/format";
import { getApiErrorMessage, http } from "../../../api/http";
import OrderItems from "./OrderItems";
import OrderSummary from "./OrderSummary";
import OrderTimeline from "./OrderTimeline";
import StatusUpdateDropdown from "./StatusUpdateDropdown";
import styles from "./OrderDetail.module.css";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const query = useFetch((client) => client.get(`/orders/${id}`).then((r) => r.data), [id]);

  const crumbs = useMemo(
    () => [
      { label: "Home", to: "/dashboard" },
      { label: "Orders", to: "/orders" },
      { label: query.data ? `#${query.data.id}` : `#${id}` }
    ],
    [id, query.data]
  );

  const onUpdateStatus = async (nextStatus) => {
    if (!query.data) return;
    const ok = window.confirm(`Change status to "${nextStatus}"?`);
    if (!ok) return;

    setNotice("");
    setUpdateError("");
    setIsUpdating(true);

    const prev = query.data;
    const now = new Date().toISOString();
    const next = {
      ...prev,
      status: nextStatus,
      updatedAt: now,
      timeline: [...(prev.timeline || []), { date: now, status: nextStatus }]
    };

    query.setData(next);

    try {
      await http.put(`/orders/${id}`, next);
      setNotice("Order updated successfully.");
    } catch (e) {
      setUpdateError(getApiErrorMessage(e));
      query.setData(prev);
    } finally {
      setIsUpdating(false);
    }
  };

  const onPrint = () => window.print();

  if (query.isLoading) return <Spinner label="Loading order..." />;

  if (query.error) {
    return (
      <Card title="Order Detail">
        <div className={styles.error}>{query.error}</div>
        <Button variant="secondary" onClick={() => navigate("/orders")}>
          Back to Orders
        </Button>
      </Card>
    );
  }

  const order = query.data;

  return (
    <div className={styles.page}>
      <Breadcrumbs items={crumbs} />

      <div className={styles.header}>
        <h1 className={styles.title}>Order #{order.id}</h1>
        <div className={styles.headerActions}>
          <Button variant="secondary" onClick={() => navigate("/orders")}>
            Back
          </Button>
          <Button variant="secondary" onClick={onPrint}>
            Print
          </Button>
        </div>
      </div>

      {notice ? <div className={styles.notice}>{notice}</div> : null}
      {updateError ? <div className={styles.error}>{updateError}</div> : null}

      <div className={styles.grid}>
        <Card title="Order Information">
          <div className={styles.kv}>
            <div className={styles.k}>Order ID</div>
            <div className={styles.v}>#{order.id}</div>
            <div className={styles.k}>Order date</div>
            <div className={styles.v}>{formatDate(order.createdAt)}</div>
            <div className={styles.k}>Current status</div>
            <div className={styles.v}>
              <StatusBadge status={order.status} />
            </div>
            <div className={styles.k}>Last updated</div>
            <div className={styles.v}>{formatDate(order.updatedAt)}</div>
          </div>
        </Card>

        <Card title="Customer Information">
          <div className={styles.kv}>
            <div className={styles.k}>Name</div>
            <div className={styles.v}>{order.customerName}</div>
            <div className={styles.k}>Email</div>
            <div className={styles.v}>{order.customerEmail}</div>
          </div>
        </Card>
      </div>

      <Card title="Order Items">
        <OrderItems items={order.items || []} />
      </Card>

      <div className={styles.bottomGrid}>
        <Card title="Order Summary">
          <OrderSummary subtotal={order.subtotal} shippingFee={order.shippingFee} total={order.total} />
        </Card>

        <Card title="Update Status">
          <StatusUpdateDropdown
            currentStatus={order.status}
            onUpdate={onUpdateStatus}
            isUpdating={isUpdating}
          />
        </Card>
      </div>

      <Card title="Timeline">
        <OrderTimeline timeline={order.timeline} />
      </Card>
    </div>
  );
}
