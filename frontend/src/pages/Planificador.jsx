import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiClock, FiCalendar, FiGrid, FiLogOut,
  FiPlus, FiTrash2, FiX, FiCheck, FiTrendingUp
} from "react-icons/fi";
import { BsLightningChargeFill } from "react-icons/bs";

const HOURS = Array.from({ length: 14 }, (_, i) => i + 7); // 7am - 8pm
const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const CATEGORIES = ["Trabajo", "Estudio", "Proyecto", "Salud", "Personal"];
const CAT_COLORS = {
  Trabajo:   { bg: "#C1BFFF", border: "#8b88f0", text: "#3b38a8" },
  Estudio:   { bg: "#FDFBD4", border: "#BDB96A", text: "#5a5530" },
  Proyecto:  { bg: "#CF6DFC33", border: "#CF6DFC", text: "#8b00d4" },
  Salud:     { bg: "#d4f5e9", border: "#5cb88a", text: "#1a5c3a" },
  Personal:  { bg: "#ffe8d6", border: "#f4a261", text: "#7a3b00" },
};

const INITIAL_BLOCKS = [
  { id: 1, title: "Revisión de correos", category: "Trabajo", day: 0, startH: 8, duration: 1 },
  { id: 2, title: "Sesión de enfoque", category: "Estudio", day: 0, startH: 9, duration: 2 },
  { id: 3, title: "Reunión de equipo", category: "Trabajo", day: 1, startH: 11, duration: 1 },
  { id: 4, title: "Diseño de interfaz", category: "Proyecto", day: 3, startH: 14, duration: 2 },
  { id: 5, title: "Ejercicio", category: "Salud", day: 4, startH: 17, duration: 1 },
];

let nextId = 6;

