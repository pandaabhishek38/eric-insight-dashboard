import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import warehouseVideo from "./assets/video/warehouse.mp4";
import PointCloudViewer from "./features/map/PointCloudViewer/PointCloudViewer";

import ZoomControl from "./components/ZoomControl/ZoomControl";
import EmergencyStop from "./components/EmergencyStop/EmergencyStop";
import JoystickControl from "./components/JoystickControl/JoystickControl";
import QuickGoalButton from "./components/QuickGoalButton/QuickGoalButton";
import StatusBar from "./components/StatusBar/StatusBar";
import TopCenterStatusBar from "./components/StatusBar/TopCenterStatusBar";
import ModeToggle from "./components/ModeToggle/ModeToggle";
import LeftNavigation from "./components/LeftNavigation/LeftNavigation";
import InitiateButton from "./components/InitiateButton/InitiateButton";
import MiniViewport from "./components/MiniViewport/MiniViewport";

function App() {
  const [activeView, setActiveView] = useState<"map" | "camera">("map");

  const [mode, setMode] = useState<"AUTO" | "MANUAL">("AUTO");

  const [robotStatus, setRobotStatus] = useState<
    "IDLE" | "RUNNING" | "STOPPED"
  >("IDLE");

  const [goalMode, setGoalMode] = useState(false);

  const [goalPosition, setGoalPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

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
        <div
          className="absolute inset-0 flex items-center justify-center"
          onClick={() => {
            if (goalMode) {
              setGoalPosition({
                x: 50,
                y: 50,
              });

              setGoalMode(false);
            }
          }}
        >
          <div className="relative h-[90%] w-[90%] rounded-xl border-2 border-dashed border-slate-400 overflow-hidden">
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
            {goalPosition && (
              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-4xl">
                📍
              </div>
            )}
          </div>
        </div>

        {/* Dashboard Components */}

        {goalPosition && (
          <div className="absolute top-32 left-1/2 z-50 rounded bg-red-500 px-4 py-2 text-white">
            GOAL SET
          </div>
        )}

        <MiniViewport
          activeView={activeView}
          handleViewSwitch={handleViewSwitch}
          CameraFeed={CameraFeed}
        />

        <ZoomControl />

        <LeftNavigation />

        <StatusBar />

        <QuickGoalButton onClick={() => setGoalMode(true)} />

        <TopCenterStatusBar />

        <div className="absolute top-4 right-10 flex flex-col gap-3 items-end">
          <ModeToggle mode={mode} setMode={setMode} />
          <InitiateButton onInitiate={() => setRobotStatus("RUNNING")} />
        </div>

        <EmergencyStop onEmergencyStop={() => setRobotStatus("STOPPED")} />

        <JoystickControl />

        {goalMode && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="rounded-xl bg-white p-6 shadow-xl">
              <h2 className="mb-2 text-lg font-semibold">
                Set Navigation Goal
              </h2>

              <p className="mb-4 text-sm text-slate-600">
                Click anywhere on the map to place a goal.
              </p>

              <button
                onClick={() => setGoalMode(false)}
                className="rounded bg-slate-200 px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
