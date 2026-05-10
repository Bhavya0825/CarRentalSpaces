export default function SearchBar({ query, onChange, placeholder = 'Search near me...' }) {
  return (
    <div className="rounded-3xl border border-slate-800/70 bg-slate-900/80 p-3 shadow-glass">
      <input
        value={query}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
      />
    </div>
  );
}
