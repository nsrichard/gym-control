"use client";
import { useEffect, useState } from "react";

interface PlanFormProps {
  initialData?: Partial<PlanFormValues>;
  readOnly?: boolean;
}

export interface PlanFormValues {
  nombre: string;
  precio: number;
  dias: number;
  horainicio?: string;
  horafin?: string;
  lunes?: number;
  martes?: number;
  miercoles?: number;
  jueves?: number;
  viernes?: number;
  sabado?: number;
  domingo?: number;
  estado?: number;
  souvenir?: number;
  acceso_full?: number;
}

export function PlanForm({ initialData, readOnly = false }: PlanFormProps) {
  const [souvenir, setSouvenir] = useState(
    initialData?.souvenir?.toString() || "0"
  );

  const esSouvenir = souvenir === "1";

  return (
    <>
      {/* Nombre */}
      <div className="col-md-6">
        <label className="form-label">Nombre</label>
        <input
          name="nombre"
          defaultValue={initialData?.nombre}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      {/* Tipo */}
      <div className="col-md-6">
        <label className="form-label">Tipo</label>
        <select
          name="souvenir"
          defaultValue={souvenir}
          className="form-select"
          disabled={readOnly}
          onChange={(e) => setSouvenir(e.target.value)}
        >
          <option value="0">Plan</option>
          <option value="1">Souvenir</option>
        </select>
      </div>

      {/* Precio */}
      <div className="col-md-6">
        <label className="form-label">Precio *</label>
        <input
          name="precio"
          defaultValue={initialData?.precio}
          type="number"
          step=".01"
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      {/* Solo se muestran si NO es souvenir */}
      {!esSouvenir && (
        <>
          <div className="col-md-6">
            <label className="form-label">Días</label>
            <input
              name="dias"
              defaultValue={initialData?.dias}
              type="number"
              min="0"
              className="form-control"
              required
              readOnly={readOnly}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Hora inicio</label>
            <input
              name="horainicio"
              type="time"
              defaultValue={initialData?.horainicio}
              className="form-control"
              readOnly={readOnly}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Hora fin</label>
            <input
              name="horafin"
              type="time"
              defaultValue={initialData?.horafin}
              className="form-control"
              readOnly={readOnly}
            />
          </div>

          {/* Checkboxes de días */}
          <div className="col-md-12">
            <label className="form-label d-block mb-2">Días disponibles</label>
            <div className="row g-2">
              {[
                { key: "lunes", label: "Lunes" },
                { key: "martes", label: "Martes" },
                { key: "miercoles", label: "Miércoles" },
                { key: "jueves", label: "Jueves" },
                { key: "viernes", label: "Viernes" },
                { key: "sabado", label: "Sábado" },
                { key: "domingo", label: "Domingo" },
              ].map(({ key, label }) => (
                <div className="col-6 col-md-3" key={key}>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={key}
                      name={key}
                      defaultChecked={
                        initialData?.[key as keyof PlanFormValues] === 1
                      }
                      disabled={readOnly}
                    />
                    <label className="form-check-label" htmlFor={key}>
                      {label}
                    </label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label">Acceso</label>
            <select
              name="acceso_full"
              defaultValue={initialData?.acceso_full}
              className="form-select"
              disabled={readOnly}
            >
              <option value="0">Normal</option>
              <option value="1">Sin restricción</option>
            </select>
          </div>
        </>
      )}

      <div className="col-md-6">
        <label className="form-label">Estado</label>
        <select
          name="estado"
          defaultValue={initialData?.estado}
          className="form-select"
          disabled={readOnly}
        >
          <option value="1">Activo</option>
          <option value="0">Inactivo</option>
        </select>
      </div>
    </>
  );
}
