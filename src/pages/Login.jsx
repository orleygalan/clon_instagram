import { useState } from "react";
import { IniciarSesionEmailPass } from "../config/correoAuth";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    IniciarSesionEmailPass(email, password);
    console.log('se logeo');
    
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-white px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Iniciar sesión
        </h2>

        <div>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button type="submit">Iniciar Sesion</button>

        <p className="text-center text-sm text-gray-600">
          ¿No tienes cuenta?
          <Link
            to="/register"
            className="ml-2 text-indigo-600 font-semibold hover:underline"
          >
            Regístrate
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
