import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import warehouseVideo from "./assets/video/warehouse.mp4";
import PointCloudViewer from "./features/map/PointCloudViewer/PointCloudViewer";

function App() {
  const [activeView, setActiveView] = useState<"map" | "camera">("map");

  const handleViewSwitch = () => {
    setActiveView((prev) => (prev === "map" ? "camera" : "map"));
  };

  const CameraFeed = (
    <video
      src={warehouseVideo}
      autoPlay
      muted
      loop
      playsInline
      className="h-full w-full object-cover"
    />
  );

  return (
    <div className="h-screen w-screen bg-[#f4f4f4] overflow-hidden">
      <div className="relative h-full w-full">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-[90%] w-[90%] rounded-xl border-2 border-dashed border-slate-400 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                className="h-full w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {activeView === "map" ? <PointCloudViewer /> : CameraFeed}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* Mini Viewport */}
        <div
          className="absolute bottom-18 left-34 cursor-pointer group"
          onClick={handleViewSwitch}
        >
          <div className="relative h-36 w-60 rounded-xl border border-slate-300 bg-white overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={`mini-${activeView}`}
                className="h-full w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {activeView === "map" ? CameraFeed : <PointCloudViewer />}
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-black/25 opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded bg-[#162338] px-3 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
              {activeView === "map"
                ? "Click to enter camera view"
                : "Click to enter map view"}
            </div>
          </div>
        </div>
        {/* Zoom Control */}
        <div className="absolute bottom-9 left-24 flex flex-col items-center gap-3">
          <button className="h-8 w-8 rounded-full border bg-white shadow">
            +
          </button>

          <div className="relative h-32 w-1 rounded-full bg-slate-400">
            <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#162338]" />
          </div>

          <button className="h-8 w-8 rounded-full border bg-white shadow">
            −
          </button>
        </div>
        {/* Left Navigation */}
        <div className="absolute left-0 top-0 h-full w-16 bg-[#162338]">
          <div className="flex h-full flex-col items-center py-6">
            <div className="mb-12 text-white text-2xl font-bold">ERIC</div>

            <div className="flex flex-col gap-8 text-white">
              <div>□</div>
              <div>□</div>
              <div>□</div>
              <div>□</div>
              <div>□</div>
              <div>□</div>
            </div>
          </div>
        </div>
        {/* Status Bar */}
        <div className="absolute top-4 left-28">
          <div className="flex items-center gap-4 rounded-full bg-white px-4 py-3 shadow">
            <span className="text-gray-500">Status</span>

            <span className="font-semibold">On Mission 1234</span>

            <button className="h-10 w-10 rounded-full bg-[#162338] text-white">
              ||
            </button>
          </div>
        </div>
        {/* Quick Goal */}
        <div className="absolute top-24 left-28">
          <div className="flex items-center justify-between w-52 px-5 py-2 bg-white rounded-full shadow">
            <span className="text-sm font-bold tracking-wide">QUICK GOAL</span>

            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#162338] text-white">
              →
            </div>
          </div>
        </div>
        {/* Top Center Status Bar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-6 rounded-b-3xl rounded-t-none bg-[#162338] px-6 py-3 text-white shadow-lg">
            <span>
              100% <span className="text-green-400">▮</span>
            </span>
            <span>
              Strong <span className="text-yellow-400">▮▮▮</span>{" "}
            </span>
            <span>
              <span className="text-slate-300">Failsafe </span>
              <span className="text-white">Okay</span>
              <span className="text-green-400 ml-1">●</span>
            </span>

            <span>
              <span className="text-slate-300">System </span>
              <span className="text-white">Okay</span>
              <span className="text-green-400 ml-1">●</span>
            </span>
          </div>
        </div>
        {/* Top Right Controls */}
        <div className="absolute top-4 right-10 flex flex-col gap-3 items-end">
          {/* Mode Toggle */}
          <div className="flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow">
            <span className="text-xs font-semibold text-slate-500">MODE</span>

            <button className="rounded-full bg-[#162338] px-4 py-2 text-white text-sm font-semibold">
              AUTO
            </button>

            <button className="text-sm font-semibold text-slate-700">
              MANUAL
            </button>
          </div>

          {/* Initiate */}
          <button className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow">
            <span className="text-sm font-bold">INITIATE</span>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#162338] text-white">
              →
            </div>
          </button>
        </div>
        {/* Emergency Stop */}
        <div className="absolute right-12 top-[55%] -translate-y-1/2">
          <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-yellow-400 shadow-lg">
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
          </div>
        </div>
        {/* WASD Control */}
        {/* WASD Control */}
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
      </div>
    </div>
  );
}

export default App;
