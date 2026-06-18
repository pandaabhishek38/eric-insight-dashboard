export default function StatusBar() {
  return (
    <div className="absolute top-4 left-28">
      <div className="flex items-center gap-4 rounded-full bg-white px-4 py-3 shadow">
        <span className="text-gray-500">Status</span>

        <span className="font-semibold">On Mission 1234</span>

        <button className="h-10 w-10 rounded-full bg-[#162338] text-white">
          ||
        </button>
      </div>
    </div>
  );
}
