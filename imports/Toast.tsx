import svgPaths from "./svg-u4wqrf19vh";

function SuccessIcon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Success Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Success Icon">
          <mask height="24" id="mask0_58_316" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_58_316)">
            <path d={svgPaths.p31c74700} fill="var(--fill-0, #00A63E)" id="check_circle" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[2px] items-start justify-center leading-[1.5] min-h-px min-w-px relative text-[#1b1d20] text-[16px] tracking-[0.16px] whitespace-pre-wrap">
      <p className="relative shrink-0 w-full" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Description
      </p>
      <p className="relative shrink-0 w-full" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Description
      </p>
    </div>
  );
}

function CloseIcon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Close Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Close Icon">
          <mask height="20" id="mask0_58_312" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="20" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="20" id="Bounding box" width="20" />
          </mask>
          <g mask="url(#mask0_58_312)">
            <path d={svgPaths.p36ba3580} fill="var(--fill-0, #1B1D20)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function Toast() {
  return (
    <div className="bg-[rgba(0,166,62,0.1)] content-stretch flex gap-[8px] items-center p-[12px] relative rounded-[8px] size-full" data-name="Toast">
      <SuccessIcon />
      <Frame />
      <CloseIcon />
    </div>
  );
}