import svgPaths from "./svg-re0z0r96ui";

export default function Pointer() {
  return (
    <div className="relative size-full" data-name="Pointer">
      <div className="absolute inset-[-8.33%_-41.67%_-75%_-41.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
          <g filter="url(#filter0_dd_96_138)" id="Pointer">
            <path clipRule="evenodd" d={svgPaths.p375f300} fill="var(--fill-0, #1B1D20)" fillRule="evenodd" />
            <path d={svgPaths.p3e6e2600} stroke="var(--stroke-0, #FAFAFA)" strokeWidth="2" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="22" id="filter0_dd_96_138" width="22" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect1_dropShadow_96_138" />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="3" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_96_138" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect2_dropShadow_96_138" />
              <feOffset dy="2" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
              <feBlend in2="effect1_dropShadow_96_138" mode="normal" result="effect2_dropShadow_96_138" />
              <feBlend in="SourceGraphic" in2="effect2_dropShadow_96_138" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}