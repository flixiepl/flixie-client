interface Props {
  number: string;
  title: string;
  description: string;
}

export const Advantage = ({ number, title, description }: Props) => {
  return (
    <div className="bg-[rgba(115,219,202,0.15)] p-[20px] rounded-[15px] flex flex-col items-start gap-[10px]">
      <div className="bg-accent w-[42px] h-[34px] flex justify-center items-center font-medium text-[20px] leading-[24px] rounded-[8px] text-white mb-[5px]">
        {number}
      </div>
      <div className="font-semibold text-[24px] leading-[29px] inline text-accent">
        {title}
      </div>
      <div className="text-[16px] leading-[19px]">{description}</div>
    </div>
  );
};
