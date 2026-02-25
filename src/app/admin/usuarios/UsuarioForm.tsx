"use client";

interface UsuarioFormProps {
  initialData?: Partial<UsuarioFormValues>;
  readOnly?: boolean;
}

export interface UsuarioFormValues {
  nombres: string;
  usuario: string;
  tipo?: string;
  estado?: number;
}

export function UsuarioForm({
  initialData,
  readOnly = false,
}: UsuarioFormProps) {
  return (
    <>
      {/* Nombre */}
      <div className="col-md-6">
        <label className="form-label">Nombres</label>
        <input
          name="nombres"
          defaultValue={initialData?.nombres}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      {/* Tipo */}
      <div className="col-md-6">
        <label className="form-label">Perfil</label>
        <select
          name="tipo"
          defaultValue={initialData?.tipo}
          className="form-select"
          disabled={readOnly}
        >
          <option value="Administrador">Administrador</option>
          <option value="Operador">Operador</option>
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Usuario</label>
        <input
          name="usuario"
          defaultValue={initialData?.usuario}
          className="form-control"
          required
          readOnly={readOnly}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">
          Contraseña (Dejar en blanco para no cambiar)
        </label>
        <input
          name="clave"
          type="password"
          className="form-control"
          readOnly={readOnly}
        />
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
