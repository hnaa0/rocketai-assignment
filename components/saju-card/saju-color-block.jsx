import { zenAntique } from "../../pages/_app";

export default function SajuColorBlock({
  bgColor,
  koText,
  mainChnText,
  subChnText,
}) {
  return (
    <div
      className={`flex flex-col justify-center items-center mx-1 my-1.5 aspect-square ${bgColor} rounded-2xl ${
        bgColor == "bg-block-white"
          ? "text-black border-1 border-border-400"
          : "text-white"
      }`}
    >
      <span className="text-2xs">{koText}</span>
      <span className={`text-lg xs-2:text-2xl ${zenAntique.className}`}>
        {mainChnText}
      </span>
      <span className={`text-2xs ${zenAntique.className}`}>{subChnText}</span>
    </div>
  );
}
