function SelectionComponents() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[24px]" data-name="Selection components">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[6px] items-start justify-center leading-[1.5] min-h-px min-w-px relative" data-name="Container">
      <p className="relative shrink-0 text-[#4a5565] text-[18px] tracking-[0.18px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Title
      </p>
      <p className="min-w-full relative shrink-0 text-[#99a1af] text-[16px] tracking-[0.16px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Description
      </p>
    </div>
  );
}

function SelectionRow() {
  return (
    <div className="bg-white min-h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Selection row">
      <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center min-h-[inherit] p-[8px] relative w-full">
          <SelectionComponents />
          <Container />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function SelectionComponents1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[24px]" data-name="Selection components">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[6px] items-start justify-center leading-[1.5] min-h-px min-w-px relative" data-name="Container">
      <p className="relative shrink-0 text-[#4a5565] text-[18px] tracking-[0.18px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Title
      </p>
      <p className="min-w-full relative shrink-0 text-[#99a1af] text-[16px] tracking-[0.16px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Description
      </p>
    </div>
  );
}

function SelectionRow1() {
  return (
    <div className="bg-white min-h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Selection row">
      <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center min-h-[inherit] p-[8px] relative w-full">
          <SelectionComponents1 />
          <Container1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function SelectionComponents2() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[24px]" data-name="Selection components">
      <div aria-hidden="true" className="absolute border-2 border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Roboto:Regular',sans-serif] font-normal gap-[6px] items-start justify-center leading-[1.5] min-h-px min-w-px relative" data-name="Container">
      <p className="relative shrink-0 text-[#4a5565] text-[18px] tracking-[0.18px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Title
      </p>
      <p className="min-w-full relative shrink-0 text-[#99a1af] text-[16px] tracking-[0.16px] w-[min-content] whitespace-pre-wrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Description
      </p>
    </div>
  );
}

function SelectionRow2() {
  return (
    <div className="bg-white min-h-[48px] relative rounded-[12px] shrink-0 w-full" data-name="Selection row">
      <div className="flex flex-row items-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center min-h-[inherit] p-[8px] relative w-full">
          <SelectionComponents2 />
          <Container2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d1d5dc] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function InputContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Input container">
      <SelectionRow />
      <SelectionRow1 />
      <SelectionRow2 />
    </div>
  );
}

function InputField1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input field">
      <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1b1d20] text-[16px] tracking-[0.16px] whitespace-nowrap" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        <p className="leading-[1.5]">Label</p>
      </div>
      <InputContainer />
    </div>
  );
}

function IconDescription() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[116px]" data-name="Icon + Description">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a5565] text-[12px] tracking-[0.12px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        Helper
      </p>
    </div>
  );
}

function Description() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center justify-end min-h-px min-w-px relative" data-name="Description">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#4a5565] text-[12px] text-right tracking-[0.12px]" style={{ fontVariationSettings: "\'wdth\' 100" }}>
        0/120
      </p>
    </div>
  );
}

function Hint() {
  return (
    <div className="content-stretch flex gap-[4px] h-[16px] items-center relative shrink-0 w-full" data-name="Hint">
      <IconDescription />
      <Description />
    </div>
  );
}

export default function InputField() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative size-full" data-name="Input field">
      <InputField1 />
      <Hint />
    </div>
  );
}