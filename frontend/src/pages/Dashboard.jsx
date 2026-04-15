import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiClock, FiCheckCircle, FiZap, FiCalendar,
  FiLogOut, FiGrid, FiTrendingUp, FiPlus, FiMoreHorizontal
} from "react-icons/fi";
import { BsBoxArrowRight, BsLightningChargeFill } from "react-icons/bs";

const user = localStorage.getItem("timebox_user") || "Usuario";

const today = new Date();
const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const months = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

function getWeek() {
  const days = [];
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay());
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }
  return days;
}

const BLOCKS = [
  { id: 1, title: "Revisión de correos", category: "Trabajo", start: "08:00", end: "09:00", color: "#C1BFFF", day: 1 },
  { id: 2, title: "Sesión de enfoque profundo", category: "Estudio", start: "09:30", end: "11:00", color: "#BDB96A", day: 1 },
  { id: 3, title: "Reunión de equipo", category: "Trabajo", start: "11:00", end: "12:00", color: "#CF6DFC", day: 2 },
  { id: 4, title: "Almuerzo & descanso", category: "Personal", start: "12:00", end: "13:00", color: "#FDFBD4", day: 3 },
  { id: 5, title: "Diseño de interfaz", category: "Proyecto", start: "14:00", end: "16:00", color: "#C1BFFF", day: 4 },
  { id: 6, title: "Ejercicio", category: "Salud", start: "17:00", end: "18:00", color: "#BDB96A", day: 5 },
];

const STATS = [
  { label: "Horas bloqueadas", value: "6.5h", icon: <FiClock />, bg: "#C1BFFF", text: "#3b38a8" },
  { label: "Tareas completadas", value: "4/7", icon: <FiCheckCircle />, bg: "#FDFBD4", text: "#7a6f00" },
  { label: "Racha actual", value: "5 días", icon: <BsLightningChargeFill />, bg: "#CF6DFC", text: "#fff" },
  { label: "Foco del día", value: "82%", icon: <FiTrendingUp />, bg: "#BDB96A", text: "#fff" },
];

const TASKS = [
  { id: 1, text: "Preparar presentación del viernes", done: true, priority: "alta" },
  { id: 2, text: "Completar módulo 3 del curso", done: false, priority: "media" },
  { id: 3, text: "Revisar pull requests", done: false, priority: "alta" },
  { id: 4, text: "Escribir retrospectiva semanal", done: true, priority: "baja" },
  { id: 5, text: "Configurar entorno de pruebas", done: false, priority: "media" },
];

const priorityColor = { alta: "#CF6DFC", media: "#BDB96A", baja: "#C1BFFF" };

