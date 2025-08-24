interface Props {
  title: string;
  description: string;
  img: string;
}

export const ServiceItem = ({ title, description, img }: Props) => {
  return (
    <div className="p-[15px] border-[1px] border-[#3BBAA8] rounded-[15px] flex flex-col justify-center items-center lg:items-start text-center lg:text-left lg:flex-row gap-[15px] flex-1 md:min-w-[calc(50%-10px)] md:max-w-[calc(50%-10px)] w-full">
      <img src={img} className="w-[120px]" />
      <div className="flex flex-col gap-[5px]">
        <div className="font-bold text-[22px] leading-[27px] text-accent">
          {title}
        </div>
        <div>{description}</div>
      </div>
    </div>
  );
};
