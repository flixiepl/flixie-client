interface Props {
  title: string;
  description: string;
  img: string;
}

export const ServiceItem = ({ title, description, img }: Props) => {
  return (
    <div className="p-[15px] border-[1.1px] border-[#3BBAA8] rounded-[15px] flex gap-[15px] flex-1 min-w-[calc(50%-10px)] max-w-[calc(50%-10px)]">
      <img src={img} />
      <div className="flex flex-col gap-[5px]">
        <div className="font-bold text-[22px] leading-[27px] text-accent">
          {title}
        </div>
        <div>{description}</div>
      </div>
    </div>
  );
};
