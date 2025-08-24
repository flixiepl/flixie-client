interface Props {
  label: string;
  price: string;
  img: string;
}

export const PriceItem = ({ label, price, img }: Props) => {
  return (
    <div className="flex flex-col justify-center items-center gap-[10px] md:gap-[15px] w-full">
      <img src={img} className="max-w-[130px] md:max-w-[200px]" />
      <div className="font-medium text-[16px] leading-[19px] md:text-[18px] md:leading-[22px] text-center flex-1">
        {label}
      </div>
      <div className="font-bold text-[18px] leading-[22px] md:text-[20px] md:leading-[24px] text-center">
        {price}
      </div>
    </div>
  );
};
