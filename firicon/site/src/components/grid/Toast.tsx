import { Icon } from "@/components/Icon";

export function Toast({ text }: { text: string }) {
  return (
    <div role="status" className="toast-in fixed bottom-6 left-1/2 z-[60] flex items-center gap-2 rounded-full bg-ink py-2.5 pr-4 pl-3 text-[14px] text-page shadow-lg">
      <span className="grid size-5 place-items-center rounded-full bg-page/15">
        <Icon name="check" size={12} opacity={0.55} />
      </span>
      {text}
    </div>
  );
}
