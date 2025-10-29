import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "./services/api";

export default function App() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    api
      .get("/events")
      .then((r) => setEvents(r.data.events.slice(0, 3)))
      .catch(() => setEvents([]));
  }, []);

  return (
    <main className="bg-base-100 text-base-content overflow-hidden">
      {/* === HERO === */}
      <section className="relative flex flex-col justify-center items-center min-h-[90vh] px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503264116251-35a269479413?q=80&w=1920')] bg-cover bg-center mix-blend-overlay"></div>

        <div className="relative z-10 max-w-3xl text-white">
          <h1 className="text-4xl sm:text-6xl font-bold leading-tight drop-shadow-lg animate-fadeIn">
            Vive la cultura sin filas
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Compra tus entradas, recibe tu QR y disfruta los mejores eventos.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/events"
              className="btn btn-primary btn-lg text-white shadow-xl hover:scale-[1.03] transition-transform"
            >
              Ver eventos
            </Link>
            <Link
              to="/auth/register"
              className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-primary transition"
            >
              Crear cuenta
            </Link>
          </div>
        </div>
      </section>

      {/* === EVENTOS DESTACADOS === */}
      <section className="py-16 px-6 bg-base-200">
        <div className="max-w-7xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-bold mb-3">🎭 Eventos destacados</h2>
          <p className="opacity-70">Explora lo mejor en música, teatro y cultura</p>
        </div>

        <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {events.length === 0 ? (
            <div className="col-span-full text-center opacity-70">
              No hay eventos disponibles por ahora.
            </div>
          ) : (
            events.map((e) => (
              <Link
                key={e.id}
                to={`/event/${e.id}/function/${e.functions?.[0]?.id || ""}`}
                className="card bg-base-100 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
              >
                <figure className="overflow-hidden">
                  <img
                    src={
                      e.image ||
                      "https://images.unsplash.com/photo-1507878866276-a947ef722fee?q=80&w=1600"
                    }
                    alt={e.name}
                    className="h-52 w-full object-cover hover:scale-105 transition-transform"
                  />
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-lg font-semibold">{e.name}</h3>
                  <p className="text-sm opacity-70">
                    {e.venue?.name || "Lugar por confirmar"}
                  </p>
                  <div className="mt-3 flex justify-between items-center">
                    <span className="badge badge-outline">Disponible</span>
                    <span className="link link-primary text-sm">Ver detalles →</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* === BENEFICIOS === */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-3 px-6">
          {[
            {
              icon: "⚡",
              title: "Compra en segundos",
              desc: "Selecciona tus asientos y paga sin complicaciones.",
            },
            {
              icon: "🎟️",
              title: "Entradas digitales",
              desc: "Recibe tu QR al instante. Sin imprimir, sin filas.",
            },
            {
              icon: "🔒",
              title: "Pagos seguros",
              desc: "Tus datos y boletos están protegidos siempre.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-base-100 shadow-md hover:shadow-xl rounded-2xl p-6 text-center transition-all hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="opacity-70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === CTA FINAL === */}
      <section className="py-16 text-center bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            ¿Listo para vivir tu próximo evento?
          </h2>
          <p className="opacity-90 mb-6">
            Explora la cartelera y asegura tu lugar en segundos.
          </p>
          <Link
            to="/events"
            className="btn bg-white text-primary font-semibold hover:bg-gray-100 transition"
          >
            Ver cartelera
          </Link>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="bg-base-300 text-base-content py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-6 text-sm opacity-80">
          <p>© {new Date().getFullYear()} CultuTickets — Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a className="link link-hover">Términos</a>
            <a className="link link-hover">Privacidad</a>
            <a className="link link-hover">Soporte</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
