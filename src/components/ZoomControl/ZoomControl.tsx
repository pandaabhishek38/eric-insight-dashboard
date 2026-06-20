type ZoomControlProps = {
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
};

export default function ZoomControl({
  zoomLevel,
  onZoomIn,
  onZoomOut,
}: ZoomControlProps) {
  const percentage = ((zoomLevel - 0.5) / (3 - 0.5)) * 100;
  return (
    <div className="absolute bottom-2 left-20 flex flex-col items-center gap-4">
      <button
        onClick={onZoomIn}
        className="h-12 w-12 rounded-full border bg-white text-2xl shadow"
      >
        +
      </button>

      <div className="relative h-40 w-1 rounded-full bg-white/60">
        <div
          className="absolute left-1/2 h-6 w-6 rounded-full bg-[#162338]"
          style={{
            top: `${100 - percentage}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      <button
        onClick={onZoomOut}
        className="h-12 w-12 rounded-full border bg-white text-2xl shadow"
      >
        −
      </button>
    </div>
  );
}
