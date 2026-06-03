import svgPaths from "./svg-ilhko2gans";

function Icons30024PxCar() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/300/24px/Car">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/300/24px/Car">
          <mask height="20" id="mask0_92_136" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_92_136)">
            <path d={svgPaths.p2edb95f0} fill="var(--fill-0, #FAFAFA)" id="directions_car" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Content() {
  return (
    <div className="bg-[#1b1d20] content-stretch flex items-center overflow-clip p-[8px] relative shrink-0" data-name="Content">
      <Icons30024PxCar />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative rounded-[4px] shrink-0" data-name="Frame">
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit]">
        <Content />
      </div>
      <div aria-hidden="true" className="absolute border border-[#1b1d20] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function LeadingContent() {
  return (
    <div className="content-stretch flex h-[48px] items-center overflow-clip p-[4px] relative rounded-[8px] shrink-0" data-name="Leading Content">
      <Frame />
    </div>
  );
}

function MiddleContent() {
  return (
    <div className="content-stretch flex flex-col h-[36px] items-start justify-center pl-[4px] pr-[8px] py-[2px] relative shrink-0" data-name="Middle Content">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#1b1d20] text-[12px] tracking-[0.12px] w-[100px] whitespace-pre-wrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Zet de pin op uw locatie
      </p>
    </div>
  );
}

function Icons30024PxChevronRight() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icons/300/24px/Chevron-Right">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icons/300/24px/Chevron-Right">
          <mask height="20" id="mask0_92_132" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_92_132)">
            <path d={svgPaths.p32f1ddf0} fill="var(--fill-0, #1B1D20)" id="keyboard_arrow_right" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TrailingContent() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center p-[8px] relative shrink-0" data-name="Trailing Content">
      <Icons30024PxChevronRight />
    </div>
  );
}

function PinContent() {
  return (
    <div className="bg-[#fafafa] h-[44px] relative rounded-[8px] shrink-0" data-name="Pin Content">
      <div className="content-stretch flex gap-[2px] h-full items-center overflow-clip relative rounded-[inherit]">
        <LeadingContent />
        <MiddleContent />
        <TrailingContent />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.01)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_2px_4px_-1px_rgba(0,0,0,0.06),0px_4px_6px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function PinPointerWrapper() {
  return (
    <div className="h-[12px] relative shrink-0 w-[44px]" data-name="Pin Pointer Wrapper">
      <div className="absolute inset-[-8.33%_0_-75%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 22">
          <g id="Pin Pointer Wrapper">
            <g filter="url(#filter0_dd_96_106)" id="Pointer">
              <path clipRule="evenodd" d={svgPaths.p336b9800} fill="var(--fill-0, #1B1D20)" fillRule="evenodd" />
              <path d={svgPaths.p19d585d0} stroke="var(--stroke-0, #FAFAFA)" strokeWidth="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="22" id="filter0_dd_96_106" width="22" x="11" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect1_dropShadow_96_106" />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="3" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_96_106" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect2_dropShadow_96_106" />
              <feOffset dy="2" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
              <feBlend in2="effect1_dropShadow_96_106" mode="normal" result="effect2_dropShadow_96_106" />
              <feBlend in="SourceGraphic" in2="effect2_dropShadow_96_106" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function MapPinExtended() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-center relative size-full" data-name="Map pin extended">
      <PinContent />
      <PinPointerWrapper />
    </div>
  );
}