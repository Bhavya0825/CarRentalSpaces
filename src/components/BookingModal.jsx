import { useMemo, useState } from 'react';
import { formatCurrency } from '../utils/helpers.js';

export default function BookingModal({ open, onClose, space, onSubmit, loading }) {
  const [userName, setUserName] = useState('');
  const [carNumber, setCarNumber] = useState('');
  const [duration, setDuration] = useState(1);
  const [startTime, setStartTime] = useState('');

  const totalPrice = useMemo(() => space ? duration * space.pricePerHour : 0, [duration, space]);

  if (!open || !space) return null;

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ userName, carNumber, duration, startTime, totalPrice });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[32px] border border-slate-800/80 bg-slate-900/95 p-6 shadow-glass">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-100">Book {space.name}</h2>
            <p className="text-sm text-slate-400">Reserve your slot and confirm your ride plan.</p>
          </div>
          <button onClick={onClose} className="text-slate-300 transition hover:text-white">Close</button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Your Name</span>
              <input
                value={userName}
                onChange={(event) => setUserName(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span>Car Number</span>
              <input
                value={carNumber}
                onChange={(event) => setCarNumber(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
              />
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 text-sm text-slate-300">
              <span>Duration (hours)</span>
              <input
                type="number"
                min="1"
                value={duration}
                onChange={(event) => setDuration(Number(event.target.value))}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
              <span>Start Time</span>
              <input
                type="datetime-local"
                value={startTime}
                onChange={(event) => setStartTime(event.target.value)}
                required
                className="w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-slate-100 focus:outline-none"
              />
            </label>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-4 text-slate-300">
            <p className="text-sm text-slate-400">Total Price</p>
            <p className="mt-1 text-2xl font-semibold text-slate-100">{formatCurrency(totalPrice)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-3xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
            <button type="button" onClick={onClose} className="rounded-3xl border border-slate-700 px-6 py-3 text-sm text-slate-200 transition hover:bg-slate-800/80">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
