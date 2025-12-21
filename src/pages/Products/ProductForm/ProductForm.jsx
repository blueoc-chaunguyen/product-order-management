import Button from "../../../ui/Button/Button";
import FormInput from "../../../ui/form/FormInput";
import FormSelect from "../../../ui/form/FormSelect";
import FormTextarea from "../../../ui/form/FormTextarea";
import styles from "./ProductForm.module.css";

export default function ProductForm({
  values,
  errors,
  touched,
  onChange,
  onBlur,
  onSubmit,
  onCancel,
  isSubmitting,
  isValid
}) {
  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.grid}>
        <FormInput
          label="Name"
          name="name"
          value={values.name}
          onChange={(e) => onChange("name", e.target.value)}
          onBlur={() => onBlur("name")}
          error={touched.name ? errors.name : ""}
          required
          maxLength={100}
        />
        <FormInput
          label="Price"
          name="price"
          type="number"
          step="0.01"
          value={values.price}
          onChange={(e) => onChange("price", e.target.value)}
          onBlur={() => onBlur("price")}
          error={touched.price ? errors.price : ""}
          required
        />
        <FormInput
          label="Stock"
          name="stock"
          type="number"
          step="1"
          value={values.stock}
          onChange={(e) => onChange("stock", e.target.value)}
          onBlur={() => onBlur("stock")}
          error={touched.stock ? errors.stock : ""}
          required
        />
        <FormSelect
          label="Status"
          name="status"
          value={values.status}
          onChange={(e) => onChange("status", e.target.value)}
          onBlur={() => onBlur("status")}
          error={touched.status ? errors.status : ""}
          options={[
            { value: "Active", label: "Active" },
            { value: "Inactive", label: "Inactive" }
          ]}
        />
        <div className={styles.full}>
          <FormTextarea
            label="Description"
            name="description"
            value={values.description}
            onChange={(e) => onChange("description", e.target.value)}
            onBlur={() => onBlur("description")}
            error={touched.description ? errors.description : ""}
            required
            maxLength={500}
          />
        </div>
        <div className={styles.full}>
          <FormInput
            label="Image URL"
            name="imageUrl"
            value={values.imageUrl}
            onChange={(e) => onChange("imageUrl", e.target.value)}
            onBlur={() => onBlur("imageUrl")}
            error={touched.imageUrl ? errors.imageUrl : ""}
            required
            placeholder="https://..."
          />
          {values.imageUrl ? (
            <div className={styles.previewWrap}>
              <img className={styles.preview} src={values.imageUrl} alt="Preview" />
            </div>
          ) : null}
        </div>
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting} disabled={!isValid}>
          Submit
        </Button>
      </div>
    </form>
  );
}

