import Input from "../Input/Input";

export default function SearchInput({ label = "Search", value, onChange, placeholder, error, right }) {
  return (
    <div style={{ display: "grid", gap: 6 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "var(--muted)" }}>{label}</div>
        {right}
      </div>
      <Input
        aria-label={label}
        label={null}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        error={error}
      />
    </div>
  );
}

