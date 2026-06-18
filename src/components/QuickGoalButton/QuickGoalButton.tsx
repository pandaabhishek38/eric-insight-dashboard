type QuickGoalButtonProps = {
  onClick: () => void;
};

export default function QuickGoalButton({ onClick }: QuickGoalButtonProps) {
  return (
    <div className="absolute top-24 left-28">
      <button
        onClick={onClick}
        className="flex items-center justify-between w-52 px-5 py-2 bg-white rounded-full shadow"
      >
        <span className="text-sm font-bold tracking-wide">QUICK GOAL</span>

        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#162338] text-white">
          →
        </div>
      </button>
    </div>
  );
}
