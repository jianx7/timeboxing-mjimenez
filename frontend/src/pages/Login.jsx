import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiLock, FiEye, FiEyeOff, FiClock } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebookF } from "react-icons/fa";
import loginImg from "../assets/login.jpg";

function Login() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (user.trim().length > 2) {
      localStorage.setItem("timebox_user", user);
      navigate("/dashboard");
    } else {
      alert("El nombre debe tener al menos 3 caracteres");
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* ── LEFT PANEL ── */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 px-10 py-12 bg-[#FDFBD4]">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10 self-start">
          <div className="bg-[#BDB96A] p-2 rounded-xl">
            <FiClock className="text-white text-2xl" />
          </div>
          <span className="text-xl font-bold text-[#5a5530] tracking-tight">
            TimeBox<span className="text-[#CF6DFC]">.</span>
          </span>
        </div>

        {/* Heading */}
        <div className="w-full max-w-sm">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            ¡Bienvenido de vuelta!
          </h1>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            Organiza tu tiempo y potencia tu productividad con{" "}
            <span className="font-semibold text-[#BDB96A]">TimeBox</span>.
            Empieza gratis.
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            {/* Username */}
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                placeholder="Usuario"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C1BFFF] transition text-sm"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-11 py-3 rounded-2xl border border-gray-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C1BFFF] transition text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            {/* Forgot password */}
            <div className="text-right -mt-2">
              <a
                href="#"
                className="text-xs text-[#BDB96A] hover:text-[#9a9540] font-medium transition"
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gray-900 text-white font-semibold text-sm hover:bg-gray-700 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              Iniciar Sesión
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">o continúa con</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social buttons */}
          <div className="flex justify-center gap-4">
            {[
              { icon: <FcGoogle className="text-xl" />, label: "Google" },
              { icon: <FaApple className="text-xl text-white" />, label: "Apple", dark: true },
              { icon: <FaFacebookF className="text-xl text-white" />, label: "Facebook", color: "#1877F2" },
            ].map(({ icon, label, dark, color }) => (
              <button
                key={label}
                aria-label={label}
                className="w-14 h-14 rounded-2xl flex items-center justify-center border border-gray-200 hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer"
                style={{
                  backgroundColor: color || (dark ? "#111" : "#fff"),
                }}
              >
                {icon}
              </button>
            ))}
          </div>

          {/* Register */}
          <p className="text-center text-sm text-gray-400 mt-8">
            ¿No tienes cuenta?{" "}
            <a href="#" className="text-[#CF6DFC] font-semibold hover:underline">
              Regístrate ahora
            </a>
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="hidden md:block w-1/2 relative overflow-hidden">
        <img
          src={loginImg}
          alt="TimeBox visual"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#C1BFFF]/40 to-[#CF6DFC]/30" />

        {/* Floating badge */}
        <div className="absolute bottom-10 left-10 bg-white/80 backdrop-blur-md rounded-2xl px-5 py-4 shadow-xl max-w-xs">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#C1BFFF] flex items-center justify-center">
              <FiClock className="text-[#5b57c4] text-lg" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Bloque activo</p>
              <p className="text-sm font-bold text-gray-800">Sesión de Enfoque</p>
            </div>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-[#BDB96A] to-[#CF6DFC]"
              style={{ width: "65%" }}
            />
          </div>
          <p className="text-right text-xs text-gray-400 mt-1">65% completado</p>
        </div>
      </div>
    </div>
  );
}

export default Login;