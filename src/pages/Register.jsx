import { Link, useNavigate } from "react-router-dom";
import authGoogle from "../config/authGoogle";
import { useState } from "react";
import { correoAuth } from "../config/correoAuth";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

export default function Register() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mostarOjo, setMostrarOjo] = useState(false);

  const handelForm = (e) => {
    e.preventDefault();
    console.log("correo", correo);
    console.log("password", password);

    correoAuth(correo, password);
  };

  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    authGoogle();
    navigate("/busqueda");
  };

  return (
    <div className="min-h-screen w-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Iniciar Sesión</h2>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition mb-4"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5"
          />
          Continuar con Google
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm text-gray-400">o</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>
        <form onSubmit={handelForm} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <div className="relative">
            <input
              type={mostarOjo ? "text" : "password"}
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
              required
            />
            <span
              onClick={() => setMostrarOjo(!mostarOjo)}
              className="absolute right-4 top-3"
            >
              {mostarOjo ? (
                <AiFillEye size={20} />
              ) : (
                <AiFillEyeInvisible size={20} />
              )}
            </span>
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Entrar
          </button>
        </form>

       <p className="text-center text-sm text-gray-600">
          ¿Ya tiene cuenta?
          <Link
            to="/login"
            className="ml-2 text-indigo-600 font-semibold hover:underline"
          >
            Inicia sesion
          </Link>
        </p>
      </div>
    </div>
  );
}
