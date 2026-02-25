// app/auth/login/route.ts
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verificarUsuario } from "@/lib/auth";

export async function POST(req: Request) {
  const data = await req.formData();
  const user = data.get("usuario")?.toString() || "";
  const password = data.get("password")?.toString() || "";

  const usuario = await verificarUsuario(user, password);
  if (!usuario) {
    return redirect("/login?error=credenciales");
  }

  cookies().set(
    "auth_user",
    JSON.stringify({
      id: usuario.id,
      nombre: usuario.usuario,
      rol: usuario.tipo,
    }),
    {
      httpOnly: true,
      secure: true,
      path: "/",
      maxAge: 60 * 60 * 2, // 2 horas
    }
  );

  redirect("/admin");
}
