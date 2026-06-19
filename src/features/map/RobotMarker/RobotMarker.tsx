import robotIcon from "../../../assets/icons/robot.svg";

export default function RobotMarker() {
  return (
    <div
      className="
    absolute
    left-[30%]
    top-[70%]
    z-20
    pointer-events-none
    flex
    items-center
    justify-center
    rounded-full
    bg-white
    shadow-md
    w-7
    h-7
  "
    >
      <img src={robotIcon} alt="Robot" className="h-4 w-4" />
    </div>
  );
}
