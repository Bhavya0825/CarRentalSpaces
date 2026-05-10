import { getAvailabilityStatus, formatCurrency } from '../utils/helpers.js';

export default function RentalCard({ space, isFavorite, onToggleFavorite, onBook }) {
  return (
    <div className="group overflow-hidden rounded-[32px] border border-slate-800/70 bg-slate-900/80 shadow-glass transition duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-sky-500/10">
      <div className="relative overflow-hidden">
        <img
          src={space.imageUrl}
          alt={space.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          onClick={() => onToggleFavorite(space.id)}
          className="absolute right-4 top-4 rounded-full border border-slate-800/80 bg-slate-950/85 p-3 text-slate-100 shadow-lg shadow-slate-950/30 transition hover:border-sky-400"
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-slate-100">{space.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{space.address}</p>
          </div>
          <div className="rounded-2xl bg-slate-800/90 px-3 py-1 text-sm text-sky-300">{space.rating} ★</div>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">{formatCurrency(space.pricePerHour)}</p>
            <p className="text-slate-500">per hour</p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
            <p className="font-semibold text-slate-100">{space.distance ? `${space.distance} km` : 'N/A'}</p>
            <p className="text-slate-500">distance</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
          <span className="rounded-3xl border border-slate-800/70 bg-slate-950/70 px-3 py-2">{getAvailabilityStatus(space.availableSlots)}</span>
          <span className="rounded-3xl border border-slate-800/70 bg-slate-950/70 px-3 py-2">{space.availableSlots} slots left</span>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onBook(space)}
            className="rounded-3xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Book Now
          </button>
          <span className="text-xs text-slate-500">Owner: {space.owner}</span>
        </div>
      </div>
    </div>
  );
}
