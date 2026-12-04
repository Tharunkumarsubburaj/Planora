import { Check } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-primary shadow-glow">
        <Check className="size-5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">Crimson Tasks</span>
    </div>
  );
}
