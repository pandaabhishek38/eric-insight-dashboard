type ModeToggleProps = {
  mode: "AUTO" | "MANUAL";
  setMode: (mode: "AUTO" | "MANUAL") => void;
};

export default function ModeToggle({ mode, setMode }: ModeToggleProps) {
  return (
    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow">
      <span className="text-xs font-semibold text-slate-500">MODE</span>

      <button
        onClick={() => setMode("AUTO")}
        className={`rounded-full px-4 py-2 text-sm font-semibold ${
          mode === "AUTO" ? "bg-[#162338] text-white" : "text-slate-700"
        }`}
      >
        AUTO
      </button>

      <button
        onClick={() => setMode("MANUAL")}
        className={`rounded-full px-4 py-2 text-sm font-semibold ${
          mode === "MANUAL" ? "bg-[#162338] text-white" : "text-slate-700"
        }`}
      >
        MANUAL
      </button>
    </div>
  );
}
