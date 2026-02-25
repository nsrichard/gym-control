export default function LoginPage() {
  return (
    <form method="POST" action="/auth/login" className="card p-4 shadow-sm">
      <input
        name="usuario"
        type="usuario"
        className="form-control mb-3"
        placeholder="Usuario"
        required
      />
      <input
        name="password"
        type="password"
        className="form-control mb-3"
        placeholder="Contraseña"
        required
      />
      <button type="submit" className="btn btn-primary w-100">
        Iniciar sesión
      </button>
    </form>
  );
}
