type ModeToggleProps = {
  mode: "AUTO" | "MANUAL";
  setMode: (mode: "AUTO" | "MANUAL") => void;
};

export default function ModeToggle({ mode, setMode }: ModeToggleProps) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow">
      <span className="text-[11px] font-semibold text-slate-500">MODE</span>

      <button
        onClick={() => setMode("AUTO")}
        className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
          mode === "AUTO" ? "bg-[#162338] text-white" : "text-slate-700"
        }`}
      >
        AUTO
      </button>

      <button
        onClick={() => setMode("MANUAL")}
        className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
          mode === "MANUAL" ? "bg-[#162338] text-white" : "text-slate-700"
        }`}
      >
        MANUAL
      </button>
    </div>
  );
}
