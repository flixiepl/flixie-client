interface Props {
  label: string;
  price: string;
  img: string;
}

export const PriceItem = ({ label, price, img }: Props) => {
  return (
    <div className="flex flex-col justify-center items-center gap-[15px] w-[280px]">
      <img src={img} className="max-w-[200px]" />
      <div className="text-[18px] font-medium leading-[22px] text-center">
        {label}
      </div>
      <div className="text-[20px] font-bold leading-[24px] text-center">
        {price}
      </div>
    </div>
  );
};
