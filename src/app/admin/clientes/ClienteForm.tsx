"use client";

interface ClienteFormProps {
  initialData?: Partial<ClienteFormValues>;
  foto?: string;
  readOnly?: boolean;
}

export interface ClienteFormValues {
  tipo: string;
  codigo: string;
  nombres: string;
  apellidos: string;
  ci: string;
  fechanacimiento?: string;
  direccion?: string;
  telefono?: string;
  email?: string;
  otros?: string;
}

export function ClienteForm({
  initialData,
  foto,
  readOnly = false,
}: ClienteFormProps) {
  return (
    <>
      <div className="col-md-6">
        <label className="form-label">Tipo</label>
        <select
          name="tipo"
          defaultValue={initialData?.tipo || "Cliente"}
          className="form-select"
          disabled={readOnly}
        >
          <option value="Cliente">Cliente</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Código *</label>
        <input
          name="codigo"
          defaultValue={initialData?.codigo}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Nombres *</label>
        <input
          name="nombres"
          defaultValue={initialData?.nombres}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Apellidos *</label>
        <input
          name="apellidos"
          defaultValue={initialData?.apellidos}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">CI / NIT *</label>
        <input
          name="ci"
          defaultValue={initialData?.ci}
          type="number"
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Fecha de nacimiento</label>
        <input
          name="fechanacimiento"
          type="date"
          defaultValue={initialData?.fechanacimiento}
          className="form-control"
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Dirección</label>
        <input
          name="direccion"
          defaultValue={initialData?.direccion}
          className="form-control"
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Teléfono</label>
        <input
          name="telefono"
          defaultValue={initialData?.telefono}
          className="form-control"
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Email</label>
        <input
          name="email"
          defaultValue={initialData?.email}
          type="email"
          className="form-control"
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Fotografía</label>
        {foto && (
          <div className="mb-2">
            <img
              src={foto}
              alt="Foto del cliente"
              className="img-thumbnail"
              style={{ maxWidth: "160px" }}
            />
          </div>
        )}
        {!readOnly && (
          <input
            type="file"
            name="foto"
            accept="image/*"
            className="form-control"
          />
        )}
      </div>

      <div className="col-12">
        <label className="form-label">Otros</label>
        <textarea
          name="otros"
          defaultValue={initialData?.otros}
          className="form-control"
          rows={3}
          readOnly={readOnly}
        />
      </div>
    </>
  );
}
