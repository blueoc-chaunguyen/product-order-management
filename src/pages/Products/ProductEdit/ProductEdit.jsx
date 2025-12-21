import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card from "../../../ui/Card/Card";
import Button from "../../../ui/Button/Button";
import Spinner from "../../../ui/Spinner/Spinner";
import ProductForm from "../ProductForm/ProductForm";
import useForm from "../../../hooks/useForm";
import { validateProduct } from "../productValidation";
import { getApiErrorMessage, http } from "../../../api/http";
import styles from "./ProductEdit.module.css";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loadError, setLoadError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadedProduct, setLoadedProduct] = useState(null);

  const form = useForm({
    initialValues: { name: "", description: "", price: "", stock: "", imageUrl: "", status: "Active" },
    validate: validateProduct
  });

  useEffect(() => {
    setIsLoading(true);
    setLoadError("");
    http
      .get(`/products/${id}`)
      .then((r) => {
        const p = r.data;
        setLoadedProduct(p);
        form.reset({
          name: p.name || "",
          description: p.description || "",
          price: String(p.price ?? ""),
          stock: String(p.stock ?? ""),
          imageUrl: p.imageUrl || "",
          status: p.status || "Active"
        });
      })
      .catch((e) => setLoadError(getApiErrorMessage(e)))
      .finally(() => setIsLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const onCancel = () => {
    if (window.confirm("Discard changes?")) navigate(`/products/${id}`);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    form.setAllTouched();
    if (!form.isValid) return;
    form.setIsSubmitting(true);
    try {
      const payload = {
        id: loadedProduct?.id ?? Number(id),
        name: String(form.values.name).trim(),
        description: String(form.values.description).trim(),
        price: Number(form.values.price),
        stock: Number(form.values.stock),
        imageUrl: String(form.values.imageUrl).trim(),
        status: form.values.status,
        createdAt: loadedProduct?.createdAt || new Date().toISOString()
      };
      await http.put(`/products/${id}`, payload);
      navigate(`/products/${id}`, { replace: true });
    } catch (err) {
      setSubmitError(getApiErrorMessage(err));
    } finally {
      form.setIsSubmitting(false);
    }
  };

  if (isLoading) return <Spinner label="Loading product..." />;

  if (loadError) {
    return (
      <Card title="Edit Product">
        <div className={styles.error}>{loadError}</div>
        <Button variant="secondary" onClick={() => navigate("/products")}>
          Back to Products
        </Button>
      </Card>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Edit Product</h1>
        <Button variant="secondary" onClick={() => navigate(`/products/${id}`)}>
          Back to Detail
        </Button>
      </div>

      <Card title="Update Product">
        {submitError ? <div className={styles.error}>{submitError}</div> : null}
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
