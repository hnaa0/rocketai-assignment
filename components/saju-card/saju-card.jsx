import SajuGrid from "./saju-grid";

export default function SajuCard() {
  return (
    <div className="max-w-md bg-[#F5F3EC] border-3 border-border-100 pt-10 pb-8 px-5 relative">
      {/* inner border */}
      <div className="absolute border-1 left-2 h-full top-0 border-border-200"></div>
      <div className="absolute border-1 right-2 h-full top-0 border-border-200"></div>
      <div className="absolute border-1 top-2 w-full left-0 border-border-200"></div>
      <div className="absolute border-1 bottom-2 w-full left-0 border-border-200"></div>

      {/* card decoration img */}
      <img
        src="/deco_left.png"
        alt="decoration"
        className="absolute left-0 top-11"
      />
      <img
        src="/deco_right.png"
        alt="decoration"
        className="absolute right-0 top-6.5"
      />

      {/* card title */}
      <div className="flex flex-col items-center justify-center text-text-100">
        <p>김로켓님의 사주</p>
        <p className="mt-3 text-xl font-bold">1980년 8월27일 08:10</p>
      </div>

      {/* saju grid */}
      <SajuGrid />
    </div>
  );
}
