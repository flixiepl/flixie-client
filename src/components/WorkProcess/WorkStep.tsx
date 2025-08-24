interface Props {
  number: string;
  title: string;
  description: string;
}

export const WorkStep = ({ number, title, description }: Props) => {
  return (
    <div className="flex flex-col gap-[5px]">
      <div className="flex gap-[5px] md:gap-[10px] items-center">
        <div className="bg-accent w-[35px] h-[29px] md:w-[42px] md:h-[34px] flex justify-center items-center font-medium text-[16px] leading-[19px] md:text-[20px] md:leading-[24px] rounded-[8px] text-white mb-[5px]">
          {number}
        </div>
        <div className="font-bold text-[18px] leading-[22px] md:text-[24px] md:leading-[29px] inline text-accent">
          {title}
        </div>
      </div>
      <div className="text-[16px] leading-[19px]">{description}</div>
    </div>
  );
};
