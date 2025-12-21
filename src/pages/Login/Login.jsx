import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "../../ui/Button/Button";
import Input from "../../ui/Input/Input";
import useAuth from "../../state/useAuth";
import { validateEmail, validatePassword } from "../../utils/validators";
import styles from "./Login.module.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [remember, setRemember] = useState(true);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = useMemo(
    () => ({
      email: validateEmail(email),
      password: validatePassword(password)
    }),
    [email, password]
  );

  const isValid = !errors.email && !errors.password;
  const from = location.state?.from || "/dashboard";

  const onSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    setSubmitError("");
    if (!isValid) return;
    setIsSubmitting(true);
    try {
      await login({ email: email.trim(), password, remember });
      navigate(from, { replace: true });
    } catch (err) {
      setSubmitError(err?.message || "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={onSubmit}>
        <h1 className={styles.title}>Login</h1>
        <p className={styles.sub}>Use admin@example.com / admin123</p>

        {submitError ? <div className={styles.submitError}>{submitError}</div> : null}

        <Input
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={touched.email ? errors.email : ""}
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password ? errors.password : ""}
          required
          minLength={6}
        />

        <label className={styles.remember}>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember me
        </label>

        <Button type="submit" isLoading={isSubmitting} disabled={!isValid}>
          Sign in
        </Button>
      </form>
    </div>
  );
}

