import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../../ui/Card/Card";
import Button from "../../../ui/Button/Button";
import ProductForm from "../ProductForm/ProductForm";
import useForm from "../../../hooks/useForm";
import { validateProduct } from "../productValidation";
import { http, getApiErrorMessage } from "../../../api/http";
import styles from "./ProductCreate.module.css";

const initialValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  imageUrl: "",
  status: "Active"
};

export default function ProductCreate() {
  const navigate = useNavigate();
  const form = useForm({ initialValues, validate: validateProduct });
  const [submitError, setSubmitError] = useState("");
  const [notice, setNotice] = useState("");

  const onCancel = () => {
    const hasChanges = Object.keys(initialValues).some(
      (k) => String(form.values[k] ?? "") !== String(initialValues[k] ?? "")
    );
    if (hasChanges && !window.confirm("Discard changes?")) return;
    navigate("/products");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setNotice("");
    form.setAllTouched();
    if (!form.isValid) return;
    form.setIsSubmitting(true);
    try {
      const payload = {
        name: String(form.values.name).trim(),
        description: String(form.values.description).trim(),
        price: Number(form.values.price),
        stock: Number(form.values.stock),
        imageUrl: String(form.values.imageUrl).trim(),
        status: form.values.status,
        createdAt: new Date().toISOString()
      };
      const res = await http.post("/products", payload);
      setNotice("Product created successfully.");
      navigate(`/products/${res.data.id}`, { replace: true });
    } catch (err) {
      setSubmitError(getApiErrorMessage(err));
    } finally {
      form.setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>New Product</h1>
        <Button variant="secondary" onClick={() => navigate("/products")}>
          Back to Products
        </Button>
      </div>

      <Card title="Create Product">
        {submitError ? <div className={styles.error}>{submitError}</div> : null}
        {notice ? <div className={styles.notice}>{notice}</div> : null}
        <ProductForm
          values={form.values}
          errors={form.errors}
          touched={form.touched}
          onChange={form.onChange}
          onBlur={form.onBlur}
          onSubmit={onSubmit}
          onCancel={onCancel}
          isSubmitting={form.isSubmitting}
          isValid={form.isValid}
        />
      </Card>
    </div>
  );
}
