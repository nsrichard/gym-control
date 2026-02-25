import { AppDataSource } from "@/lib/data-source";
import { Venta } from "@/entities/Venta";

export default async function VerVentaPage({
  params,
}: {
  params: { id: string };
}) {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const id = parseInt(params.id, 10);

  const ventaRaw = await AppDataSource.getRepository(Venta).query(
    `SELECT TOP 1 
      v.*, c.codigo, c.nombres, p.nombre as pplan
      FROM Venta v
      INNER JOIN Cliente c ON c.id=v.id_cliente
      INNER JOIN Paquete p ON p.id=v.id_paquete
       WHERE v.id = ${id}`
  );
  const venta = ventaRaw[0];
  if (!venta) throw new Error("venta no encontrado");

  return (
    <main style={{ maxWidth: "920px", margin: "0 auto" }}>
      <h1 className="mb-3">Datos de la venta</h1>
      <div className="row">
        <div className="col-md-6">
          <div className="row">
            <div className="col-12">
              <label className="form-label">Fecha</label>
              <div className="form-control bg-light">
                {venta.fecha.toLocaleDateString()}
              </div>
            </div>
            <div className="col-12">
              <label className="form-label">Cliente</label>
              <div className="form-control bg-light">
                {venta.codigo} - {venta.nombres}
              </div>
            </div>
            <div className="col-12">
              <label className="form-label">Plan/Paquete</label>
              <div className="form-control bg-light">{venta.pplan}</div>
            </div>
            <div className="col-12">
              <label className="form-label">Precio</label>
              <div className="form-control bg-light">{venta.total_venta}</div>
            </div>
            <div className="col-12 mt-3">
              <a href="/admin/ventas" className="btn btn-secondary">
                Volver
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
