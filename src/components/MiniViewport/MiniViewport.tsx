import { AnimatePresence, motion } from "framer-motion";
import PointCloudViewer from "../../features/map/PointCloudViewer/PointCloudViewer";

type MiniViewportProps = {
  activeView: "map" | "camera";
  handleViewSwitch: () => void;
  CameraFeed: React.ReactNode;
};

export default function MiniViewport({
  activeView,
  handleViewSwitch,
  CameraFeed,
}: MiniViewportProps) {
  return (
    <div
      className="absolute bottom-18 left-34 cursor-pointer group"
      onClick={handleViewSwitch}
    >
      <div className="relative h-40 w-72 overflow-hidden rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={`mini-${activeView}`}
            className="h-full w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {activeView === "map" ? (
              CameraFeed
            ) : (
              <PointCloudViewer mapScale={1} interactive={false} />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-black/25 opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#162338] px-3 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
          {activeView === "map"
            ? "Click to enter camera view"
            : "Click to enter map view"}
        </div>
      </div>
    </div>
  );
}
