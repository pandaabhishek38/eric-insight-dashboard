import { BatteryFull, Signal } from "lucide-react";

export default function TopCenterStatusBar() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2">
      <div className="flex items-center gap-6 rounded-b-[32px] bg-[#162338] px-6 py-4 text-sm text-white shadow-lg">
        <div className="flex items-center gap-1">
          <span>100%</span>
          <BatteryFull size={14} className="text-green-400" />
        </div>

        <div className="flex items-center gap-1">
          <Signal size={14} className="text-yellow-400" />
          <span>Strong</span>
        </div>

        <div className="flex items-center">
          <span className="text-slate-300">Failsafe </span>
          <span className="font-medium ml-1">Okay</span>
          <div className="ml-2 h-3 w-3 rounded-full bg-green-400" />
        </div>

        <div className="flex items-center">
          <span className="text-slate-300">System </span>
          <span className="font-medium ml-1">Okay</span>
          <div className="ml-2 h-3 w-3 rounded-full bg-green-400" />
        </div>
      </div>
    </div>
  );
}
