export default function JoystickControl() {
  return (
    <div className="absolute right-10 bottom-12">
      <div className="relative h-40 w-40 rounded-full bg-[#162338] shadow-lg">
        {/* Outer Ring Arrows */}
        <span className="absolute top-3 left-1/2 -translate-x-1/2 text-white text-lg">
          ↑
        </span>

        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-lg">
          ↓
        </span>

        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-lg">
          ←
        </span>

        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-lg">
          →
        </span>

        {/* Inner White Circle */}
        <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white">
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
            <span className="text-xs font-bold">X</span>
            <span className="text-[8px] leading-none">key</span>
          </div>
        </div>
      </div>
    </div>
  );
}
