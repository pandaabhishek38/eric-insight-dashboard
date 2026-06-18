export default function ZoomControl() {
  return (
    <div className="absolute bottom-9 left-24 flex flex-col items-center gap-4">
      <button className="h-12 w-12 rounded-full border bg-white text-2xl shadow">
        +
      </button>

      <div className="h-40 w-1 rounded bg-slate-400">
        <div className="mx-auto mt-14 h-6 w-6 rounded-full bg-[#162338]" />
      </div>

      <button className="h-12 w-12 rounded-full border bg-white text-2xl shadow">
        −
      </button>
    </div>
  );
}
