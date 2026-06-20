import { RefreshCw } from "lucide-react";

type EmergencyStopProps = {
  onEmergencyStop: () => void;
};

export default function EmergencyStop({ onEmergencyStop }: EmergencyStopProps) {
  return (
    <div className="absolute right-12 top-[55%] -translate-y-1/2">
      <button
        onClick={onEmergencyStop}
        className="relative flex h-32 w-32 items-center justify-center rounded-full bg-[#f7c600] shadow-lg"
      >
        {/* Top Text */}
        {/* Curved Top Text */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 128 128">
          <defs>
            <path id="emergencyArc" d="M 18 56 A 46 46 0 0 1 110 56" />
          </defs>

          <text fill="black" fontSize="12" fontWeight="700">
            <textPath
              href="#emergencyArc"
              startOffset="50%"
              textAnchor="middle"
            >
              EMERGENCY
            </textPath>
          </text>
        </svg>

        {/* Inner Circle */}
        <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-[#ff0000]">
          <RefreshCw size={75} strokeWidth={2.5} className="text-white" />
        </div>

        {/* Bottom Text */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 128 128">
          <defs>
            <path id="stopArc" d="M 28 86 A 36 36 0 0 0 100 86" />
          </defs>

          <text fill="black" fontSize="12" fontWeight="700">
            <textPath href="#stopArc" startOffset="50%" textAnchor="middle">
              STOP
            </textPath>
          </text>
        </svg>
      </button>
    </div>
  );
}
