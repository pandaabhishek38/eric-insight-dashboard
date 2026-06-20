import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function JoystickControl() {
  return (
    <div className="absolute right-10 bottom-12">
      <div className="relative h-40 w-40 rounded-full bg-gradient-to-br from-[#102240] via-[#09162b] to-[#02060d] ring-1 ring-white/10 shadow-lg transition-all duration-200 hover:scale-105">
        {/* Outer Ring Arrows */}
        <span className="absolute top-1 left-1/2 -translate-x-1/2 text-white text-lg">
          <ChevronUp size={30} strokeWidth={2.5} />
        </span>

        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-white text-lg">
          <ChevronDown size={30} strokeWidth={2.5} />
        </span>

        <span className="absolute left-1 top-1/2 -translate-y-1/2 text-white text-lg">
          <ChevronLeft size={30} strokeWidth={2.5} />
        </span>

        <span className="absolute right-1 top-1/2 -translate-y-1/2 text-white text-lg">
          <ChevronRight size={30} strokeWidth={2.5} />
        </span>

        {/* Inner White Circle */}
        <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white">
          {/* W */}
          <span className="absolute left-1/2 top-2 -translate-x-1/2 text-xs font-bold text-[#162338]">
            W
          </span>

          {/* A */}
          <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-[#162338]">
            A
          </span>

          {/* D */}
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-bold text-[#162338]">
            D
          </span>

          {/* S */}
          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-[#162338]">
            S
          </span>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-[#162338]">
            <span className="text-[11px] font-medium">X =</span>
            <span className="text-[9px] leading-none">key</span>
          </div>
        </div>
      </div>
    </div>
  );
}
