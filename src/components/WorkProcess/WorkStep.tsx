interface Props {
  number: string;
  title: string;
  description: string;
}

export const WorkStep = ({ number, title, description }: Props) => {
  return (
    <div className="flex flex-col gap-[5px]">
      <div className="flex gap-[10px] items-center">
        <div className="bg-accent px-[9px] py-[5px] font-medium text-[20px] leading-[24px] rounded-[8px] text-white mb-[5px]">
          {number}
        </div>
        <div className="font-bold text-[24px] leading-[29px] inline text-accent">
          {title}
        </div>
      </div>
      <div className="text-[16px] leading-[19px]">{description}</div>
    </div>
  );
};
