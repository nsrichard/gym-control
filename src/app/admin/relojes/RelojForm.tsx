"use client";

interface RelojFormProps {
  initialData?: Partial<RelojFormValues>;
  readOnly?: boolean;
}

export interface RelojFormValues {
  nombre: string;
  ip: string;
  puerto: string;
  tipo?: string;
  estado?: number;
}

export function RelojForm({ initialData, readOnly = false }: RelojFormProps) {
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

      <div className="col-md-6">
        <label className="form-label">IP</label>
        <input
          name="ip"
          defaultValue={initialData?.ip}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Puerto</label>
        <input
          name="puerto"
          defaultValue={initialData?.puerto}
          type="number"
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      {/* Tipo */}
      <div className="col-md-6">
        <label className="form-label">Tipo</label>
        <select
          name="tipo"
          defaultValue={initialData?.tipo}
          className="form-select"
          disabled={readOnly}
        >
          <option value="Enrolador">Enrolador</option>
          <option value="Acceso">Acceso</option>
        </select>
      </div>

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
