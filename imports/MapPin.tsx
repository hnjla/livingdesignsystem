import svgPaths from "./svg-3ekhul9xvc";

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

function PinPointer() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Pin pointer">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Pin pointer">
          <path d={svgPaths.p22a42340} fill="var(--fill-0, #1B1D20)" id="Pointer" stroke="var(--stroke-0, #FAFAFA)" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function PinPointerWrapper() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center px-[16px] relative shrink-0" data-name="Pin Pointer Wrapper">
      <PinPointer />
    </div>
  );
}

export default function MapPin() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center relative shadow-[0px_2px_4px_0px_rgba(0,0,0,0.06),0px_4px_6px_0px_rgba(0,0,0,0.1)] size-full" data-name="Map pin">
      <LeadingContent />
      <PinPointerWrapper />
    </div>
  );
}