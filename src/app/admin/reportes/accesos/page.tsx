"use client";

import { useRef, useState } from "react";

export default function ReporteAccesosPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [estado, setEstado] = useState("");

  const handleFiltrar = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (desde) params.append("from", desde);
    if (hasta) params.append("to", hasta);
    if (estado) params.append("type", estado);

    const url = `/api/reportes/accesos?${params.toString()}`;
    if (iframeRef.current) {
      iframeRef.current.src = url;
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex flex-column">
      <form
        onSubmit={handleFiltrar}
        className="row g-3 align-items-end p-3 border-bottom"
      >
        <div className="col-auto">
          <label htmlFor="desde" className="form-label">
            Desde
          </label>
          <input
            type="date"
            id="desde"
            className="form-control"
            value={desde}
            onChange={(e) => setDesde(e.target.value)}
          />
        </div>

        <div className="col-auto">
          <label htmlFor="hasta" className="form-label">
            Hasta
          </label>
          <input
            type="date"
            id="hasta"
            className="form-control"
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
          />
        </div>

        <div className="col-auto">
          <label htmlFor="estado" className="form-label">
            Estado
          </label>
          <select
            id="estado"
            className="form-select"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </div>

        <div className="col-auto">
          <button type="submit" className="btn btn-primary">
            Filtrar
          </button>
        </div>
      </form>

      <div className="flex-grow-1">
        <iframe
          ref={iframeRef}
          src="/api/reportes/accesos"
          className="w-100 h-100 border-0"
        />
      </div>
    </div>
  );
}
