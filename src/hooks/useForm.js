import { useMemo, useState } from "react";

export default function useForm({ initialValues, validate }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = useMemo(() => validate(values), [validate, values]);
  const isValid = Object.values(errors).every((msg) => !msg);

  const onChange = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const onBlur = (name) => setTouched((t) => ({ ...t, [name]: true }));

  const setAllTouched = () => {
    const all = {};
    Object.keys(values).forEach((k) => {
      all[k] = true;
    });
    setTouched(all);
  };

  const reset = (nextValues = initialValues) => {
    setValues(nextValues);
    setTouched({});
    setIsSubmitting(false);
  };

  return {
    values,
    setValues,
    touched,
    errors,
    isValid,
    isSubmitting,
    setIsSubmitting,
    onChange,
    onBlur,
    setAllTouched,
    reset
  };
}

