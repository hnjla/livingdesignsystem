import svgPaths from "./svg-l70ornovun";

function Icon() {
  return (
    <div className="h-[20px] relative shrink-0 w-[26px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 20">
        <g id="Icon">
          <path d={svgPaths.p3c22c080} fill="var(--fill-0, #F66401)" id="Path" />
          <path d={svgPaths.p1daa6280} fill="var(--fill-0, #F66401)" id="Path_2" />
          <path d={svgPaths.p149a2a80} fill="var(--fill-0, #F66401)" id="Path_3" />
          <path d={svgPaths.p2a266b00} fill="var(--fill-0, #F66401)" id="Path_4" />
          <path d={svgPaths.p2f61b280} fill="var(--fill-0, #F66401)" id="Path_5" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20px] relative shrink-0 w-[75px]" data-name="Text">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 75 20">
        <g id="Text">
          <path clipRule="evenodd" d={svgPaths.p13d5a500} fill="var(--fill-0, #1B1D20)" fillRule="evenodd" id="Shape" />
          <path clipRule="evenodd" d={svgPaths.p5bea870} fill="var(--fill-0, #F66401)" fillRule="evenodd" id="Shape_2" />
          <path d={svgPaths.p36560700} fill="var(--fill-0, #1B1D20)" id="Path" />
          <path d={svgPaths.p31dcf7e0} fill="var(--fill-0, #1B1D20)" id="Path_2" />
          <path d={svgPaths.p82a4240} fill="var(--fill-0, #F66401)" id="Path_3" />
          <path d={svgPaths.p19204d00} fill="var(--fill-0, #F66401)" id="Path_4" />
          <path d={svgPaths.p33392080} fill="var(--fill-0, #F66401)" id="Path_5" />
          <path d={svgPaths.p168e69c0} fill="var(--fill-0, #F66401)" id="Path_6" />
          <path d={svgPaths.p2b7405e0} fill="var(--fill-0, #F66401)" id="Path_7" />
          <path d={svgPaths.p37fdc280} fill="var(--fill-0, #1B1D20)" id="Path_8" />
          <path d={svgPaths.p1f199900} fill="var(--fill-0, #F66401)" id="Path_9" />
          <path clipRule="evenodd" d={svgPaths.p3318d600} fill="var(--fill-0, #F66401)" fillRule="evenodd" id="Shape_3" />
          <path clipRule="evenodd" d={svgPaths.p3d81c180} fill="var(--fill-0, #F66401)" fillRule="evenodd" id="Shape_4" />
          <path d={svgPaths.p18e2f3c0} fill="var(--fill-0, #1B1D20)" id="Path_10" />
          <path clipRule="evenodd" d={svgPaths.p35306400} fill="var(--fill-0, #1B1D20)" fillRule="evenodd" id="Shape_5" />
          <path d={svgPaths.p18c7cbc0} fill="var(--fill-0, #1B1D20)" id="Path_11" />
          <path clipRule="evenodd" d={svgPaths.p1e314940} fill="var(--fill-0, #1B1D20)" fillRule="evenodd" id="Shape_6" />
          <path d={svgPaths.p1ba99c00} fill="var(--fill-0, #1B1D20)" id="Path_12" />
          <path d={svgPaths.p4fc380} fill="var(--fill-0, #F66401)" id="Path_13" />
          <path d={svgPaths.p2827ed80} fill="var(--fill-0, #F66401)" id="Path_14" />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex gap-[7px] items-start py-[2px] relative shrink-0" data-name="Logo">
      <Icon />
      <Text />
    </div>
  );
}

export default function MiddleComponent() {
  return (
    <div className="content-stretch flex items-start relative size-full" data-name="Middle component">
      <Logo />
    </div>
  );
}