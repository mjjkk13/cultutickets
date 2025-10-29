import { useEffect, useMemo, useState, useCallback } from "react";

/**
 * Props esperadas:
 * 
 * @param {Array} sections 
 *  [
 *    {
 *      id: string,
 *      name: string,
 *      price: number,
 *      layout: { rows: number, cols: number }
 *    }
 *  ]
 * 
 * @param {Object} takenSeats 
 *  Estructura flexible con asientos ocupados o en hold:
 *  {
 *    [sectionId]: new Set(["1-5","2-6"])  // preferido
 *    [sectionId]: ["1-5","2-6"]
 *    [sectionId]: { "1-5": true, "2-6": true }
 *  }
 * 
 * @param {Object} selected 
 *  Estado controlado desde el padre:
 *  { sectionId: string, seats: [{ row: number, seat: number }] }
 * 
 * @param {Function} onChange 
 *  Callback ejecutado al seleccionar o deseleccionar asientos.
 *  Devuelve: { sectionId, seats }
 * 
 * @param {Function} onSelectSection 
 *  Callback opcional cuando el usuario cambia de sección.
 * 
 * @param {String} initialSectionId 
 *  ID de la sección que se mostrará por defecto.
 * 
 * @param {Number} maxSelect 
 *  Límite máximo de asientos seleccionables. (default: 8)
 * 
 * @param {Boolean} disabled 
 *  Deshabilita la interacción (modo lectura).
 */

