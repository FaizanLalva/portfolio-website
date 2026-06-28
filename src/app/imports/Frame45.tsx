import clsx from "clsx";
import imgSketches11 from "figma:asset/ab01ab33e62b16ef3f5cc459ce0758df8d713bcb.png";
import imgSketches241 from "figma:asset/d7acad0cc617994dde73b27818564d5c5e21156a.png";
import imgSketches221 from "figma:asset/35283763b9756f421f85049b12955936c9ad6191.png";
import imgSketches41 from "figma:asset/4b122c0360ecb6a90219fada4c5d8273a17f660c.png";
type BackgroundImage15Props = {
  additionalClassNames?: string[];
};

function BackgroundImage15({
  children,
  additionalClassNames = [],
}: React.PropsWithChildren<BackgroundImage15Props>) {
  return (
    <div
      className={clsx(
        "absolute bg-[#ffffff] h-[1194px] overflow-clip top-0 w-[834px]",
        additionalClassNames,
      )}
    >
      {children}
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute h-[1618.21px] left-[387.764px] top-0 w-[3399.34px]">
      <div
        className="absolute font-['Helvetica:Regular',_sans-serif] leading-[0] not-italic text-[#000000] text-[128.139px] text-left text-nowrap top-0"
        style={{ left: "calc(50% - 1650.25px)" }}
      >
        <p className="block leading-[normal] whitespace-pre">Sketches</p>
      </div>
      <div
        className="[background-size:110.47%_104.6%] absolute bg-[40.82%_0.19%] bg-no-repeat h-[1208.17px] left-0 top-[410.044px] w-[809.106px]"
        data-name="Sketches_1 1"
        style={{ backgroundImage: `url('${imgSketches11}')` }}
      />
      <div
        className="absolute bg-[50%_50%] bg-cover bg-no-repeat h-[1208.17px] left-[845.717px] top-[400.892px] w-[809.106px]"
        data-name="Sketches_#2_4 1"
        style={{ backgroundImage: `url('${imgSketches241}')` }}
      />
      <div
        className="absolute bg-[50%_50%] bg-cover bg-no-repeat h-[1208.17px] left-[1715.23px] top-[400.892px] w-[809.106px]"
        data-name="Sketches_#2_2 1"
        style={{ backgroundImage: `url('${imgSketches221}')` }}
      />
      <div
        className="[background-size:110.37%_106.96%] absolute bg-[33.33%_70.66%] bg-no-repeat h-[1208.17px] left-[2590.24px] top-[400.892px] w-[809.106px]"
        data-name="Sketches_4 1"
        style={{ backgroundImage: `url('${imgSketches41}')` }}
      />
      <div
        className="absolute font-['Helvetica:Bold',_sans-serif] leading-[0] not-italic text-[#000000] text-[54.9167px] text-left text-nowrap top-[316.686px]"
        style={{ left: "calc(50% - 1505.63px)" }}
      >
        <p className="block leading-[normal] whitespace-pre">Home page</p>
      </div>
      <div
        className="absolute font-['Helvetica:Bold',_sans-serif] leading-[0] not-italic text-[#000000] text-[54.9167px] text-left text-nowrap top-[316.686px]"
        style={{ left: "calc(50% - 643.44px)" }}
      >
        <p className="block leading-[normal] whitespace-pre">Questions page</p>
      </div>
      <div
        className="absolute font-['Helvetica:Bold',_sans-serif] leading-[0] not-italic text-[#000000] text-[54.9167px] text-left text-nowrap top-[316.686px]"
        style={{ left: "calc(50% + 101.596px)" }}
      >
        <p className="block leading-[normal] whitespace-pre">
          Recommendations page
        </p>
      </div>
      <div
        className="absolute font-['Helvetica:Bold',_sans-serif] leading-[0] not-italic text-[#000000] text-[54.9167px] text-left text-nowrap top-[316.686px]"
        style={{ left: "calc(50% + 1046.16px)" }}
      >
        <p className="block leading-[normal] whitespace-pre">Checkout page</p>
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <BackgroundImage15 additionalClassNames={["left-0"]}>
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[0] left-[98px] not-italic text-[#000000] text-[100px] text-left text-nowrap top-[500px]">
        <p className="block leading-[normal] whitespace-pre">Home Screen</p>
      </div>
    </BackgroundImage15>
  );
}

function QuestionsScreen() {
  return (
    <BackgroundImage15 additionalClassNames={["left-[1084px]"]}>
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[0] left-[102px] not-italic text-[#000000] text-[100px] text-left top-[416px] w-[704px]">
        <p className="block leading-[normal]">Questions Screen (multi-page)</p>
      </div>
    </BackgroundImage15>
  );
}

function RecommendationsScreen() {
  return (
    <BackgroundImage15 additionalClassNames={["left-[2168px]"]}>
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[normal] left-8 not-italic text-[#000000] text-[85px] text-left top-[515px] w-[769px]">
        <p className="block mb-0">{`Recommendations `}</p>
        <p className="block">Screen</p>
      </div>
    </BackgroundImage15>
  );
}

function CheckoutScreen() {
  return (
    <BackgroundImage15 additionalClassNames={["left-[3252px]"]}>
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[normal] left-[180px] not-italic text-[#000000] text-[100px] text-left top-[500px] w-[829px]">
        <p className="block mb-0">Checkout</p>
        <p className="block">Screen</p>
      </div>
    </BackgroundImage15>
  );
}

function Frame43() {
  return (
    <div className="absolute h-[1194px] left-0 top-[1901px] w-[4086px]">
      <HomeScreen />
      <QuestionsScreen />
      <RecommendationsScreen />
      <CheckoutScreen />
    </div>
  );
}

export default function Frame45() {
  return (
    <div className="relative size-full">
      <Frame42 />
      <Frame43 />
    </div>
  );
}