export default function Dashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState(TASKS);
  const week = getWeek();

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const handleLogout = () => {
    localStorage.removeItem("timebox_user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f7f6f0] font-sans flex">
      {/* ── SIDEBAR ── */}
      <aside className="hidden lg:flex flex-col w-20 bg-[#1a1a1a] items-center py-8 gap-8 fixed h-full z-10">
        <div className="w-10 h-10 bg-[#BDB96A] rounded-xl flex items-center justify-center">
          <FiClock className="text-white text-xl" />
        </div>
        <nav className="flex flex-col gap-6 flex-1 items-center mt-6">
          {[
            { icon: <FiGrid />, label: "Dashboard", active: true, to: "/dashboard" },
            { icon: <FiCalendar />, label: "Planificador", active: false, to: "/planificador" },
            { icon: <FiTrendingUp />, label: "Stats", active: false },
          ].map(({ icon, label, active, to }) => (
            <button
              key={label}
              title={label}
              onClick={() => to && navigate(to)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all cursor-pointer
                ${active ? "bg-[#C1BFFF] text-[#3b38a8]" : "text-gray-500 hover:bg-white/10 hover:text-white"}`}
            >
              {icon}
            </button>
          ))}
        </nav>
        <button
          onClick={handleLogout}
          title="Cerrar sesión"
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-red-500/20 hover:text-red-400 transition-all cursor-pointer text-xl"
        >
          <FiLogOut />
        </button>
      </aside>

      {/* ── MAIN ── */}
      <main className="flex-1 lg:ml-20 p-6 lg:p-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-gray-400 font-medium tracking-wide uppercase mb-1">
              {weekDays[today.getDay()]}, {today.getDate()} de {months[today.getMonth()]}
            </p>
            <h1 className="text-3xl font-black text-gray-900">
              Hola, <span className="text-[#CF6DFC]">{user}</span> 👋
            </h1>
          </div>
          <button
            onClick={() => navigate("/planificador")}
            className="hidden sm:flex items-center gap-2 bg-[#1a1a1a] text-white px-5 py-3 rounded-2xl font-semibold text-sm hover:bg-gray-800 transition-all active:scale-95 cursor-pointer"
          >
            <FiPlus className="text-[#CF6DFC]" />
            Nuevo bloque
          </button>
        </header>

        {/* Stats */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(({ label, value, icon, bg, text }) => (
            <div
              key={label}
              className="rounded-3xl p-5 flex flex-col gap-3 shadow-sm"
              style={{ backgroundColor: bg }}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl" style={{ color: text }}>{icon}</span>
                <FiMoreHorizontal className="text-black/20 text-lg" />
              </div>
              <div>
                <p className="text-2xl font-black" style={{ color: text }}>{value}</p>
                <p className="text-xs font-medium opacity-70" style={{ color: text }}>{label}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Calendar + Tasks */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Weekly timeline */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Esta semana</h2>
              <button
                onClick={() => navigate("/planificador")}
                className="text-xs text-[#BDB96A] font-semibold hover:underline cursor-pointer"
              >
                Ver planificador →
              </button>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {week.map((d, i) => {
                const isToday = d.toDateString() === today.toDateString();
                return (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="text-xs text-gray-400">{weekDays[d.getDay()]}</span>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold transition-all
                      ${isToday ? "bg-[#1a1a1a] text-white" : "text-gray-600 hover:bg-gray-100"}`}>
                      {d.getDate()}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Blocks */}
            <div className="grid grid-cols-7 gap-1 min-h-[200px]">
              {Array.from({ length: 7 }, (_, col) => (
                <div key={col} className="flex flex-col gap-1">
                  {BLOCKS.filter(b => b.day === col).map(block => (
                    <div
                      key={block.id}
                      className="rounded-xl p-2 cursor-pointer hover:scale-105 transition-transform"
                      style={{ backgroundColor: block.color }}
                    >
                      <p className="text-[10px] font-black text-gray-800 leading-tight truncate">{block.title}</p>
                      <p className="text-[9px] text-gray-600 mt-0.5">{block.start}</p>
                    </div>
                  ))}
                  {BLOCKS.filter(b => b.day === col).length === 0 && (
                    <div className="rounded-xl border-2 border-dashed border-gray-100 h-12 flex items-center justify-center">
                      <FiPlus className="text-gray-200 text-sm" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">Tareas</h2>
              <span className="text-xs bg-[#FDFBD4] text-[#7a6f00] font-semibold px-3 py-1 rounded-full">
                {tasks.filter(t => t.done).length}/{tasks.length}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-100 rounded-full h-2 mb-5">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${(tasks.filter(t => t.done).length / tasks.length) * 100}%`,
                  background: "linear-gradient(90deg, #BDB96A, #CF6DFC)"
                }}
              />
            </div>

            <ul className="flex flex-col gap-3">
              {tasks.map(task => (
                <li
                  key={task.id}
                  className="flex items-start gap-3 group cursor-pointer"
                  onClick={() => toggleTask(task.id)}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all
                    ${task.done ? "border-[#BDB96A] bg-[#BDB96A]" : "border-gray-200 group-hover:border-[#C1BFFF]"}`}>
                    {task.done && <FiCheckCircle className="text-white text-xs" />}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium leading-tight transition-all
                      ${task.done ? "line-through text-gray-300" : "text-gray-700"}`}>
                      {task.text}
                    </p>
                    <span
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: priorityColor[task.priority] }}
                    >
                      {task.priority}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Today's blocks detail */}
        <section className="mt-6 bg-[#1a1a1a] rounded-3xl p-6 text-white">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold">Bloques de hoy</h2>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <FiZap className="text-[#CF6DFC]" />
              Modo enfoque activo
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {BLOCKS.filter(b => b.day === today.getDay()).length > 0
              ? BLOCKS.filter(b => b.day === today.getDay()).map(block => (
                <div
                  key={block.id}
                  className="flex-shrink-0 rounded-2xl p-4 min-w-[160px]"
                  style={{ backgroundColor: block.color + "33", border: `1.5px solid ${block.color}` }}
                >
                  <p className="text-xs font-bold mb-1" style={{ color: block.color }}>{block.category}</p>
                  <p className="text-sm font-bold text-white leading-tight">{block.title}</p>
                  <p className="text-xs text-gray-400 mt-2">{block.start} – {block.end}</p>
                </div>
              ))
              : (
                <div className="flex-1 text-center py-8 text-gray-500 text-sm">
                  No hay bloques para hoy. <br />
                  <button
                    onClick={() => navigate("/planificador")}
                    className="text-[#C1BFFF] font-semibold mt-1 hover:underline cursor-pointer"
                  >
                    + Añadir bloque
                  </button>
                </div>
              )
            }
          </div>
        </section>
      </main>
    </div>
  );
}