export default function Planificador() {
  const navigate = useNavigate();
  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [modal, setModal] = useState(null); // { day, startH } or null
  const [form, setForm] = useState({ title: "", category: "Trabajo", duration: 1 });
  const [selected, setSelected] = useState(null);

  const user = localStorage.getItem("timebox_user") || "Usuario";

  const openModal = (day, startH) => {
    // Don't open if slot is occupied
    const occupied = blocks.some(
      b => b.day === day && startH >= b.startH && startH < b.startH + b.duration
    );
    if (occupied) return;
    setModal({ day, startH });
    setForm({ title: "", category: "Trabajo", duration: 1 });
  };

  const addBlock = () => {
    if (!form.title.trim()) return;
    setBlocks([...blocks, {
      id: nextId++,
      title: form.title,
      category: form.category,
      day: modal.day,
      startH: modal.startH,
      duration: Number(form.duration),
    }]);
    setModal(null);
  };

  const deleteBlock = (id) => {
    setBlocks(blocks.filter(b => b.id !== id));
    setSelected(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("timebox_user");
    navigate("/");
  };

  // Check if a slot is the start of a block
  const getBlock = (day, hour) => blocks.find(b => b.day === day && b.startH === hour);
  // Check if a slot is inside a block (but not start)
  const isInside = (day, hour) => blocks.some(b => b.day === day && hour > b.startH && hour < b.startH + b.duration);

  const totalHours = blocks.reduce((sum, b) => sum + b.duration, 0);

  return (
    <div className="min-h-screen bg-[#f7f6f0] font-sans flex">
      {/* ── SIDEBAR ── */}
      <aside className="hidden lg:flex flex-col w-20 bg-[#1a1a1a] items-center py-8 gap-8 fixed h-full z-10">
        <div className="w-10 h-10 bg-[#BDB96A] rounded-xl flex items-center justify-center">
          <FiClock className="text-white text-xl" />
        </div>
        <nav className="flex flex-col gap-6 flex-1 items-center mt-6">
          {[
            { icon: <FiGrid />, label: "Dashboard", active: false, to: "/dashboard" },
            { icon: <FiCalendar />, label: "Planificador", active: true, to: "/planificador" },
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
      <main className="flex-1 lg:ml-20 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 px-6 lg:px-10 py-5 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Planificador semanal</h1>
            <p className="text-sm text-gray-400">Haz clic en un slot vacío para crear un bloque</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-[#FDFBD4] px-4 py-2 rounded-2xl">
              <BsLightningChargeFill className="text-[#BDB96A]" />
              <span className="text-sm font-bold text-[#5a5530]">{totalHours}h planeadas</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#CF6DFC] flex items-center justify-center text-white font-bold text-sm">
              {user.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Grid */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden min-w-[700px]">
            {/* Day headers */}
            <div className="grid grid-cols-8 border-b border-gray-100">
              <div className="py-4 px-3 text-xs text-gray-300 font-semibold uppercase tracking-wider">
                Hora
              </div>
              {DAYS.map((d, i) => (
                <div key={i} className="py-4 text-center">
                  <span className="text-sm font-bold text-gray-700">{d}</span>
                </div>
              ))}
            </div>

            {/* Time rows */}
            {HOURS.map((hour) => (
              <div key={hour} className="grid grid-cols-8 border-b border-gray-50 group/row hover:bg-gray-50/50 transition-colors">
                {/* Hour label */}
                <div className="py-3 px-3 flex items-start">
                  <span className="text-xs text-gray-300 font-mono font-semibold mt-0.5">
                    {String(hour).padStart(2, "0")}:00
                  </span>
                </div>

                {/* Day cells */}
                {DAYS.map((_, dayIdx) => {
                  const block = getBlock(dayIdx, hour);
                  const inside = isInside(dayIdx, hour);
                  const colors = block ? CAT_COLORS[block.category] : null;

                  if (inside) return <div key={dayIdx} />;

                  if (block) {
                    return (
                      <div
                        key={dayIdx}
                        className="relative px-1 py-1 cursor-pointer"
                        style={{ gridRow: `span ${block.duration}` }}
                        onClick={() => setSelected(selected?.id === block.id ? null : block)}
                      >
                        <div
                          className="h-full rounded-2xl px-3 py-2 transition-all hover:scale-[1.02] hover:shadow-md"
                          style={{
                            backgroundColor: colors.bg,
                            borderLeft: `3px solid ${colors.border}`,
                            minHeight: `${block.duration * 52 - 8}px`,
                          }}
                        >
                          <p className="text-[11px] font-bold truncate" style={{ color: colors.text }}>
                            {block.title}
                          </p>
                          <p className="text-[10px] opacity-60" style={{ color: colors.text }}>
                            {block.category} · {block.duration}h
                          </p>

                          {/* Delete button on select */}
                          {selected?.id === block.id && (
                            <button
                              onClick={(e) => { e.stopPropagation(); deleteBlock(block.id); }}
                              className="absolute top-2 right-2 w-6 h-6 rounded-lg bg-red-500 text-white flex items-center justify-center text-xs hover:bg-red-600 transition cursor-pointer"
                            >
                              <FiTrash2 />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={dayIdx}
                      className="px-1 py-1 cursor-pointer group/cell"
                      onClick={() => openModal(dayIdx, hour)}
                    >
                      <div className="h-full min-h-[44px] rounded-xl border-2 border-dashed border-transparent group-hover/cell:border-[#C1BFFF] group-hover/cell:bg-[#C1BFFF]/10 transition-all flex items-center justify-center">
                        <FiPlus className="text-[#C1BFFF] opacity-0 group-hover/cell:opacity-100 transition-opacity text-sm" />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-5">
            {CATEGORIES.map(cat => (
              <div key={cat} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: CAT_COLORS[cat].border }}
                />
                <span className="text-xs text-gray-500 font-medium">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── MODAL ── */}
      {modal && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="bg-white rounded-3xl p-7 w-full max-w-sm shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-black text-gray-900">Nuevo bloque</h2>
                <p className="text-sm text-gray-400">
                  {DAYS[modal.day]} · {String(modal.startH).padStart(2,"0")}:00
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition cursor-pointer"
              >
                <FiX />
              </button>
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                Título
              </label>
              <input
                type="text"
                autoFocus
                placeholder="Ej: Sesión de enfoque..."
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                onKeyDown={e => e.key === "Enter" && addBlock()}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#C1BFFF] transition"
              />
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                Categoría
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setForm({ ...form, category: cat })}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                    style={{
                      backgroundColor: form.category === cat ? CAT_COLORS[cat].bg : "#f3f4f6",
                      color: form.category === cat ? CAT_COLORS[cat].text : "#9ca3af",
                      border: `2px solid ${form.category === cat ? CAT_COLORS[cat].border : "transparent"}`,
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="mb-6">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                Duración: <span className="text-[#CF6DFC]">{form.duration}h</span>
              </label>
              <input
                type="range"
                min={1}
                max={Math.min(4, 21 - modal.startH)}
                value={form.duration}
                onChange={e => setForm({ ...form, duration: Number(e.target.value) })}
                className="w-full accent-[#CF6DFC]"
              />
              <div className="flex justify-between text-xs text-gray-300 mt-1">
                <span>1h</span>
                <span>{Math.min(4, 21 - modal.startH)}h</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setModal(null)}
                className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-500 font-semibold text-sm hover:bg-gray-200 transition cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={addBlock}
                disabled={!form.title.trim()}
                className="flex-1 py-3 rounded-2xl bg-[#1a1a1a] text-white font-semibold text-sm hover:bg-gray-800 transition active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FiCheck />
                Crear bloque
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}