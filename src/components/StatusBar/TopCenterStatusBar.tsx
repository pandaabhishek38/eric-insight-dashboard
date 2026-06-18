export default function TopCenterStatusBar() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2">
      <div className="flex items-center gap-6 rounded-b-3xl rounded-t-none bg-[#162338] px-6 py-3 text-white shadow-lg">
        <span>
          100% <span className="text-green-400">▮</span>
        </span>

        <span>
          Strong <span className="text-yellow-400">▮▮▮</span>
        </span>

        <span>
          <span className="text-slate-300">Failsafe </span>
          <span>Okay</span>
          <span className="ml-1 text-green-400">●</span>
        </span>

        <span>
          <span className="text-slate-300">System </span>
          <span>Okay</span>
          <span className="ml-1 text-green-400">●</span>
        </span>
      </div>
    </div>
  );
}
