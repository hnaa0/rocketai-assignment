import SajuCard from "../components/saju-card/saju-card";

export default function Home() {
  return (
    <div className="relative min-w-xs max-w-md aspect-[750/4162]">
      <img
        src="/test_img.png"
        className="w-full h-full min-w-xs object-cover"
      />
      <div className="absolute w-full min-w-xs top-[31.6%] xs-1:top-[31.8%] xs-2:top-[31.8%] left-[-13.8%]">
        <p className="text-sm xs-2:text-base text-center tracking-[-0.025em]">
          이제 본격적으로
          <br />
          OO님의 사주팔자를
          <br />
          분석해볼 차례네요.
        </p>
      </div>
      <div className="absolute w-full min-w-xs top-[49.3%] xs-2:top-[49.4%] left-[-11%]">
        <p className="text-sm xs-2:text-base text-center tracking-[-0.025em]">
          제가 oo님의 사주를
          <br />
          보기 쉽게 표로 정리했어요
        </p>
      </div>
      <div className="absolute w-full min-w-xs top-[66%] px-3">
        <SajuCard />
      </div>
    </div>
  );
}
