import svgPaths from "./svg-5wox4v3wg7";

function Icons30024PxFolder() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icons/300/24px/Folder">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icons/300/24px/Folder">
          <mask height="24" id="mask0_91_176" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_91_176)">
            <path d={svgPaths.p2d5c7700} fill="var(--fill-0, #1B1D20)" id="folder" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function FolderIconComponent() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Folder icon component">
      <Icons30024PxFolder />
    </div>
  );
}

function Icons30024PxCheckCircleFilled() {
  return (
    <div className="absolute left-0 size-[16px] top-0" data-name="Icons/300/24px/Check circle filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icons/300/24px/Check circle filled">
          <mask height="16" id="mask0_91_172" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="16" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="16" id="Bounding box" width="16" />
          </mask>
          <g mask="url(#mask0_91_172)">
            <path d={svgPaths.p1195b40} fill="var(--fill-0, #1B1D20)" id="check_circle" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function StatusBadgeComponent() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Status badge component">
      <Icons30024PxCheckCircleFilled />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <FolderIconComponent />
      <StatusBadgeComponent />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full whitespace-pre-wrap">
      <p className="font-['Blender_Pro:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#1b1d20] text-[18px] tracking-[0.18px] w-full">15:35u</p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a5565] text-[12px] tracking-[0.12px] w-full" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        1234567-B
      </p>
    </div>
  );
}

function ProgressBarDossierCard() {
  return (
    <div className="h-[4px] relative shrink-0 w-full" data-name="Progress bar dossier card">
      <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
      <div className="absolute bg-[#f66401] inset-[0_20%_0_0] rounded-[12px]" />
    </div>
  );
}

export default function DossierCardButton() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[6px] items-start p-[12px] relative rounded-[12px] size-full" data-name="Dossier card button">
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Frame />
      <Frame1 />
      <ProgressBarDossierCard />
    </div>
  );
}