export default function SeatSelector({
  sections = [],
  takenSeats = {},
  selected,
  onChange,
  onSelectSection,
  initialSectionId,
  maxSelect = 8,
  disabled = false,
}) {
  // Normaliza los asientos ocupados a Sets
  const takenMap = useMemo(() => {
    const out = {};
    for (const sec of sections) {
      const raw = takenSeats?.[sec.id];
      if (!raw) {
        out[sec.id] = new Set();
        continue;
      }
      if (raw instanceof Set) out[sec.id] = raw;
      else if (Array.isArray(raw)) out[sec.id] = new Set(raw);
      else out[sec.id] = new Set(Object.keys(raw).filter(Boolean));
    }
    return out;
  }, [sections, takenSeats]);

  const firstSectionId = sections[0]?.id;
  const initialId = initialSectionId || selected?.sectionId || firstSectionId;

  const [local, setLocal] = useState({ sectionId: initialId, seats: [] });

  // Sincroniza con selected (modo controlado)
  useEffect(() => {
    if (selected) return;
    setLocal((prev) => {
      const newSection = initialId || prev.sectionId;
      return prev.sectionId === newSection ? prev : { sectionId: newSection, seats: [] };
    });
  }, [initialId, selected]);

  const state = selected || local;

  const currentSection = useMemo(
    () => sections.find((s) => s.id === state.sectionId) || null,
    [sections, state.sectionId]
  );

  const rows = currentSection?.layout?.rows ?? 0;
  const cols = currentSection?.layout?.cols ?? 0;

  const seatKey = useCallback((r, c) => `${r}-${c}`, []);
  const isTaken = useCallback(
    (sectionId, r, c) => takenMap?.[sectionId]?.has(seatKey(r, c)) ?? false,
    [takenMap, seatKey]
  );
  const isSelected = useCallback(
    (r, c) => state.seats.some((s) => s.row === r && s.seat === c),
    [state.seats]
  );

  const setState = (next) => {
    if (!selected) setLocal(next);
    onChange?.(next);
  };

  const handleChangeSection = (id) => {
    const next = { sectionId: id, seats: [] };
    setState(next);
    onSelectSection?.(id);
  };

  const toggle = (r, c) => {
    if (disabled || !currentSection) return;
    if (isTaken(currentSection.id, r, c)) return;

    const exists = isSelected(r, c);
    let nextSeats;
    if (exists) {
      nextSeats = state.seats.filter((s) => !(s.row === r && s.seat === c));
    } else {
      if (state.seats.length >= maxSelect) return;
      nextSeats = [...state.seats, { row: r, seat: c }];
    }
    setState({ sectionId: currentSection.id, seats: nextSeats });
  };

  const onKey = (e, r, c) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(r, c);
    }
  };

  return (
    <div className="w-full">
      {/* Tabs de secciones */}
      <div role="tablist" className="tabs tabs-boxed mb-4 overflow-x-auto">
        {sections.map((s) => (
          <button
            key={s.id}
            role="tab"
            className={`tab whitespace-nowrap ${
              state.sectionId === s.id ? "tab-active" : ""
            }`}
            onClick={() => handleChangeSection(s.id)}
            disabled={disabled}
            title={`${s.name} - $${formatCurrency(s.price)}`}
          >
            {s.name}
            <span className="ml-2 badge badge-ghost">${formatCurrency(s.price)}</span>
          </button>
        ))}
      </div>

      {!currentSection ? (
        <div className="alert alert-info">No hay secciones configuradas.</div>
      ) : (
        <>
          {/* Leyenda */}
          <div className="flex flex-wrap items-center gap-4 text-sm mb-3">
            <Legend color="bg-success" label="Disponible" />
            <Legend color="bg-error" label="Ocupado" />
            <Legend color="bg-primary" label="Seleccionado" />
            <span className="ml-auto opacity-70">
              Máx: <b>{maxSelect}</b> asientos
            </span>
          </div>

          {/* Indicador del escenario */}
          <div className="mx-auto mb-3 w-full max-w-[min(100%,_680px)]">
            <div className="bg-neutral text-neutral-content text-center rounded-lg py-2 text-xs tracking-wide">
              ESCENARIO
            </div>
          </div>

          {/* Grilla de asientos */}
          <div className="flex justify-center">
            <div
              className="grid gap-2 p-2 rounded-xl bg-base-200/70 border border-base-300"
              style={{
                gridTemplateColumns: `repeat(${Math.min(cols, 24)}, minmax(28px, 38px))`,
              }}
            >
              {Array.from({ length: rows }).map((_, rIdx) =>
                Array.from({ length: cols }).map((__, cIdx) => {
                  const r = rIdx + 1;
                  const c = cIdx + 1;
                  const taken = isTaken(currentSection.id, r, c);
                  const sel = isSelected(r, c);

                  const base =
                    "h-9 w-9 rounded-md text-[11px] flex items-center justify-center border select-none focus:outline-none focus:ring-2 focus:ring-primary/60 transition";
                  const cls = taken
                    ? "bg-error text-white border-error cursor-not-allowed"
                    : sel
                    ? "bg-primary text-white border-primary"
                    : "bg-base-100 hover:bg-base-300 border-base-300";

                  return (
                    <button
                      key={`${r}-${c}`}
                      type="button"
                      className={`${base} ${cls}`}
                      onClick={() => toggle(r, c)}
                      onKeyDown={(e) => onKey(e, r, c)}
                      disabled={taken || disabled}
                      aria-pressed={sel}
                      aria-label={`Fila ${r}, Asiento ${c}${
                        taken ? " (ocupado)" : sel ? " (seleccionado)" : ""
                      }`}
                      title={`Fila ${r} • Asiento ${c}`}
                    >
                      {c}
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Resumen */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <div>
              <b>Sección:</b> {currentSection.name} ·{" "}
              <b>Precio:</b> ${formatCurrency(currentSection.price)}
            </div>
            <div>
              <b>Seleccionados:</b>{" "}
              {state.seats.length
                ? state.seats.map((s) => `F${s.row}-A${s.seat}`).join(", ")
                : "—"}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Leyenda visual
function Legend({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block h-3 w-3 rounded ${color}`} />
      <span>{label}</span>
    </div>
  );
}

// Formateador de precio local
function formatCurrency(n) {
  const v = Number(n || 0);
  try {
    return v.toLocaleString("es-CO");
  } catch {
    return `${v}`;
  }
}
