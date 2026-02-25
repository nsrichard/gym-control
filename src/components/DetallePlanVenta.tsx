"use client";
import { useState, useEffect } from "react";

export function DetallePlanVenta({ planes }: { planes: any[] }) {
  const [paqueteId, setPaqueteId] = useState<string>(planes[0]?.id ?? "");
  const [info, setInfo] = useState<any>(null);
  const [entregado, setEntregado] = useState<number>(0);
  const [fechaDesde, setFechaDesde] = useState(() => {
    const hoy = new Date();
    return hoy.toISOString().split("T")[0];
  });
  const [fechaHasta, setFechaHasta] = useState("");

  // Cargar datos del paquete seleccionado
  useEffect(() => {
    if (paqueteId) {
      fetch(`/api/planes/${paqueteId}`)
        .then((res) => res.json())
        .then(setInfo)
        .catch(() => setInfo(null));
    }
  }, [paqueteId]);

  // Recalcular fechaHasta cuando cambia fechaDesde o los días del paquete
  useEffect(() => {
    if (fechaDesde && info?.dias) {
      const desde = new Date(fechaDesde);
      const hasta = new Date(desde);
      hasta.setDate(desde.getDate() + info.dias);
      setFechaHasta(hasta.toISOString().split("T")[0]);
    }
  }, [fechaDesde, info?.dias]);

  return (
    <>
      <div className="col-md-6">
        <label className="form-label">Plan</label>
        <select
          name="id_paquete"
          className="form-select"
          value={paqueteId}
          onChange={(e) => setPaqueteId(e.target.value)}
        >
          {planes.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.nombre}
            </option>
          ))}
        </select>
      </div>

      {info && (
        <>
          {info.souvenir == 0 && (
            <>
              <div className="col-md-6">
                <label className="form-label">Fecha desde</label>
                <input
                  type="date"
                  className="form-control"
                  value={fechaDesde}
                  onChange={(e) => setFechaDesde(e.target.value)}
                  name="fecha_desde"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Fecha hasta</label>
                <input
                  type="date"
                  className="form-control bg-light"
                  value={fechaHasta}
                  readOnly
                  name="fecha_hasta"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Hora ingreso</label>
                <input
                  type="time"
                  className="form-control bg-light"
                  value={info.hora_inicio}
                  readOnly
                  name="hora_inicio"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Hora salida</label>
                <input
                  type="time"
                  className="form-control bg-light"
                  value={info.hora_fin}
                  readOnly
                  name="hora_fin"
                />
              </div>

              <div className="col-12">
                <label className="form-label">Días de la semana</label>
                <div className="form-control bg-light">
                  {info.dias_semana?.join(", ")}
                </div>
              </div>
            </>
          )}

          <div className="row mt-5">
            <div className="col-md-6">
              <label className="form-label">Medio de pago</label>
              <select name="tipo_pago" className="form-select">
                <option value="0">Efectivo</option>
                <option value="1">Tarjeta/QR</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <label className="form-label">Total</label>
              <input
                type="number"
                className="form-control bg-light"
                value={info.precio}
                readOnly
                name="total_venta"
                step=".01"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <label className="form-label">Entregado</label>
              <input
                type="number"
                name="entregado"
                className="form-control"
                value={entregado}
                onChange={(e) => setEntregado(parseFloat(e.target.value) || 0)}
                min={0}
                step=".01"
              />
            </div>
          </div>
          <div className="row mb-5">
            <div className="col-md-6">
              <label className="form-label">Cambio</label>
              <input
                name="cambio"
                type="number"
                step=".01"
                className="form-control bg-light"
                value={(entregado - info.precio).toFixed(2)}
                readOnly
              />
            </div>
          </div>
        </>
      )}
    </>
  );
}
