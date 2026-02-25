import { format } from "date-fns";
import { NextResponse } from "next/server";
import puppeteer from "puppeteer";
import { AppDataSource } from "@/lib/data-source";
import { Marcaciones } from "@/entities/Marcaciones";

function generarHTMLAccesos(
  datos: any[],
  desde: string,
  hasta: string,
  logoUrl?: string
) {
  return `
  <html>
    <head>
   <style>
@page{margin:1cm}body{font-family:sans-serif;font-size:10.2px;margin:0;padding:0}header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ccc;padding-bottom:10px;margin-bottom:20px}header img{height:50px}header h1{font-size:1.2rem;margin:0}p{font-size:10.2px}table{width:100%;border-collapse:collapse;font-size:8px}th,td{border:1px solid #999;padding:4px}th{background-color:#f0f0f0}tfoot td{font-weight:bold;background-color:#f9f9f9}.text-right{text-align:right}
  </style>
    </head>
    <body>
      <header>
        ${logoUrl ? `<img src="${logoUrl}" alt="Logo" />` : ""}
        <h1>Accesos</h1>
      </header>

      <p>
        <strong>Desde:</strong> ${format(
          desde,
          "dd/MM/yyyy"
        )} &nbsp;&nbsp; <strong>Hasta:</strong> ${format(hasta, "dd/MM/yyyy")}
      </p>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Cliente</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Acceso</th>
          </tr>
        </thead>
        <tbody>
          ${datos
            .map(
              (dato, i) => `
            <tr>
              <td>${i + 1}</td>
              <td>${dato.cliente}</td>
              <td>${format(dato.fecha, "dd/MM/yyyy")}</td>
              <td>${format(dato.fecha, "HH:mm")}</td>
              <td>${dato.permitido == 1 ? "Permitido" : "Denegado"}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="5" class="text-right"></td>
          </tr>
        </tfoot>
      </table>
    </body>
  </html>
  `;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const desde =
    searchParams.get("from") ?? new Date().toISOString().split("T")[0];
  const hasta =
    searchParams.get("to") ?? new Date().toISOString().split("T")[0];

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const repo = AppDataSource.getRepository(Marcaciones);
  const rawAccesos = await repo.query(`
      SELECT m.*, c.codigo, c.nombres as cliente
      FROM Marcaciones m 
      INNER JOIN Cliente c ON c.id=m.id_cliente
      WHERE m.fecha BETWEEN '${desde}' AND '${hasta} 23:59:59'
    `);

  const html = generarHTMLAccesos(rawAccesos, desde, hasta);

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    displayHeaderFooter: false,
    margin: { top: "2cm", bottom: "2cm", left: "2cm", right: "2cm" },
  });

  await browser.close();

  return new NextResponse(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "inline; filename=reporte.pdf",
    },
  });
}
