interface DurationFieldProps {
  mode: "focus" | "break";
  value: string;
  error: string;
  disabled: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
}

export const DurationField = ({
  mode,
  value,
  error,
  disabled,
  onChange,
  onSave
}: DurationFieldProps) => {
  const label = mode === "focus" ? "集中時間（分）" : "休憩時間（分）";
  const max = mode === "focus" ? 180 : 60;

  return (
    <div className="duration-field">
      <label className="field-label">
        <span>{label}</span>
        <input
          aria-describedby={error ? "duration-error" : undefined}
          disabled={disabled}
          max={max}
          min={1}
          onChange={(event) => onChange(event.target.value)}
          type="number"
          value={value}
        />
      </label>
      <button
        className="secondary-button"
        disabled={disabled}
        onClick={onSave}
        type="button"
      >
        設定を保存
      </button>
      {error && (
        <p className="error-message" id="duration-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
