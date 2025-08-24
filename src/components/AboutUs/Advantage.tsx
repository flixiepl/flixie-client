interface Props {
  number: string;
  title: string;
  description: string;
}

export const Advantage = ({ number, title, description }: Props) => {
  return (
    <div className="bg-[rgba(115,219,202,0.15)] p-[15px] md:p-[20px] rounded-[15px] flex flex-col items-start gap-[10px] h-full">
      <div className="bg-accent w-[34px] h-[31px] md:w-[42px] md:h-[34px] flex justify-center items-center font-medium text-[16px] leading-[19px] md:text-[20px] md:leading-[24px] rounded-[8px] text-white mb-[5px]">
        {number}
      </div>
      <div className="font-semibold text-[18px] leading-[22px] md:text-[24px] md:leading-[29px] inline text-accent">
        {title}
      </div>
      <div className="text-[16px] leading-[19px] flex-1 flex items-end">
        {description}
      </div>
    </div>
  );
};
