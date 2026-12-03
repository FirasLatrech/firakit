/** The hex value beside the panel title; it takes typing or a paste, and says what is chosen otherwise. */
export function HexField({ value, mix, draft, onDraft, onPick }: {
  value: string; mix: boolean; draft: string | null; onDraft: (draft: string | null) => void; onPick: (hex: string) => void;
}) {
  const bad = draft !== null && draft.length !== 6;
  return (
    <label className={`flex h-7 w-[92px] items-center gap-1 rounded-lg bg-panel px-2 font-mono text-[12px] focus-within:outline-2 ${bad ? "outline-2 outline-[#ef4444] focus-within:outline-[#ef4444]" : "focus-within:outline-accent"}`}>
      <span className="text-muted" aria-hidden="true">#</span>
      <input
        value={draft ?? value}
        placeholder={mix ? "mix" : "auto"}
        onChange={(e) => {
          const next = e.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6).toLowerCase();
          onDraft(next);
          if (next.length === 6) onPick(`#${next}`);
        }}
        onBlur={() => onDraft(null)}
        onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
        aria-label="Hex colour" aria-invalid={bad} spellCheck={false} autoComplete="off"
        className="hex-input w-full min-w-0 bg-transparent text-ink uppercase placeholder:text-muted"
      />
    </label>
  );
}
