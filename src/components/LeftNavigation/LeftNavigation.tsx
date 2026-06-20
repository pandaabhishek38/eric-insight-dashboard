import {
  LayoutGrid,
  Map,
  MapPin,
  ScanSearch,
  RefreshCw,
  TrendingUp,
  User,
} from "lucide-react";

export default function LeftNavigation() {
  return (
    <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-b from-[#162338] via-[#12203a] to-[#08111d]">
      <div className="flex h-full flex-col items-center py-6">
        <div className="mb-20 text-2xl font-bold text-white">ERIC</div>

        <div className="flex flex-col gap-10">
          <button className="rounded-lg bg-white/10 p-2 text-white">
            <LayoutGrid size={26} />
          </button>

          <button className="text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <Map size={26} />
          </button>

          <button className="text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <MapPin size={26} />
          </button>

          <button className="text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <ScanSearch size={26} />
          </button>

          <button className="text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <RefreshCw size={26} />
          </button>

          <button className="text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <TrendingUp size={26} />
          </button>

          <button className="mt-auto text-white/60 transition-all duration-200 hover:scale-110 hover:text-white">
            <User size={26} />
          </button>
        </div>
      </div>
    </div>
  );
}
