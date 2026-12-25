/** A row of choices in one pill, with one of them picked. */
export function Segmented<T extends string>({ label, choices, value, onChange, className = "", children }: {
  label: string; choices: readonly T[]; value: T | null; onChange: (choice: T) => void; className?: string; children?: React.ReactNode;
}) {
  return (
    <div className={`tabs ${className}`} role="group" aria-label={label}>
      {children}
      {choices.map((choice) => (
        <button key={choice} type="button" aria-pressed={choice === value} onClick={() => onChange(choice)}>{choice}</button>
      ))}
    </div>
  );
}
