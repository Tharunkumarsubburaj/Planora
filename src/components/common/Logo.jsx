import { Check } from 'lucide-react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img
        src='/favicon-96x96.png'
        className='size-10'
      />
      <p className="text-off-white font-display text-xl font-semibold tracking-tight">Planora</p>
    </div>
  );
}
