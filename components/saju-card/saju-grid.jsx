import { zenAntique } from "../../pages/_app";
import {
  earthlyBranches,
  heavenlyStems,
  saviors,
  tenStars_1,
  tenStars_2,
  twelveGodStars,
  twelveHouses,
} from "../../pages/dummy-data";
import SajuColorBlock from "./saju-color-block";

export default function SajuGrid() {
  return (
    <div className="grid gird-rows-8 grid-cols-[52px_repeat(4,1fr)] mt-6.5 text-nowrap border-b-1 border-r-1 border-border-400">
      {/* grid header */}
      <div className="border-r-[0.5px] border-b-1 border-border-400"></div>
      <div
        className={`px-1.5 py-3 xs-2:py-4 text-xl text-center font-bold border-b-1 border-b-border-400 border-r-[0.5px] border-r-border-300 ${zenAntique.className}`}
      >
        時
      </div>
      <div
        className={`px-1.5 py-3 xs-2:py-4 text-xl text-center font-bold border-b-1 border-b-border-400 border-r-[0.5px] border-r-border-300 ${zenAntique.className}`}
      >
        日
      </div>
      <div
        className={`px-1.5 py-3 xs-2:py-4 text-xl text-center font-bold border-b-1 border-b-border-400 border-r-[0.5px] border-r-border-300 ${zenAntique.className}`}
      >
        月
      </div>
      <div
        className={`px-1.5 py-3 xs-2:py-4 text-xl text-center font-bold border-b-1 border-border-400 ${zenAntique.className}`}
      >
        年
      </div>

      {/* 십성 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>十星</span>
        <span className="text-2xs font-semibold">(십성)</span>
      </div>
      {tenStars_1.map((star, index) => (
        <div
          key={`${star.koText}-${index}`}
          className={`py-2 flex flex-col items-center bg-white border-b-1 border-b-border-400 ${
            index !== tenStars_1.length - 1
              ? "border-r-[0.5px] border-border-300"
              : ""
          }`}
        >
          <span className={`text-sm ${zenAntique.className}`}>
            {star.chnText}
          </span>
          <span className="text-2xs font-semibold">{`(${star.koText})`}</span>
        </div>
      ))}

      {/* 천간 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>天干</span>
        <span className="text-2xs font-semibold">(천간)</span>
      </div>
      {heavenlyStems.map((star, index) => (
        <div
          key={`${star.koText}-${index}`}
          className={`bg-white border-b-1 border-b-border-400 ${
            index === heavenlyStems.length - 1
              ? ""
              : "border-r-[0.5px] border-border-300"
          } `}
        >
          <SajuColorBlock
            koText={star.koText}
            mainChnText={star.mainChnText}
            subChnText={star.subChnText}
            bgColor={star.bgColor}
          />
        </div>
      ))}

      {/* 지지 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>地支</span>
        <span className="text-2xs font-semibold">(지지)</span>
      </div>
      {earthlyBranches.map((branch, index) => (
        <div
          key={`${branch.koText}-${index}`}
          className={`bg-white border-b-1 border-b-border-400 ${
            index === earthlyBranches.length - 1
              ? ""
              : "border-r-[0.5px] border-border-300"
          } `}
        >
          <SajuColorBlock
            koText={branch.koText}
            mainChnText={branch.mainChnText}
            subChnText={branch.subChnText}
            bgColor={branch.bgColor}
          />
        </div>
      ))}

      {/* 십성 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>十星</span>
        <span className="text-2xs font-semibold">(십성)</span>
      </div>
      {tenStars_2.map((star, index) => (
        <div
          key={`${star.koText}-${index}`}
          className={`py-2 flex flex-col items-center bg-white border-b-1 border-b-border-400 ${
            index !== tenStars_2.length - 1
              ? "border-r-[0.5px] border-border-300"
              : ""
          }`}
        >
          <span className={`text-sm ${zenAntique.className}`}>
            {star.chnText}
          </span>
          <span className="text-2xs font-semibold">{`(${star.koText})`}</span>
        </div>
      ))}

      {/* 십이운성 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>十二運星</span>
        <span className="text-2xs font-semibold">(십이운성)</span>
      </div>
      {twelveHouses.map((house, index) => (
        <div
          key={`${house.koText}-${index}`}
          className={`py-2 flex flex-col items-center bg-white border-b-1 border-b-border-400 ${
            index !== twelveHouses.length - 1
              ? "border-r-[0.5px] border-border-300"
              : ""
          }`}
        >
          <span className={`text-sm ${zenAntique.className}`}>
            {house.chnText}
          </span>
          <span className="text-2xs font-semibold">{`(${house.koText})`}</span>
        </div>
      ))}

      {/* 십이신살 */}
      <div className="flex flex-col items-center justify-center border-b-1 border-b-border-400 border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>十二神殺</span>
        <span className="text-2xs font-semibold">(십이신살)</span>
      </div>
      {twelveGodStars.map((star, index) => (
        <div
          key={`${star.koText}-${index}`}
          className={`py-2 flex flex-col items-center bg-white border-b-1 border-b-border-400 ${
            index !== twelveGodStars.length - 1
              ? "border-r-[0.5px] border-border-300"
              : ""
          }`}
        >
          <span className={`text-sm ${zenAntique.className}`}>
            {star.chnText}
          </span>
          <span className="text-2xs font-semibold">{`(${star.koText})`}</span>
        </div>
      ))}

      {/* 귀인 */}
      <div className="flex flex-col items-center justify-center border-r-1 border-border-400">
        <span className={`text-xs ${zenAntique.className}`}>貴人</span>
        <span className="text-2xs font-semibold">(귀인)</span>
      </div>
      {saviors.map((savior, index) => (
        <div
          key={`savior-${index}`}
          className={`py-2 flex flex-col justify-center bg-white ${
            index !== saviors.length - 1
              ? "border-r-[0.5px] border-border-300"
              : ""
          }`}
        >
          {Object.values(savior).map((item, idx) => (
            <div
              key={`${item.koText}-${idx}`}
              className="flex flex-col items-center"
            >
              <span className={`text-sm ${zenAntique.className}`}>
                {item.chnText}
              </span>
              <span className="text-2xs font-semibold">{`(${item.koText})`}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
