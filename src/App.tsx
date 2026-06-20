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
  >("RUNNING");

  const [mapScale, setMapScale] = useState(1);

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
        <div className="absolute left-20 right-0 top-0 bottom-0">
          <div className="relative h-full w-full overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                className="h-full w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {activeView === "map" ? (
                  <PointCloudViewer mapScale={mapScale} />
                ) : (
                  CameraFeed
                )}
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
          <div className="absolute top-32 left-1/2 z-50 -translate-x-1/2 rounded bg-green-500 px-4 py-2 text-white shadow-lg">
            GOAL SET
          </div>
        )}

        <MiniViewport
          activeView={activeView}
          handleViewSwitch={handleViewSwitch}
          CameraFeed={CameraFeed}
        />

        <ZoomControl
          zoomLevel={mapScale}
          onZoomIn={() => setMapScale((prev) => Math.min(3, prev + 0.2))}
          onZoomOut={() => setMapScale((prev) => Math.max(0.5, prev - 0.2))}
        />
        <LeftNavigation />

        <StatusBar
          robotStatus={robotStatus}
          onToggleStatus={() =>
            setRobotStatus((prev) =>
              prev === "RUNNING" ? "STOPPED" : "RUNNING"
            )
          }
        />

        <QuickGoalButton
          onClick={() => {
            setGoalPosition({ x: 50, y: 50 });

            setTimeout(() => {
              setGoalPosition(null);
            }, 2000);
          }}
        />

        <TopCenterStatusBar />

        <div className="absolute top-18 left-1/2 -translate-x-1/2">
          <div className="rounded-lg bg-[#162338] px-5 py-2 text-xs font-medium text-white shadow-lg">
            {activeView === "map" ? "Map View" : "Camera View"}
          </div>
        </div>

        <div className="absolute top-4 right-10 flex flex-col gap-3 items-end">
          <ModeToggle mode={mode} setMode={setMode} />
          <InitiateButton onInitiate={() => setRobotStatus("RUNNING")} />
        </div>

        <EmergencyStop onEmergencyStop={() => setRobotStatus("STOPPED")} />

        <JoystickControl />
      </div>
    </div>
  );
}

export default App;
