export default function LeftNavigation() {
  return (
    <div className="absolute left-0 top-0 h-full w-16 bg-[#162338]">
      <div className="flex h-full flex-col items-center py-6">
        <div className="mb-12 text-2xl font-bold text-white">ERIC</div>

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
  );
}
