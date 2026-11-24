export function ProgressBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <progress
      aria-label={label}
      value={value}
      max={100}
      className={`progress-bar ${color}`}
    >
      {value}%
    </progress>
  );
}
