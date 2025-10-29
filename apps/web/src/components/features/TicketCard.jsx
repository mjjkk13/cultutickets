import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function TicketCard({
  eventName,
  venueName,
  startsAt,
  sectionName,
  row,
  seat,
  qrImage,
  code,
}) {
  const fecha = format(new Date(startsAt), "EEEE d 'de' MMMM yyyy, h:mm a", { locale: es });

  return (
    <div className="ticket-card bg-base-100 shadow-lg rounded-2xl overflow-hidden flex flex-col sm:flex-row border border-base-300 transition hover:shadow-xl hover:-translate-y-1">
      {/* Lado izquierdo: Info evento */}
      <div className="flex-1 p-5">
        <h3 className="text-xl font-bold text-primary mb-1">{eventName}</h3>
        <p className="text-sm opacity-70 mb-2">{venueName}</p>
        <p className="text-sm font-medium mb-4">{fecha}</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          <Info label="Sección" value={sectionName} />
          <Info label="Fila" value={row} />
          <Info label="Asiento" value={seat} />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs opacity-60">
          <p>Código único: <span className="font-mono text-primary">{code?.slice(0, 10)}</span></p>
          <p className="mt-1 sm:mt-0">CultuTickets 🎟️</p>
        </div>
      </div>

      {/* Lado derecho: QR */}
      <div className="flex items-center justify-center bg-base-200 p-4 sm:p-6 border-t sm:border-l border-base-300">
        {qrImage ? (
          <img
            src={qrImage}
            alt="QR Ticket"
            className="h-36 w-36 sm:h-44 sm:w-44 object-contain bg-white rounded-xl p-2"
          />
        ) : (
          <div className="h-36 w-36 sm:h-44 sm:w-44 flex items-center justify-center bg-base-300 text-sm rounded-xl">
            <span className="opacity-60">QR no disponible</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="bg-base-200 rounded-lg px-3 py-2 text-center">
      <p className="text-[11px] uppercase opacity-70">{label}</p>
      <p className="font-semibold">{value || "—"}</p>
    </div>
  );
}
