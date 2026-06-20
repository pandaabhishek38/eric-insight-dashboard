type StatusBarProps = {
  robotStatus: "IDLE" | "RUNNING" | "STOPPED";
  onToggleStatus: () => void;
};

export default function StatusBar({
  robotStatus,
  onToggleStatus,
}: StatusBarProps) {
  return (
    <div className="absolute top-4 left-28">
      <div className="flex items-center gap-4 rounded-full bg-white px-4 py-3 shadow">
        <span className="text-gray-500">Status</span>

        <span className="font-semibold">
          {robotStatus === "RUNNING"
            ? "On Mission 1234"
            : robotStatus === "STOPPED"
            ? "Mission Paused"
            : "Ready"}
        </span>

        <button
          onClick={onToggleStatus}
          className="h-10 w-10 rounded-full bg-[#162338] text-white"
        >
          {robotStatus === "RUNNING" ? "||" : "▶"}
        </button>
      </div>
    </div>
  );
}
