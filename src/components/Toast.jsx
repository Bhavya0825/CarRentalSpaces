export default function Toast({ type = 'success', message = '' }) {
  const bgClass = type === 'error' ? 'bg-rose-500/95' : 'bg-sky-500/95';
  return (
    <div className={`${bgClass} fixed bottom-6 right-6 z-50 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-slate-950/20`}>
      {message}
    </div>
  );
}
