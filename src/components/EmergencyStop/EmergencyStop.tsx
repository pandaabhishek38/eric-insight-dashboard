type EmergencyStopProps = {
  onEmergencyStop: () => void;
};

export default function EmergencyStop({ onEmergencyStop }: EmergencyStopProps) {
  return (
    <div className="absolute right-12 top-[55%] -translate-y-1/2">
      <button
        onClick={onEmergencyStop}
        className="relative flex h-36 w-36 items-center justify-center rounded-full bg-yellow-400 shadow-lg"
      >
        {/* Top Ring Text */}
        <span className="absolute top-2 text-[10px] font-bold tracking-wide text-black">
          EMERGENCY
        </span>

        {/* Inner Circle */}
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-600 text-white">
          <span className="text-5xl leading-none">⟳</span>
        </div>

        {/* Bottom Ring Text */}
        <span className="absolute bottom-2 text-[10px] font-bold tracking-wide text-black">
          STOP
        </span>
      </button>
    </div>
  );
}
