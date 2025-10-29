import { useEffect, useMemo, useState } from "react";

const useDebounce = (value, ms = 400) => {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
};

export default function EventFilters({ venues = [], onChange }) {
  const [q, setQ] = useState("");
  const [venue, setVenue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  const debounced = useDebounce({ q, venue, dateFrom, dateTo, priceMin, priceMax });

  useEffect(() => {
    onChange?.({
      q: debounced.q?.trim() || "",
      venue: debounced.venue || "",
      dateFrom: debounced.dateFrom || "",
      dateTo: debounced.dateTo || "",
      priceMin: debounced.priceMin ? Number(debounced.priceMin) : undefined,
      priceMax: debounced.priceMax ? Number(debounced.priceMax) : undefined,
    });
  }, [debounced, onChange]);

  const canClear = useMemo(
    () => q || venue || dateFrom || dateTo || priceMin || priceMax,
    [q, venue, dateFrom, dateTo, priceMin, priceMax]
  );

  const clear = () => {
    setQ(""); setVenue(""); setDateFrom(""); setDateTo(""); setPriceMin(""); setPriceMax("");
  };

  return (
    <div className="bg-base-200 rounded-2xl p-4 md:p-5 shadow">
      <div className="grid gap-3 md:grid-cols-6">
        <label className="form-control md:col-span-2">
          <span className="label-text">Buscar</span>
          <input
            className="input input-bordered"
            placeholder="Evento, artista, género..."
            value={q}
            onChange={(e)=>setQ(e.target.value)}
          />
        </label>

        <label className="form-control">
          <span className="label-text">Lugar</span>
          <select className="select select-bordered" value={venue} onChange={(e)=>setVenue(e.target.value)}>
            <option value="">Todos</option>
            {venues.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>
        </label>

        <label className="form-control">
          <span className="label-text">Desde</span>
          <input className="input input-bordered" type="date" value={dateFrom} onChange={(e)=>setDateFrom(e.target.value)} />
        </label>

        <label className="form-control">
          <span className="label-text">Hasta</span>
          <input className="input input-bordered" type="date" value={dateTo} onChange={(e)=>setDateTo(e.target.value)} />
        </label>

        <div className="grid grid-cols-2 gap-2">
          <label className="form-control">
            <span className="label-text">Precio mín</span>
            <input className="input input-bordered" type="number" min="0" value={priceMin} onChange={(e)=>setPriceMin(e.target.value)} />
          </label>
          <label className="form-control">
            <span className="label-text">Precio máx</span>
            <input className="input input-bordered" type="number" min="0" value={priceMax} onChange={(e)=>setPriceMax(e.target.value)} />
          </label>
        </div>
      </div>

      {canClear ? (
        <div className="mt-3">
          <button className="btn btn-sm btn-ghost" onClick={clear}>Limpiar filtros</button>
        </div>
      ) : null}
    </div>
  );
}
