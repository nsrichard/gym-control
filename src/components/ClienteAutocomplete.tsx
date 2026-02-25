"use client";
import { useState, useEffect, useRef } from "react";

export function ClienteAutocomplete() {
  const [query, setQuery] = useState("");
  const [sugerencias, setSugerencias] = useState([]);
  const [idSeleccionado, setIdSeleccionado] = useState("");
  const listaRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.length >= 2 && !idSeleccionado) {
        fetch(`/api/clientes?q=${encodeURIComponent(query)}`)
          .then((res) => res.json())
          .then(setSugerencias)
          .catch(() => setSugerencias([]));
      } else {
        setSugerencias([]);
      }
    }, 300);

    return () => clearTimeout(delay);
  }, [query, idSeleccionado]);

  return (
    <div className="position-relative">
      <input
        name="cliente"
        className="form-control"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setIdSeleccionado("");
        }}
        placeholder="Buscar cliente..."
        autoComplete="off"
        required
      />
      <input type="hidden" name="id_cliente" value={idSeleccionado} />

      {sugerencias.length > 0 && (
        <ul
          className="list-group position-absolute w-100 mt-1 shadow-sm"
          ref={listaRef}
          style={{ zIndex: 1000 }}
        >
          {sugerencias.map((cliente) => (
            <li
              key={cliente.id}
              className="list-group-item list-group-item-action"
              onClick={() => {
                setQuery(cliente.nombres);
                setIdSeleccionado(cliente.id);
                setSugerencias([]);
              }}
              style={{ cursor: "pointer" }}
            >
              <i className="bi bi-person me-2" />
              {cliente.nombres}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
