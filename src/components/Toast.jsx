import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div role="status" className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 bg-ink px-6 py-3 text-xs uppercase tracking-widest2 text-ivory shadow-xl">
      <CheckCircle2 size={15} className="text-gold" /> {toast}
    </div>
  );
}