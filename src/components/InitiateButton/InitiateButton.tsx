type InitiateButtonProps = {
  onInitiate: () => void;
};

export default function InitiateButton({ onInitiate }: InitiateButtonProps) {
  return (
    <button
      onClick={onInitiate}
      className="flex items-center gap-3 rounded-full bg-white px-5 py-3 shadow"
    >
      <span className="text-sm font-bold">INITIATE</span>

      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#162338] text-white">
        →
      </div>
    </button>
  );
}
