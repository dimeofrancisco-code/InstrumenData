"use client";

import { useEffect, useState } from "react";

type Instrument = {
  id: string;
  person_name: string;
  instrument_name: string;
  part_number: string;
  serial_number: string;
  photo_url: string;
  created_at: string;
};

export default function Home() {
  const [items, setItems] = useState<Instrument[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function loadItems() {
    try {
      const response = await fetch("/api/instruments", { cache: "no-store" });
      const data = await response.json();
      if (response.ok) setItems(data);
    } catch {
      setMessage("No se pudo conectar con la base de datos.");
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const form = event.currentTarget;
    const response = await fetch("/api/instruments", {
      method: "POST",
      body: new FormData(form),
    });
    const data = await response.json();

    if (response.ok) {
      form.reset();
      setItems((current) => [data, ...current]);
      setMessage("Instrumento cargado correctamente.");
    } else {
      setMessage(data.error || "No se pudo cargar el instrumento.");
    }

    setLoading(false);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div>
          <p className="eyebrow">Registro técnico</p>
          <h1>InstrumenData</h1>
        </div>
      </header>

      <section className="workspace">
        <div className="form-column">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Nuevo registro</p>
              <h2>Cargar instrumento</h2>
            </div>
            <span className="status-dot"><i /> Sistema activo</span>
          </div>

          <form className="instrument-form" onSubmit={submit}>
            <label>
              <span>Nombre de la persona o usuario</span>
              <input name="personName" placeholder="Ej. Juan Pérez" required />
            </label>

            <label>
              <span>Nombre del instrumento</span>
              <input name="instrumentName" placeholder="Ej. Osciloscopio digital" required />
            </label>

            <div className="field-grid">
              <label>
                <span>Número de parte</span>
                <input name="partNumber" placeholder="PN-0001" required />
              </label>
              <label>
                <span>Número de serie</span>
                <input name="serialNumber" placeholder="SN-0001" required />
              </label>
            </div>

            <label>
              <span>Fotografía del instrumento</span>
              <div className="file-field">
                <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" required />
                <b>Seleccionar archivo</b>
                <small>JPG, PNG o WEBP · Máx. 5 MB</small>
              </div>
            </label>

            {message && <p className="form-message">{message}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Cargando..." : "Registrar instrumento"}
              <span aria-hidden="true">→</span>
            </button>
          </form>
        </div>

        <div className="list-column">
          <div className="section-heading list-heading">
            <div>
              <p className="eyebrow">Inventario</p>
              <h2>Instrumentos registrados</h2>
            </div>
            <span className="count">{String(items.length).padStart(2, "0")}</span>
          </div>

          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">＋</div>
              <p>Todavía no hay instrumentos cargados.</p>
              <small>Completá el formulario para crear el primer registro.</small>
            </div>
          ) : (
            <div className="instrument-list">
              {items.map((item) => (
                <article className="instrument-card" key={item.id}>
                  <img src={item.photo_url} alt={item.instrument_name} />
                  <div className="card-info">
                    <p className="card-person">{item.person_name}</p>
                    <h3>{item.instrument_name}</h3>
                    <dl>
                      <div><dt>Parte</dt><dd>{item.part_number}</dd></div>
                      <div><dt>Serie</dt><dd>{item.serial_number}</dd></div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
